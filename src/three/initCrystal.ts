import * as THREE from "three";

export type CrystalTheme = "dark" | "light";

export interface CrystalOptions {
  theme: CrystalTheme;
  /** Accent hex (recolours core lines + dust in dark mode). */
  accent: number;
  /** Animate when true; render a single static frame when false. */
  motion: boolean;
}

export interface CrystalHandle {
  /** Recolour materials in place — never rebuild the scene. */
  setTheme: (theme: CrystalTheme, accent: number) => void;
  dispose: () => void;
}

const BG: Record<CrystalTheme, number> = { dark: 0x060d18, light: 0xeaeef3 };
const NAVY = 0x004081;
const CYAN = 0x00a9dc;
const GREEN = 0x57a11f;

/** Soft round dot texture so points render as glows, not squares. */
function makeDotTexture(): THREE.CanvasTexture {
  const size = 64;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

export function initCrystal(canvas: HTMLCanvasElement, opts: CrystalOptions): CrystalHandle {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(BG[opts.theme], 0.011);

  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 400);
  camera.position.z = 74;

  const group = new THREE.Group();
  scene.add(group);

  // 1. Core wireframe icosahedron.
  const coreMat = new THREE.LineBasicMaterial({ transparent: true, depthWrite: false });
  const core = new THREE.LineSegments(
    new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(20, 1)),
    coreMat,
  );
  group.add(core);

  // 2. Inner solid icosahedron.
  const innerMat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false });
  const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(13, 0), innerMat);
  group.add(inner);

  // 3. Outer wireframe icosahedron (counter-rotates).
  const outerMat = new THREE.LineBasicMaterial({ transparent: true, depthWrite: false });
  const outer = new THREE.LineSegments(
    new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(30, 1)),
    outerMat,
  );
  group.add(outer);

  // 4. Orbiting dust on random spherical shells (radius 24–40).
  const DUST = 280;
  const positions = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i++) {
    const r = 24 + Math.random() * 16;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const dotTexture = makeDotTexture();
  const dustMat = new THREE.PointsMaterial({
    size: 1.7,
    map: dotTexture,
    transparent: true,
    depthWrite: false,
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  group.add(dust);

  // ---- Theming (recolour in place) ----
  function applyTheme(theme: CrystalTheme, accent: number) {
    const dark = theme === "dark";
    const add = THREE.AdditiveBlending;
    const norm = THREE.NormalBlending;

    coreMat.color.setHex(dark ? accent : NAVY);
    coreMat.opacity = dark ? 0.5 : 0.85;
    coreMat.blending = dark ? add : norm;

    innerMat.color.setHex(dark ? NAVY : CYAN);
    innerMat.opacity = dark ? 0.18 : 0.07;
    innerMat.blending = dark ? add : norm;

    outerMat.color.setHex(GREEN);
    outerMat.opacity = dark ? 0.14 : 0.32;
    outerMat.blending = dark ? add : norm;

    dustMat.color.setHex(dark ? accent : 0x2a6fae);
    dustMat.opacity = dark ? 1 : 0.9;
    dustMat.blending = dark ? add : norm;

    for (const m of [coreMat, innerMat, outerMat, dustMat]) m.needsUpdate = true;

    renderer.setClearColor(BG[theme], 1);
    (scene.fog as THREE.FogExp2).color.setHex(BG[theme]);
  }
  applyTheme(opts.theme, opts.accent);

  // ---- Sizing ----
  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();

  // ---- Cursor parallax ----
  let mx = 0;
  let my = 0;
  function onMouseMove(e: MouseEvent) {
    mx = (e.clientX / window.innerWidth) * 2 - 1;
    my = (e.clientY / window.innerHeight) * 2 - 1;
  }

  function renderFrame() {
    renderer.render(scene, camera);
  }

  let raf = 0;
  function loop() {
    raf = requestAnimationFrame(loop);
    group.rotation.y += 0.0016;
    group.rotation.x += 0.0006;
    outer.rotation.y -= 0.004;
    outer.rotation.x += 0.001;
    camera.position.x += (mx * 22 - camera.position.x) * 0.045;
    camera.position.y += (-my * 15 - camera.position.y) * 0.045;
    camera.lookAt(0, 0, 0);
    renderFrame();
  }

  const onResize = () => {
    resize();
    if (!opts.motion) renderFrame();
  };
  window.addEventListener("resize", onResize);

  if (opts.motion) {
    window.addEventListener("mousemove", onMouseMove);
    loop();
  } else {
    camera.lookAt(0, 0, 0);
    renderFrame();
  }

  return {
    setTheme(theme, accent) {
      applyTheme(theme, accent);
      if (!opts.motion) renderFrame();
    },
    dispose() {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      core.geometry.dispose();
      inner.geometry.dispose();
      outer.geometry.dispose();
      dustGeo.dispose();
      coreMat.dispose();
      innerMat.dispose();
      outerMat.dispose();
      dustMat.dispose();
      dotTexture.dispose();
      renderer.dispose();
    },
  };
}
