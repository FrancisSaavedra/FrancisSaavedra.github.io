import * as THREE from "../assets/vendor/three.module.min.js";

function createEnvironmentTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const base = ctx.createLinearGradient(0, 0, 0, canvas.height);
  base.addColorStop(0, "#050608");
  base.addColorStop(0.28, "#11141a");
  base.addColorStop(0.5, "#343943");
  base.addColorStop(0.62, "#12151b");
  base.addColorStop(1, "#010102");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  function glow(x, y, radius, stops) {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    stops.forEach(([position, color]) => gradient.addColorStop(position, color));
    ctx.fillStyle = gradient;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  ctx.globalCompositeOperation = "lighter";
  glow(250, 170, 230, [
    [0, "rgba(255,255,255,0.98)"],
    [0.18, "rgba(230,238,255,0.62)"],
    [1, "rgba(255,255,255,0)"],
  ]);
  glow(760, 210, 170, [
    [0, "rgba(210,225,255,0.72)"],
    [1, "rgba(210,225,255,0)"],
  ]);
  glow(370, 340, 210, [
    [0, "rgba(255,77,0,0.5)"],
    [0.35, "rgba(255,77,0,0.16)"],
    [1, "rgba(255,77,0,0)"],
  ]);
  glow(900, 390, 180, [
    [0, "rgba(255,255,255,0.35)"],
    [1, "rgba(255,255,255,0)"],
  ]);
  ctx.globalCompositeOperation = "source-over";

  const texture = new THREE.CanvasTexture(canvas);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createTicks(radius) {
  const positions = [];
  const count = 24;
  for (let index = 0; index < count; index += 1) {
    const angle = (index / count) * Math.PI * 2;
    const inner = radius - 0.08;
    const outer = radius;
    positions.push(
      Math.cos(angle) * inner, Math.sin(angle) * inner, 0,
      Math.cos(angle) * outer, Math.sin(angle) * outer, 0
    );
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return new THREE.LineSegments(
    geometry,
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2 })
  );
}

