import { useCallback, useEffect, useRef, useState } from 'react';
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import { ArrowLeft, Camera, Hand, KeyRound, Loader2 } from 'lucide-react';
import { ASSETS } from '../data/gameWorld';

interface GaggleDoorGateProps {
  onUnlock: () => void;
  onBackToMap: () => void;
}

// Served locally from /public/mediapipe/wasm (exact match to installed v1.5.0)
const LOCAL_WASM_URL = '/mediapipe/wasm';
const MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

/** Minimal hand bone connections for crisp gold/purple landmark overlay */
const HAND_CONNECTIONS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

interface Point3D {
  x: number;
  y: number;
  z: number;
}

/**
 * Secret Gaggle Hand Signal: "The Goose Beak"
 * Touch thumb tip (#4) and index fingertip (#8) together like a talking puppet goose head!
 */
function isGooseBeak(lm: Point3D[]): boolean {
  if (lm.length < 21) return false;
  const dist = (a: Point3D, b: Point3D) => Math.hypot(a.x - b.x, a.y - b.y);
  const palmSize = dist(lm[0], lm[9]);
  if (palmSize < 0.04) return false;
  const beakGap = dist(lm[4], lm[8]) / palmSize;
  return beakGap < 0.48;
}

export function GaggleDoorGate({ onUnlock, onBackToMap }: GaggleDoorGateProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const landmarkerRef = useRef<HandLandmarker | null>(null);
  const rafRef = useRef<number>(0);
  const holdMsRef = useRef<number>(0);
  const lastFrameTimeRef = useRef<number>(0);
  const lastVideoTimeRef = useRef<number>(-1);
  const unlockedRef = useRef<boolean>(false);
  const activeRunRef = useRef<number>(0);

  const [phase, setPhase] = useState<'intro' | 'opening_cam' | 'scanning' | 'granted' | 'error'>('intro');
  const [modelReady, setModelReady] = useState<boolean>(false);
  const [modelError, setModelError] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [progress, setProgress] = useState<number>(0);
  const [handSeen, setHandSeen] = useState<boolean>(false);
  const [signalActive, setSignalActive] = useState<boolean>(false);

  const stopCamera = useCallback(() => {
    activeRunRef.current += 1;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    if (landmarkerRef.current) {
      try {
        landmarkerRef.current.close();
      } catch {
        // ignore double-close
      }
      landmarkerRef.current = null;
    }
  }, []);

  useEffect(() => {
    // Emscripten/TFLite writes benign "INFO:" messages to stderr, which becomes console.error.
    // Downgrade only known TFLite delegate INFO lines to console.info while the peephole is mounted.
    const origError = console.error;
    console.error = (...args: unknown[]) => {
      const first = typeof args[0] === 'string' ? args[0] : '';
      if (/^INFO:\s*Created TensorFlow Lite XNNPACK delegate/i.test(first)) {
        console.info(...args);
        return;
      }
      origError.apply(console, args);
    };
    return () => {
      console.error = origError;
      stopCamera();
    };
  }, [stopCamera]);

  const grantEntry = useCallback(() => {
    if (unlockedRef.current) return;
    unlockedRef.current = true;
    setPhase('granted');
    setProgress(100);
    stopCamera();
    window.setTimeout(() => {
      onUnlock();
    }, 850);
  }, [onUnlock, stopCamera]);

  const startScanner = async () => {
    stopCamera();
    const runId = activeRunRef.current;

    setErrorMsg('');
    setModelError('');
    setModelReady(false);
    setHandSeen(false);
    setSignalActive(false);
    holdMsRef.current = 0;
    setProgress(0);
    setPhase('opening_cam');

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('This browser does not support camera access.');
      }

      // 1) Open the live peephole webcam immediately inside the click gesture!
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });

      if (activeRunRef.current !== runId) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) throw new Error('Could not find peephole video element.');

      video.srcObject = stream;
      video.muted = true;
      video.playsInline = true;
      await video.play();

      // Peephole is immediately LIVE even while MediaPipe finishes waking up
      setPhase('scanning');

      // 2) Load MediaPipe WASM locally & wake HandLandmarker (CPU first fallback if GPU fails)
      let vision;
      try {
        vision = await FilesetResolver.forVisionTasks(LOCAL_WASM_URL);
      } catch {
        // Fallback to exact version CDN if local files aren't available
        vision = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm'
        );
      }

      if (activeRunRef.current !== runId) return;

      let detector: HandLandmarker;
      try {
        detector = await HandLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: MODEL_URL, delegate: 'CPU' },
          runningMode: 'VIDEO',
          numHands: 1,
        });
      } catch (innerErr) {
        const msg = innerErr instanceof Error ? innerErr.message : String(innerErr);
        setModelError(`Hand analyzer unavailable (${msg}). Use Secret Knock to enter.`);
        return;
      }

      if (activeRunRef.current !== runId) {
        detector.close();
        return;
      }

      landmarkerRef.current = detector;
      setModelReady(true);
      lastFrameTimeRef.current = performance.now();
      lastVideoTimeRef.current = -1;

      const loop = () => {
        if (unlockedRef.current || activeRunRef.current !== runId) return;
        const vid = videoRef.current;
        const cvs = canvasRef.current;
        const handDetector = landmarkerRef.current;
        if (!vid || !cvs || !handDetector) return;

        const now = performance.now();
        const dt = Math.min(120, now - lastFrameTimeRef.current);
        lastFrameTimeRef.current = now;

        if (
          vid.readyState >= 2 &&
          vid.videoWidth > 0 &&
          vid.currentTime !== lastVideoTimeRef.current
        ) {
          lastVideoTimeRef.current = vid.currentTime;
          if (cvs.width !== vid.videoWidth || cvs.height !== vid.videoHeight) {
            cvs.width = vid.videoWidth;
            cvs.height = vid.videoHeight;
          }

          const ctx = cvs.getContext('2d');
          let landmarks: Point3D[] | undefined;

          try {
            const result = handDetector.detectForVideo(vid, now);
            landmarks = result.landmarks?.[0];
          } catch (detectErr) {
            console.warn('Hand detection frame skipped:', detectErr);
          }

          if (ctx) {
            ctx.clearRect(0, 0, cvs.width, cvs.height);
          }

          if (landmarks && landmarks.length >= 21) {
            setHandSeen(true);
            const active = isGooseBeak(landmarks);
            setSignalActive(active);

            if (ctx) {
              ctx.lineWidth = 4;
              ctx.strokeStyle = active ? '#4ade80' : '#e9c873';
              ctx.lineCap = 'round';
              for (const [a, b] of HAND_CONNECTIONS) {
                ctx.beginPath();
                ctx.moveTo(landmarks[a].x * cvs.width, landmarks[a].y * cvs.height);
                ctx.lineTo(landmarks[b].x * cvs.width, landmarks[b].y * cvs.height);
                ctx.stroke();
              }
              for (let i = 0; i < landmarks.length; i++) {
                const pt = landmarks[i];
                const isBeakTip = i === 4 || i === 8;
                ctx.beginPath();
                ctx.arc(
                  pt.x * cvs.width,
                  pt.y * cvs.height,
                  isBeakTip ? 8.5 : 4.5,
                  0,
                  Math.PI * 2
                );
                ctx.fillStyle = isBeakTip
                  ? active
                    ? '#4ade80'
                    : '#f43f5e'
                  : '#5b2c82';
                ctx.fill();
                ctx.strokeStyle = '#f6efe0';
                ctx.lineWidth = 2;
                ctx.stroke();
              }
            }

            if (active) {
              holdMsRef.current = Math.min(950, holdMsRef.current + dt);
              const pct = Math.round((holdMsRef.current / 950) * 100);
              setProgress(pct);
              if (holdMsRef.current >= 950) {
                grantEntry();
                return;
              }
            } else {
              holdMsRef.current = Math.max(0, holdMsRef.current - dt * 0.5);
              setProgress(Math.round((holdMsRef.current / 950) * 100));
            }
          } else {
            setHandSeen(false);
            setSignalActive(false);
            holdMsRef.current = Math.max(0, holdMsRef.current - dt * 0.45);
            setProgress(Math.round((holdMsRef.current / 950) * 100));
          }
        }

        rafRef.current = requestAnimationFrame(loop);
      };

      rafRef.current = requestAnimationFrame(loop);
    } catch (err: unknown) {
      if (activeRunRef.current !== runId) return;
      stopCamera();
      const raw = err instanceof Error ? err.message : String(err);
      if (/NotAllowedError|Permission|denied/i.test(raw)) {
        setErrorMsg(
          'Camera permission was blocked. Allow camera access in your browser bar, or tap Secret Knock Instead.'
        );
      } else if (/NotFoundError|DevicesNotFound/i.test(raw)) {
        setErrorMsg('No camera detected on this device. Tap Secret Knock Instead to walk right in!');
      } else {
        setErrorMsg(raw || 'Could not start camera for the secret hand signal.');
      }
      setPhase('error');
    }
  };

  return (
    <div className="w-full h-full overflow-y-auto px-3 sm:px-6 py-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between gap-3 mb-3 pr-12">
          <button
            onClick={() => {
              stopCamera();
              onBackToMap();
            }}
            className="inline-flex items-center gap-1.5 text-sm text-[#e9d9b4] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Map
          </button>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#d9b875]">
            East Side · Members Only
          </span>
        </div>

        <div className="rounded-2xl border-[3.5px] border-[#18101c] shadow-[8px_8px_0px_#5b2c82] bg-[#2a1730] text-[#f6efe0] overflow-hidden">
          {/* Header plaque */}
          <div className="px-5 py-4 border-b-2 border-[#e9d9b4]/15 bg-[#1f1024] flex items-center gap-4">
            <img
              src={ASSETS.theGoose}
              alt="The Goose"
              referrerPolicy="no-referrer"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover object-top border-2 border-[#e9c873] bg-black shrink-0"
            />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#e9c873]">
                The Grand Order of the Gaggle · Step 1 of 3
              </p>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
                They Only Check Your Hand
              </h1>
              <p className="text-xs sm:text-sm text-[#e9d9b4]/85 mt-0.5">
                Look through the brass <strong>keyhole</strong> and hold your hand up—pinch your thumb and index finger together like a <strong>goose beak</strong> for one second.
              </p>
            </div>
          </div>

          {/* Enlarged Camera Keyhole Viewport */}
          <div className="p-4 sm:p-6 flex flex-col items-center gap-4">
            <div className="relative w-full max-w-4xl h-[54vh] min-h-[360px] max-h-[580px] rounded-2xl overflow-hidden border-[3.5px] border-[#d9b875]/80 bg-[#120b16] flex items-center justify-center shadow-[inset_0_0_40px_rgba(0,0,0,0.85)]">
              {/* Video element is always mounted so ref is ready immediately inside click handler */}
              <video
                ref={videoRef}
                playsInline
                muted
                autoPlay
                className={`absolute inset-0 w-full h-full object-cover scale-x-[-1] ${
                  phase === 'scanning' ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              />
              <canvas
                ref={canvasRef}
                className={`absolute inset-0 w-full h-full object-cover scale-x-[-1] pointer-events-none ${
                  phase === 'scanning' ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* Antique Brass Keyhole Cutout Layer */}
              <svg
                viewBox="0 0 800 560"
                preserveAspectRatio="xMidYMid slice"
                className="pointer-events-none absolute inset-0 w-full h-full z-10"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="gaggleDoorPlate" cx="50%" cy="46%" r="65%">
                    <stop offset="0%" stopColor="#261428" stopOpacity="0.96" />
                    <stop offset="65%" stopColor="#160c18" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#0b060d" stopOpacity="1" />
                  </radialGradient>
                </defs>

                {/* Solid antique door plate with even-odd keyhole cutout */}
                <path
                  d="M0,0 H800 V560 H0 Z M312,327 A145,145 0 1,1 488,327 L536,510 Q538,522 526,522 L274,522 Q262,522 264,510 Z"
                  fill="url(#gaggleDoorPlate)"
                  fillRule="evenodd"
                />

                {/* Subtle outer escutcheon plate rim */}
                <rect
                  x="26"
                  y="24"
                  width="748"
                  height="512"
                  rx="22"
                  fill="none"
                  stroke="#8b6929"
                  strokeOpacity="0.4"
                  strokeWidth="3"
                />

                {/* Heavy beveled brass keyhole frame */}
                <path
                  d="M312,327 A145,145 0 1,1 488,327 L536,510 Q538,522 526,522 L274,522 Q262,522 264,510 Z"
                  fill="none"
                  stroke="#18101c"
                  strokeWidth="22"
                  strokeLinejoin="round"
                />
                <path
                  d="M312,327 A145,145 0 1,1 488,327 L536,510 Q538,522 526,522 L274,522 Q262,522 264,510 Z"
                  fill="none"
                  stroke="#b58838"
                  strokeWidth="12"
                  strokeLinejoin="round"
                />
                <path
                  d="M312,327 A145,145 0 1,1 488,327 L536,510 Q538,522 526,522 L274,522 Q262,522 264,510 Z"
                  fill="none"
                  stroke={signalActive ? '#4ade80' : '#f0d386'}
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />

                {/* Four antique brass screw rivets */}
                {[
                  [56, 54],
                  [744, 54],
                  [56, 506],
                  [744, 506],
                ].map(([cx, cy]) => (
                  <g key={`${cx}-${cy}`}>
                    <circle cx={cx} cy={cy} r="9" fill="#8b6929" stroke="#18101c" strokeWidth="2.5" />
                    <line x1={cx - 5} y1={cy - 3} x2={cx + 5} y2={cy + 3} stroke="#2a170a" strokeWidth="2" />
                  </g>
                ))}
              </svg>

              {phase === 'intro' && (
                <div className="p-6 text-center flex flex-col items-center gap-3 relative z-20 max-w-[260px]">
                  <div className="w-16 h-16 rounded-full bg-[#5b2c82] border-2 border-[#e9c873] flex items-center justify-center shadow-lg">
                    <Hand className="w-8 h-8 text-[#f6efe0]" />
                  </div>
                  <p className="font-display font-bold text-lg drop-shadow">
                    Keyhole Security Check
                  </p>
                  <p className="text-xs text-[#e9d9b4]/90 leading-relaxed drop-shadow">
                    Hold your hand up to the brass keyhole. Video stays private right in your browser—or use the secret knock anytime.
                  </p>
                </div>
              )}

              {phase === 'opening_cam' && (
                <div className="p-6 text-center flex flex-col items-center gap-3 relative z-20">
                  <Loader2 className="w-8 h-8 text-[#e9c873] animate-spin" />
                  <p className="font-display font-bold text-lg drop-shadow">
                    Opening keyhole camera…
                  </p>
                </div>
              )}

              {phase === 'error' && (
                <div className="p-6 text-center flex flex-col items-center gap-2 relative z-20 max-w-[260px]">
                  <p className="font-display font-bold text-lg text-[#fca5a5]">
                    Camera didn’t open
                  </p>
                  <p className="text-xs text-[#e9d9b4]/90 leading-relaxed">
                    {errorMsg}
                  </p>
                </div>
              )}

              {phase === 'granted' && (
                <div className="p-6 text-center flex flex-col items-center gap-2 relative z-20">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#4ade80]">
                    HONK! Hand Signal Accepted
                  </p>
                  <p className="font-display font-extrabold text-2xl">
                    Unlocking the Door…
                  </p>
                </div>
              )}

              {/* Live status badge positioned cleanly at top center */}
              {phase === 'scanning' && (
                <div
                  className={`absolute top-3 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-md border-2 border-[#18101c] font-mono text-xs font-bold whitespace-nowrap shadow-lg ${
                    modelError
                      ? 'bg-[#b91c1c] text-[#f6efe0]'
                      : !modelReady
                        ? 'bg-[#18101c]/92 text-[#e9c873]'
                        : signalActive
                          ? 'bg-[#16a34a] text-[#f6efe0]'
                          : handSeen
                            ? 'bg-[#e9c873] text-[#18101c]'
                            : 'bg-[#18101c]/92 text-[#e9d9b4]'
                  }`}
                >
                  {modelError
                    ? 'Hand analyzer offline'
                    : !modelReady
                      ? 'Waking hand analyzer…'
                      : signalActive
                        ? 'Goose Beak detected! Hold…'
                        : handSeen
                          ? 'Pinch thumb + index finger'
                          : 'Show your hand inside the keyhole'}
                </div>
              )}

              {modelError && phase === 'scanning' && (
                <div className="absolute bottom-3 inset-x-6 z-20 rounded-lg bg-[#18101c]/94 border border-[#fca5a5]/50 px-3 py-2 text-[11px] text-[#fca5a5] text-center">
                  {modelError}
                </div>
              )}
            </div>

            {/* Hold-to-unlock progress bar */}
            {phase === 'scanning' && modelReady && (
              <div className="w-full max-w-4xl">
                <div className="h-3.5 w-full rounded-full bg-[#120b16] border-2 border-[#18101c] overflow-hidden">
                  <div
                    className="h-full bg-[#4ade80] transition-[width] duration-75"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Primary action buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {(phase === 'intro' || phase === 'error') && (
                <button
                  onClick={() => void startScanner()}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] border-2 border-[#18101c] shadow-[0_4px_0_#18101c] font-bold text-sm transition-transform active:translate-y-0.5 cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                  {phase === 'error' ? 'Try Camera Again' : 'Open Keyhole Camera'}
                </button>
              )}

              <button
                onClick={grantEntry}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#f6efe0] hover:bg-[#e5d4f2] text-[#18101c] border-2 border-[#18101c] shadow-[0_4px_0_#18101c] font-bold text-sm transition-transform active:translate-y-0.5 cursor-pointer"
              >
                <KeyRound className="w-4 h-4" />
                Secret Knock Instead
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
