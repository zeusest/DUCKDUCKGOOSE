import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ArrowLeft,
  Backpack,
  Check,
  Crosshair,
  MessageSquare,
  MoreVertical,
  Upload,
  X,
} from 'lucide-react';
import { ASSETS } from '../data/gameWorld';

interface PanoramaHotspotDef {
  id: string;
  label: string;
  category: string;
  /** Equirectangular image coordinates (u: 0..1 left→right, v: 0..1 top→bottom) */
  u: number;
  v: number;
  portrait?: string;
  accentColor: string;
  clueTitle: string;
  clueText: string;
  /** Optional hook back into main game progression */
  triggersVhs?: boolean;
}

const SPHERE_RADIUS = 500;
const HOTSPOT_RADIUS = 420;

const HOTSPOTS: PanoramaHotspotDef[] = [
  {
    id: 'rooster_clerk',
    label: 'Rooster Clerk',
    category: 'Dialogue Clue',
    u: 0.62,
    v: 0.495,
    portrait: ASSETS.rooster,
    accentColor: '#3b82f6',
    clueTitle: 'Rooster’s Counter Confession',
    clueText:
      '“Yo, Father—a theatrical goose in a velvet cape came in at closing time asking for the ‘Santa Cruz Horror’ shelf. Paid a fifty-cent rewind fee in exact change and slipped something behind the tape inside The Lost Boys clamshell.”',
    triggersVhs: true,
  },
  {
    id: 'eagle_priest',
    label: 'Father Eagle',
    category: 'Case Note',
    u: 0.415,
    v: 0.535,
    portrait: ASSETS.fatherEagle,
    accentColor: '#a855f7',
    clueTitle: 'The Rattling VHS Box',
    clueText:
      '“Strange weight on this copy of The Lost Boys. Feels heavier than magnetic tape—and there’s a faint dusting of purple greasepaint along the blue plastic hinge. Remind me to pop it open from INVENTORY back at the desk.”',
    triggersVhs: true,
  },
  {
    id: 'possum_priest',
    label: 'Father O’Possum',
    category: 'Archivist Tip',
    u: 0.145,
    v: 0.605,
    portrait: ASSETS.fatherOpossum,
    accentColor: '#eab308',
    clueTitle: 'Aisle Three Discovery',
    clueText:
      '“Ach, Eagle! Behind the surf documentaries I found a bent paperclip and a scrap of a playbill stamped ‘MIDNIGHT CURTAIN.’ Whoever took the whale head loves Santa Cruz cinema more than butterscotch!”',
  },
  {
    id: 'be_kind_rewind',
    label: 'Be Kind Rewind',
    category: 'Physical Evidence',
    u: 0.745,
    v: 0.765,
    accentColor: '#f43f5e',
    clueTitle: 'White Feather by the Return Slot',
    clueText:
      'Tucked right under the “BE KIND REWIND” decal: one spotless white tail feather dusted with stage glitter, and a receipt stub timed 11:48 PM signed simply “A. G. Shadow.”',
  },
];

