import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';

const host = document.getElementById('stlCanvasHost');
const overlay = document.getElementById('stlOverlay');
const btnSpin = document.getElementById('stlAutoRotate');
const btnReset = document.getElementById('stlReset');
const clipSlider = document.getElementById('stlClipSlider');
const clipOut = document.getElementById('stlClipOut');

if (host) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(42, host.clientWidth / host.clientHeight, 0.1, 5000);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(host.clientWidth, host.clientHeight);
  renderer.localClippingEnabled = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  host.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.25;

  scene.add(new THREE.AmbientLight(0xdbe8ff, 0.7));

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
  keyLight.position.set(220, 320, 260);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xf7d782, 0.9);
  rimLight.position.set(-240, 140, -220);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.45);
  fillLight.position.set(0, -200, 180);
  scene.add(fillLight);

  // Hardware cross-section clipping plane (horizontal Y slice)
  const clipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 9999);

  const presets = {
    pla:  { color: 0xe6ecf5, metalness: 0.06, roughness: 0.48, wireframe: false },
    gold: { color: 0xdfb14b, metalness: 0.78, roughness: 0.26, wireframe: false },
    cad:  { color: 0x7da4cc, metalness: 0.22, roughness: 0.40, wireframe: false },
    wire: { color: 0x38bdf8, metalness: 0.2,  roughness: 0.4,  wireframe: true }
  };

  const material = new THREE.MeshStandardMaterial({
    color: presets.pla.color,
    metalness: presets.pla.metalness,
    roughness: presets.pla.roughness,
    clippingPlanes: [clipPlane],
    side: THREE.DoubleSide
  });

  let defaultCamPos = new THREE.Vector3(240, 190, 260);
  let minY = -100, maxY = 100;

  const loader = new STLLoader();
  loader.load(
    'assets/Ball_Platform_Tight_Screen_300mm.stl',
    (geometry) => {
      geometry.computeVertexNormals();
      geometry.center();
      geometry.rotateX(-Math.PI / 2);
      geometry.computeBoundingBox();

      const size = new THREE.Vector3();
      geometry.boundingBox.getSize(size);
      minY = geometry.boundingBox.min.y;
      maxY = geometry.boundingBox.max.y;
      clipPlane.constant = maxY + 5;

      const maxDim = Math.max(size.x, size.y, size.z) || 200;
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const grid = new THREE.GridHelper(maxDim * 1.6, 18, 0xd9ae4c, 0x223047);
      grid.position.y = minY - 2;
      grid.material.opacity = 0.35;
      grid.material.transparent = true;
      scene.add(grid);

      defaultCamPos = new THREE.Vector3(maxDim * 0.92, maxDim * 0.68, maxDim * 1.02);
      camera.position.copy(defaultCamPos);
      camera.near = maxDim * 0.005;
      camera.far = maxDim * 20;
      camera.updateProjectionMatrix();
      controls.target.set(0, 0, 0);
      controls.update();

      if (overlay) overlay.classList.add('hidden');
    },
    undefined,
    () => {
      if (overlay) {
        overlay.innerHTML = '<span>Interactive 3D preview requires HTTP hosting (GitHub Pages). Use Download STL above to inspect locally.</span>';
      }
    }
  );

  // Material switcher
  document.querySelectorAll('[data-mat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = presets[btn.dataset.mat];
      if (!p) return;
      document.querySelectorAll('[data-mat]').forEach((b) => b.classList.toggle('active-mode', b === btn));
      material.color.setHex(p.color);
      material.metalness = p.metalness;
      material.roughness = p.roughness;
      material.wireframe = p.wireframe;
    });
  });

  // Cross-section slicer
  if (clipSlider) {
    clipSlider.addEventListener('input', () => {
      const pct = parseInt(clipSlider.value, 10);
      clipOut.textContent = pct + '%';
      clipPlane.constant = pct >= 100 ? maxY + 10 : minY + ((maxY - minY) * pct) / 100;
    });
  }

  if (btnSpin) {
    btnSpin.addEventListener('click', () => {
      controls.autoRotate = !controls.autoRotate;
      btnSpin.textContent = controls.autoRotate ? 'Pause Spin' : 'Auto Spin';
    });
  }

  if (btnReset) {
    btnReset.addEventListener('click', () => {
      camera.position.copy(defaultCamPos);
      controls.target.set(0, 0, 0);
      if (clipSlider) {
        clipSlider.value = 100;
        clipOut.textContent = '100%';
        clipPlane.constant = maxY + 10;
      }
      controls.update();
    });
  }

  window.addEventListener('resize', () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  }
  animate();
}