export function initOrbital(host) {
  if (!host) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch (error) {
    host.dataset.webgl = "failed";
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.domElement.tabIndex = -1;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 100);
  camera.position.set(0, 0.15, 8.2);

  const environmentTexture = createEnvironmentTexture();
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const environment = pmrem.fromEquirectangular(environmentTexture).texture;
  scene.environment = environment;
  environmentTexture.dispose();
  pmrem.dispose();

  const chrome = new THREE.MeshPhysicalMaterial({
    color: 0xe8eaee,
    metalness: 1,
    roughness: 0.12,
    clearcoat: 0.6,
    clearcoatRoughness: 0.16,
    envMapIntensity: 1.55,
  });

  const darkMetal = new THREE.MeshPhysicalMaterial({
    color: 0x30343c,
    metalness: 0.94,
    roughness: 0.25,
    envMapIntensity: 1,
  });

  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.12,
    roughness: 0.03,
    transparent: true,
    opacity: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    envMapIntensity: 2.8,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const signalMaterial = new THREE.MeshStandardMaterial({
    color: 0xff4d00,
    emissive: 0xff2600,
    emissiveIntensity: 1.8,
    roughness: 0.22,
    metalness: 0.35,
  });
  const outerLineMaterial = new THREE.MeshBasicMaterial({
    color: 0xd3d6db,
    transparent: true,
    opacity: 0.2,
  });

  const root = new THREE.Group();
  root.position.set(0.32, 0.1, 0);
  root.rotation.z = -0.08;
  scene.add(root);

  const tilt = new THREE.Group();
  root.add(tilt);

  const spin = new THREE.Group();
  spin.rotation.y = 0.35;
  tilt.add(spin);

  const core = new THREE.Group();
  const coreGlass = new THREE.Mesh(new THREE.OctahedronGeometry(0.92, 0), glass);
  coreGlass.rotation.set(0.28, 0.5, 0.1);
  const coreEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(coreGlass.geometry),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.34 })
  );
  coreGlass.add(coreEdges);
  const coreInner = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), signalMaterial);
  core.add(coreGlass, coreInner);
  const coreLight = new THREE.PointLight(0xff4d00, 7, 5, 2);
  core.add(coreLight);
  spin.add(core);

  function ring(radius, tube, material, rotation, markerSize = 0.038) {
    const pivot = new THREE.Group();
    pivot.rotation.set(...rotation);
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 10, 220), material);
    pivot.add(mesh);
    if (markerSize) {
      const marker = new THREE.Mesh(new THREE.SphereGeometry(markerSize, 16, 12), chrome);
      marker.position.set(radius, 0, 0);
      pivot.add(marker);
    }
    spin.add(pivot);
    return pivot;
  }

  const ringA = ring(2.25, 0.022, chrome, [1.16, 0.16, 0.18]);
  const ringB = ring(1.6, 0.014, darkMetal, [-0.42, 1.08, 0.75], 0.03);
  const ringC = ring(2.92, 0.008, outerLineMaterial, [0.2, 0.54, 1.35], 0);
  ringC.add(createTicks(2.92));
  const ringABaseZ = ringA.rotation.z;
  const ringBBaseZ = ringB.rotation.z;
  const ringCBaseZ = ringC.rotation.z;

  const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 5.2, 8), chrome);
  spin.add(axis);
  const axisCapA = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), chrome);
  axisCapA.position.y = 2.6;
  const axisCapB = axisCapA.clone();
  axisCapB.position.y = -2.6;
  spin.add(axisCapA, axisCapB);

  const satellitePivot = new THREE.Group();
  satellitePivot.rotation.set(0.5, 0.9, 0.25);
  const satelliteBaseZ = satellitePivot.rotation.z;
  const satellite = new THREE.Mesh(new THREE.TetrahedronGeometry(0.09, 0), chrome);
  satellite.position.set(2.55, 0, 0);
  satellitePivot.add(satellite);
  spin.add(satellitePivot);

  const ambient = new THREE.AmbientLight(0xffffff, 0.16);
  const key = new THREE.DirectionalLight(0xffffff, 2.5);
  key.position.set(-3.5, 5, 4);
  const cool = new THREE.PointLight(0x8fa4ff, 20, 22);
  cool.position.set(4, 2.5, 3.5);
  const warm = new THREE.PointLight(0xff4d00, 18, 14);
  warm.position.set(-1.2, -0.8, 2.8);
  scene.add(ambient, key, cool, warm);

  const clock = new THREE.Clock();
  let frame = 0;
  let running = false;
  let visible = true;
  let targetX = 0;
  let targetY = 0;
  let latestTime = 0;

  function compose(time) {
    latestTime = time;
    const scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));

    tilt.rotation.y += (targetX * 0.22 - tilt.rotation.y) * 0.045;
    tilt.rotation.x += (-targetY * 0.16 - tilt.rotation.x) * 0.045;
    tilt.position.y = -0.08 + scroll * 0.75;
    tilt.scale.setScalar(1 - scroll * 0.08);

    spin.rotation.y = 0.35 + time * 0.05;
    ringA.rotation.z = ringABaseZ + time * 0.1;
    ringB.rotation.z = ringBBaseZ - time * 0.145;
    ringC.rotation.z = ringCBaseZ + time * 0.052;
    satellitePivot.rotation.z = satelliteBaseZ + time * 0.09;
    core.rotation.y = time * 0.18;
    core.rotation.x = Math.sin(time * 0.3) * 0.1;
    coreInner.scale.setScalar(1 + Math.sin(time * 1.8) * 0.05);
    warm.intensity = 18 + Math.sin(time * 1.4) * 3;
  }

  function draw() {
    renderer.render(scene, camera);
  }

  function loop() {
    if (!running) return;
    const time = clock.getElapsedTime();
    compose(time);
    draw();
    frame = window.requestAnimationFrame(loop);
  }

  function sync() {
    const shouldRun = visible && !document.hidden && !reducedMotion.matches;
    if (shouldRun && !running) {
      running = true;
      loop();
    } else if (!shouldRun && running) {
      running = false;
      window.cancelAnimationFrame(frame);
      compose(latestTime);
      draw();
    } else if (!shouldRun) {
      compose(latestTime);
      draw();
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      sync();
    },
    { threshold: 0 }
  );
  observer.observe(host);

  const hero = host.closest(".hero") || host;
  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    targetX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    targetY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
  });
  hero.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
  });

  function resize() {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = width < 600 ? 40 : 31;
    camera.position.z = width < 600 ? 9.6 : 8.2;
    camera.updateProjectionMatrix();
    if (!running) {
      compose(latestTime);
      draw();
    }
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();

  reducedMotion.addEventListener?.("change", sync);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pagehide", () => {
    running = false;
    window.cancelAnimationFrame(frame);
  });

  host.classList.add("is-live");
  sync();
}