/** Convert equirectangular (u, v) to 3D point inside a (-1, 1, 1)-scaled SphereGeometry */
function uvToSpherePoint(u: number, v: number, radius: number): THREE.Vector3 {
  const phi = u * Math.PI * 2;
  const theta = v * Math.PI;
  const x = radius * Math.cos(phi) * Math.sin(theta);
  const y = radius * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

/** Generate a soft radial glow texture procedurally (zero external assets) */
function createGlowTexture(colorHex: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      4,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.28, colorHex);
    grad.addColorStop(0.65, `${colorHex}44`);
    grad.addColorStop(1, `${colorHex}00`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Convert yaw/pitch (deg) to camera look-at direction */
function yawPitchToDir(yawDeg: number, pitchDeg: number, out: THREE.Vector3): THREE.Vector3 {
  const lat = THREE.MathUtils.degToRad(pitchDeg);
  const lon = THREE.MathUtils.degToRad(yawDeg);
  const cosLat = Math.cos(lat);
  out.set(
    cosLat * Math.cos(lon),
    Math.sin(lat),
    cosLat * Math.sin(lon)
  );
  return out;
}

interface DebugHit {
  yaw: string;
  pitch: string;
  u: string;
  v: string;
  x: string;
  y: string;
  z: string;
}

interface VideoStorePanoramaProps {
  onBackToMap: () => void;
  onOpenChat: () => void;
  onCollectVhs?: () => void;
  onOpenVhsCase?: () => void;
}

const DEFAULT_PANORAMA_URL = '/assets/aistudio/1798425139335_3c5820dd.jpg';

// Reusable scratch math objects (zero GC in animation loop)
const _raycaster = new THREE.Raycaster();
const _ndc = new THREE.Vector2();
const _lookTarget = new THREE.Vector3();

export function VideoStorePanorama({
  onBackToMap,
  onOpenChat,
  onCollectVhs,
  onOpenVhsCase,
}: VideoStorePanoramaProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [activeHotspot, setActiveHotspot] = useState<PanoramaHotspotDef | null>(null);
  const [collectedIds, setCollectedIds] = useState<string[]>([]);
  const [inventoryOpen, setInventoryOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [debugMode, setDebugMode] = useState(false);
  const [debugHit, setDebugHit] = useState<DebugHit | null>(null);
  const [loading, setLoading] = useState(true);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  // Refs synced for imperative Three.js handlers without tearing down WebGL
  const debugModeRef = useRef(debugMode);
  const collectedRef = useRef(collectedIds);
  const swapTextureFnRef = useRef<((url: string) => void) | null>(null);
  const updateHotspotVisualsRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    debugModeRef.current = debugMode;
  }, [debugMode]);

  useEffect(() => {
    collectedRef.current = collectedIds;
    updateHotspotVisualsRef.current?.();
  }, [collectedIds]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#120c14');

    const camera = new THREE.PerspectiveCamera(
      72,
      container.clientWidth / Math.max(1, container.clientHeight),
      1,
      1100
    );
    camera.position.set(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.cursor = 'grab';
    container.appendChild(renderer.domElement);

    // Inverted equirectangular sphere wrapped around the camera at (0, 0, 0)
    const sphereGeo = new THREE.SphereGeometry(SPHERE_RADIUS, 64, 40);
    sphereGeo.scale(-1, 1, 1);

    const sphereMat = new THREE.MeshBasicMaterial({ color: '#1b1420' });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphereMesh);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const loader = new THREE.TextureLoader();
    let currentTexture: THREE.Texture | null = null;

    const loadPanoramaUrl = (url: string) => {
      setLoading(true);
      loader.load(
        url,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = maxAniso;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.needsUpdate = true;
          if (currentTexture) currentTexture.dispose();
          currentTexture = tex;
          sphereMat.color.set('#ffffff');
          sphereMat.map = tex;
          sphereMat.needsUpdate = true;
          setLoading(false);
        },
        undefined,
        () => {
          setLoading(false);
        }
      );
    };

    swapTextureFnRef.current = loadPanoramaUrl;
    loadPanoramaUrl(DEFAULT_PANORAMA_URL);

    // Build subtle glowing 3D detective hotspots inside the sphere
    const hotspotGroup = new THREE.Group();
    scene.add(hotspotGroup);

    const hitTargets: THREE.Mesh[] = [];
    const hotspotEntries: {
      def: PanoramaHotspotDef;
      group: THREE.Group;
      ringMat: THREE.MeshBasicMaterial;
      coreMat: THREE.MeshBasicMaterial;
      glowMat: THREE.SpriteMaterial;
      ring: THREE.Mesh;
      glow: THREE.Sprite;
    }[] = [];

    const coreGeo = new THREE.SphereGeometry(8.5, 16, 16);
    const ringGeo = new THREE.RingGeometry(13.5, 17.5, 32);
    const hitGeo = new THREE.SphereGeometry(28, 12, 12);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const glowTextures: THREE.CanvasTexture[] = [];

    HOTSPOTS.forEach((def) => {
      const group = new THREE.Group();
      const pos = uvToSpherePoint(def.u, def.v, HOTSPOT_RADIUS);
      group.position.copy(pos);
      group.lookAt(0, 0, 0);

      const coreMat = new THREE.MeshBasicMaterial({
        color: '#f6efe0',
        transparent: true,
        opacity: 0.92,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      group.add(core);

      const ringMat = new THREE.MeshBasicMaterial({
        color: def.accentColor,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.95,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      group.add(ring);

      const glowTex = createGlowTexture(def.accentColor);
      glowTextures.push(glowTex);
      const glowMat = new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      });
      const glow = new THREE.Sprite(glowMat);
      glow.scale.set(54, 54, 1);
      group.add(glow);

      // Generous invisible touch hit sphere for mobile finger taps
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.userData = { hotspotId: def.id };
      group.add(hitMesh);
      hitTargets.push(hitMesh);

      hotspotGroup.add(group);
      hotspotEntries.push({ def, group, ringMat, coreMat, glowMat, ring, glow });
    });

    updateHotspotVisualsRef.current = () => {
      const collected = collectedRef.current;
      hotspotEntries.forEach((entry) => {
        const isDone = collected.includes(entry.def.id);
        entry.ringMat.color.set(isDone ? '#4ade80' : entry.def.accentColor);
        entry.coreMat.color.set(isDone ? '#dcfce7' : '#f6efe0');
        entry.glowMat.opacity = isDone ? 0.38 : 0.85;
      });
    };

    // Camera yaw/pitch state — starts facing u≈0.53 (between Eagle and Rooster!)
    let targetYaw = 192;
    let targetPitch = -4;
    let currentYaw = targetYaw;
    let currentPitch = targetPitch;

    let isDragging = false;
    let downX = 0;
    let downY = 0;
    let lastX = 0;
    let lastY = 0;
    let dragDistance = 0;

    const handleRaycast = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_ndc, camera);

      const hits = _raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        const id = hits[0].object.userData.hotspotId as string;
        const found = HOTSPOTS.find((h) => h.id === id);
        if (found) {
          setActiveHotspot(found);
          return;
        }
      }

      // Debug coordinates tap on the panorama sphere
      if (debugModeRef.current) {
        const sphereHits = _raycaster.intersectObject(sphereMesh, false);
        if (sphereHits.length > 0) {
          const p = sphereHits[0].point;
          const r = p.length();
          const theta = Math.acos(THREE.MathUtils.clamp(p.y / r, -1, 1));
          let phi = Math.atan2(p.z, p.x);
          if (phi < 0) phi += Math.PI * 2;
          const u = phi / (Math.PI * 2);
          const v = theta / Math.PI;
          const yaw = THREE.MathUtils.radToDeg(phi);
          const pitch = THREE.MathUtils.radToDeg(Math.PI / 2 - theta);

          const info: DebugHit = {
            yaw: yaw.toFixed(1),
            pitch: pitch.toFixed(1),
            u: u.toFixed(3),
            v: v.toFixed(3),
            x: p.x.toFixed(1),
            y: p.y.toFixed(1),
            z: p.z.toFixed(1),
          };
          console.log('[360 Debug Coordinates]', info);
          setDebugHit(info);
        }
      }
    };

    // Mouse controls
    const onPointerDown = (e: MouseEvent) => {
      isDragging = true;
      dragDistance = 0;
      downX = e.clientX;
      downY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
    };

    let lastHoverCheck = 0;
    const onPointerMove = (e: MouseEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        dragDistance += Math.hypot(dx, dy);

        targetYaw -= dx * 0.16;
        targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.16, -72, 72);
        return;
      }

      // Throttled hover cursor & label hint
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;
      const rect = renderer.domElement.getBoundingClientRect();
      _ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_ndc, camera);
      const hits = _raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        const id = hits[0].object.userData.hotspotId as string;
        const found = HOTSPOTS.find((h) => h.id === id);
        renderer.domElement.style.cursor = 'pointer';
        setHoveredLabel(found?.label ?? null);
      } else {
        renderer.domElement.style.cursor = debugModeRef.current ? 'crosshair' : 'grab';
        setHoveredLabel(null);
      }
    };

    const onPointerUp = (e: MouseEvent) => {
      if (!isDragging) return;
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
      const moved = Math.max(dragDistance, Math.hypot(e.clientX - downX, e.clientY - downY));
      if (moved < 8) {
        handleRaycast(e.clientX, e.clientY);
      }
    };

    // Native mobile touch controls (disables page scroll / pinch zoom)
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      e.preventDefault();
      const t = e.touches[0];
      isDragging = true;
      dragDistance = 0;
      downX = t.clientX;
      downY = t.clientY;
      lastX = t.clientX;
      lastY = t.clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length !== 1) return;
      e.preventDefault();
      const t = e.touches[0];
      const dx = t.clientX - lastX;
      const dy = t.clientY - lastY;
      lastX = t.clientX;
      lastY = t.clientY;
      dragDistance += Math.hypot(dx, dy);

      targetYaw -= dx * 0.22;
      targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.22, -72, 72);
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!isDragging) return;
      isDragging = false;
      const t = e.changedTouches[0];
      if (!t) return;
      const moved = Math.max(dragDistance, Math.hypot(t.clientX - downX, t.clientY - downY));
      if (moved < 10) {
        handleRaycast(t.clientX, t.clientY);
      }
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    dom.addEventListener('touchstart', onTouchStart, { passive: false });
    dom.addEventListener('touchmove', onTouchMove, { passive: false });
    dom.addEventListener('touchend', onTouchEnd);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Smooth animation loop with software-WebGL pacing guard
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      // Exponential smoothing for silky drag-to-look
      if (isSoftwareGl) {
        currentYaw = targetYaw;
        currentPitch = targetPitch;
      } else {
        currentYaw = THREE.MathUtils.damp(currentYaw, targetYaw, 11, dt);
        currentPitch = THREE.MathUtils.damp(currentPitch, targetPitch, 11, dt);
      }

      yawPitchToDir(currentYaw, currentPitch, _lookTarget);
      camera.lookAt(_lookTarget);

      // Gentle breathing pulse on 3D hotspot rings
      const t = now * 0.0028;
      for (let i = 0; i < hotspotEntries.length; i++) {
        const entry = hotspotEntries[i];
        const done = collectedRef.current.includes(entry.def.id);
        const s = done ? 0.92 : 1 + Math.sin(t + i * 1.4) * 0.14;
        entry.ring.scale.set(s, s, 1);
        const gScale = done ? 38 : 54 + Math.sin(t + i * 1.4) * 9;
        entry.glow.scale.set(gScale, gScale, 1);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      dom.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      dom.removeEventListener('touchstart', onTouchStart);
      dom.removeEventListener('touchmove', onTouchMove);
      dom.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('resize', onResize);

      if (currentTexture) currentTexture.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      coreGeo.dispose();
      ringGeo.dispose();
      hitGeo.dispose();
      hitMat.dispose();
      glowTextures.forEach((t) => t.dispose());
      hotspotEntries.forEach((e) => {
        e.ringMat.dispose();
        e.coreMat.dispose();
        e.glowMat.dispose();
      });
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
      swapTextureFnRef.current = null;
      updateHotspotVisualsRef.current = null;
    };
  }, []);

  const handleCollect = (spot: PanoramaHotspotDef) => {
    setCollectedIds((prev) => (prev.includes(spot.id) ? prev : [...prev, spot.id]));
    if (spot.triggersVhs) {
      onCollectVhs?.();
    }
    setActiveHotspot(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    swapTextureFnRef.current?.(url);
    setMenuOpen(false);
    e.target.value = '';
  };

  const collectedHotspots = HOTSPOTS.filter((h) => collectedIds.includes(h.id));

  return (
    <div className="relative w-full h-full bg-[#120c14] overflow-hidden select-none">
      {/* Dedicated Three.js canvas mount (no sibling overlays inside) */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Loading veil */}
      {loading && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#120c14]/90 text-[#f6efe0]">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#d9b875]">
            Loading 1996 Video Store…
          </p>
        </div>
      )}

      {/* Subtle hover label */}
      {hoveredLabel && !activeHotspot && (
        <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-md bg-[#161018]/92 border border-[#d9b875]/70 text-[#f6efe0] font-mono text-xs tracking-wide whitespace-nowrap">
          Tap: {hoveredLabel}
        </div>
      )}

      {/* Minimal Top-Left HUD: Back, Clues Found counter, Inventory drawer toggle */}
      <div className="absolute top-3 left-3 z-30 flex flex-wrap items-center gap-2 max-w-[78%]">
        <button
          onClick={onBackToMap}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#161018]/92 hover:bg-[#5b2c82] text-[#f6efe0] border border-[#e9d9b4]/35 text-xs font-bold whitespace-nowrap transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Map
        </button>

        <div className="px-3 py-1.5 rounded-lg bg-[#161018]/92 border border-[#d9b875]/55 text-[#f6efe0] font-mono text-xs font-bold tabular-nums whitespace-nowrap">
          Clues Found: {collectedIds.length} / {HOTSPOTS.length}
        </div>

        <button
          onClick={() => setInventoryOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#161018]/92 hover:bg-[#5b2c82] text-[#f6efe0] border border-[#e9d9b4]/35 text-xs font-bold whitespace-nowrap transition-colors"
        >
          <Backpack className="w-3.5 h-3.5 text-[#d9b875]" />
          Clue Bag
        </button>
      </div>

      {/* Minimal Top-Right Corner Menu (clears global floating mute button at right-3) */}
      <div className="absolute top-3 right-14 z-30 flex flex-col items-end">
        <button
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Panorama tools"
          title="Panorama tools"
          className="p-2 rounded-lg bg-[#161018]/92 hover:bg-[#5b2c82] text-[#e9d9b4] hover:text-white border border-[#e9d9b4]/30 transition-colors"
        >
          <MoreVertical className="w-4 h-4" />
        </button>

        {menuOpen && (
          <div className="mt-2 w-52 rounded-xl bg-[#161018]/96 border border-[#d9b875]/45 shadow-2xl p-2 flex flex-col gap-1">
            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenChat();
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#5b2c82] text-left text-xs font-semibold text-[#f6efe0] transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#d9b875]" />
              Chat with Rooster
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#5b2c82] text-left text-xs font-semibold text-[#f6efe0] transition-colors"
            >
              <Upload className="w-3.5 h-3.5 text-[#d9b875]" />
              Swap Panorama Image
            </button>

            <button
              onClick={() => {
                setDebugMode((v) => !v);
                setMenuOpen(false);
              }}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-xs font-semibold transition-colors ${
                debugMode
                  ? 'bg-[#5b2c82] text-[#f6efe0]'
                  : 'hover:bg-white/10 text-[#e9d9b4]'
              }`}
            >
              <Crosshair className="w-3.5 h-3.5" />
              Debug Coordinates: {debugMode ? 'ON' : 'OFF'}
            </button>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* Debug coordinates readout */}
      {debugMode && (
        <div className="pointer-events-none absolute top-16 right-3 z-20 max-w-[260px] rounded-lg bg-[#0e0a10]/94 border border-[#a855f7]/70 px-3 py-2 font-mono text-[10px] leading-relaxed text-[#e9d9b4]">
          <p className="text-[#c084fc] font-bold uppercase tracking-wider mb-0.5">
            Debug Coordinates
          </p>
          {debugHit ? (
            <>
              <p>
                yaw: {debugHit.yaw}° · pitch: {debugHit.pitch}°
              </p>
              <p>
                u: {debugHit.u} · v: {debugHit.v}
              </p>
              <p>
                xyz: ({debugHit.x}, {debugHit.y}, {debugHit.z})
              </p>
            </>
          ) : (
            <p className="opacity-80">Tap anywhere on the scene to log coordinates.</p>
          )}
        </div>
      )}

      {/* Inventory / Collected Clues drawer */}
      {inventoryOpen && (
        <div className="absolute top-14 left-3 z-40 w-[min(320px,90vw)] max-h-[60vh] overflow-y-auto rounded-xl bg-[#161018]/96 border-2 border-[#d9b875]/60 shadow-2xl p-4 text-[#f6efe0]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-extrabold text-base text-[#f6efe0]">
              Collected Clues ({collectedHotspots.length}/{HOTSPOTS.length})
            </h3>
            <button
              onClick={() => setInventoryOpen(false)}
              aria-label="Close clue bag"
              className="p-1 text-[#e9d9b4]/70 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {collectedHotspots.length === 0 ? (
            <p className="text-xs text-[#e9d9b4]/75 leading-relaxed">
              Drag to look around Coastal Video and tap the glowing markers to gather clues.
            </p>
          ) : (
            <div className="space-y-2.5">
              {collectedHotspots.map((spot) => (
                <div
                  key={spot.id}
                  className="rounded-lg bg-[#231926] border border-[#e9d9b4]/20 p-3"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#d9b875]">
                    {spot.category}
                  </p>
                  <p className="font-display font-bold text-sm mt-0.5">
                    {spot.clueTitle}
                  </p>
                  <p className="text-xs text-[#e9d9b4]/80 leading-snug mt-1">
                    {spot.clueText}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Sleek retro 1990s noir bottom modal card when a hotspot is tapped */}
      {activeHotspot && (
        <div className="absolute bottom-4 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-xl z-40">
          <div className="rounded-2xl bg-[#140e16]/96 border-2 border-[#d9b875] shadow-[0_14px_40px_rgba(0,0,0,0.8)] p-4 sm:p-5 text-[#f6efe0]">
            <div className="flex items-start gap-3.5">
              {activeHotspot.portrait && (
                <img
                  src={activeHotspot.portrait}
                  alt={activeHotspot.label}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover object-top border-2 bg-black shrink-0"
                  style={{ borderColor: activeHotspot.accentColor }}
                />
              )}
              <div className="min-w-0 flex-1">
                <p
                  className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] mb-0.5"
                  style={{ color: activeHotspot.accentColor }}
                >
                  {activeHotspot.category} · {activeHotspot.label}
                </p>
                <h2 className="font-display font-extrabold text-lg sm:text-xl leading-tight mb-1.5">
                  {activeHotspot.clueTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#e9d9b4]/90 leading-relaxed">
                  {activeHotspot.clueText}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 mt-4 pt-3 border-t border-[#e9d9b4]/15">
              <button
                onClick={() => setActiveHotspot(null)}
                className="px-4 py-2 rounded-lg border border-[#e9d9b4]/30 text-[#e9d9b4] hover:bg-white/10 text-xs sm:text-sm font-semibold transition-colors"
              >
                Close
              </button>
              {activeHotspot.triggersVhs && onOpenVhsCase && (
                <button
                  onClick={() => {
                    onCollectVhs?.();
                    setCollectedIds((prev) =>
                      prev.includes(activeHotspot.id) ? prev : [...prev, activeHotspot.id]
                    );
                    setActiveHotspot(null);
                    onOpenVhsCase();
                  }}
                  className="px-4 py-2 rounded-lg bg-[#d9b875] hover:bg-[#e5c98b] text-[#18101c] border border-[#18101c] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  Open VHS Case
                </button>
              )}
              <button
                onClick={() => handleCollect(activeHotspot)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#5b2c82] hover:bg-[#6d389a] text-[#f6efe0] border border-[#e9d9b4]/45 text-xs sm:text-sm font-bold transition-colors"
              >
                <Check className="w-4 h-4" />
                {collectedIds.includes(activeHotspot.id) ? 'Already Collected' : 'Collect Clue'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
