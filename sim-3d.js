import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const host = document.getElementById('sim3dHost');
const scopeCanvas = document.getElementById('scopeCanvas');

if (host) {
  /* -----------------------------------------------------------------------
   * 1. Three.js Scene, Studio Lighting & Camera Presets
   * ----------------------------------------------------------------------- */
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, host.clientWidth / host.clientHeight, 0.1, 100);
  camera.position.set(6.4, 5.8, 7.6);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(host.clientWidth, host.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  host.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.target.set(0, 1.35, 0);
  controls.minDistance = 4.2;
  controls.maxDistance = 16;
  controls.maxPolarAngle = Math.PI * 0.49;

  scene.add(new THREE.AmbientLight(0xcfe0ff, 0.72));
  const key = new THREE.DirectionalLight(0xffffff, 1.55);
  key.position.set(7, 12, 8);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 28;
  key.shadow.camera.left = -6;
  key.shadow.camera.right = 6;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  scene.add(key);

  const goldRim = new THREE.DirectionalLight(0xf7d782, 0.95);
  goldRim.position.set(-8, 6, -6);
  scene.add(goldRim);

  const cyanFill = new THREE.PointLight(0x38bdf8, 0.7, 18);
  cyanFill.position.set(0, 3.5, -5);
  scene.add(cyanFill);

  const floorGrid = new THREE.GridHelper(18, 24, 0xd9ae4c, 0x1a273d);
  floorGrid.position.y = -0.35;
  floorGrid.material.opacity = 0.35;
  floorGrid.material.transparent = true;
  scene.add(floorGrid);

  /* -----------------------------------------------------------------------
   * 2. Build 3D Kinematic Assembly
   * ----------------------------------------------------------------------- */
  const matPLAWhite = new THREE.MeshStandardMaterial({ color: 0xe6ecf5, roughness: 0.48, metalness: 0.05 });
  const matPLADark  = new THREE.MeshStandardMaterial({ color: 0x1b2330, roughness: 0.52, metalness: 0.15 });
  const matServo    = new THREE.MeshStandardMaterial({ color: 0x141820, roughness: 0.42, metalness: 0.25 });
  const matPurple   = new THREE.MeshStandardMaterial({ color: 0xb93888, roughness: 0.4, metalness: 0.2 });
  const matMetal    = new THREE.MeshStandardMaterial({ color: 0xc2ccd9, roughness: 0.28, metalness: 0.85 });
  const matLinkX    = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35, metalness: 0.3 });
  const matLinkY    = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.3 });
  const matGoldBall = new THREE.MeshStandardMaterial({
    color: 0xf5c85c,
    metalness: 0.92,
    roughness: 0.14,
    emissive: 0x3b2604,
    emissiveIntensity: 0.35
  });

  const rigRoot = new THREE.Group();
  scene.add(rigRoot);

  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.22, 4.4), matPLAWhite);
  basePlate.receiveShadow = true;
  basePlate.castShadow = true;
  rigRoot.add(basePlate);

  const pillarL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.85, 0.42), matPLAWhite);
  pillarL.position.set(-0.55, 1.02, 0);
  pillarL.castShadow = true;
  rigRoot.add(pillarL);

  const pillarR = pillarL.clone();
  pillarR.position.x = 0.55;
  rigRoot.add(pillarR);

  const gimbalBlock = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.76, 0.76), new THREE.MeshStandardMaterial({
    color: 0x6ee7d2, roughness: 0.4, metalness: 0.12
  }));
  gimbalBlock.position.set(0, 1.72, 0);
  gimbalBlock.castShadow = true;
  rigRoot.add(gimbalBlock);

  const pinBolt = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.5, 16), matMetal);
  pinBolt.rotation.z = Math.PI / 2;
  pinBolt.position.set(0, 1.72, 0);
  rigRoot.add(pinBolt);

  // Servo 0 (Left MG996R — X Axis)
  const towerX = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.55, 1.5), matPLADark);
  towerX.position.set(-1.65, 0.88, 0.45);
  towerX.castShadow = true;
  rigRoot.add(towerX);

  const servoXBody = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.85, 1.25), matServo);
  servoXBody.position.set(-1.35, 0.92, 0.45);
  servoXBody.castShadow = true;
  rigRoot.add(servoXBody);

  const labelX = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.5, 0.32), matPurple);
  labelX.position.set(-0.98, 0.92, 0.55);
  rigRoot.add(labelX);

  const hornXPivot = new THREE.Group();
  hornXPivot.position.set(-1.35, 0.96, 1.12);
  rigRoot.add(hornXPivot);
  const hornXArm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.18, 0.1), matPLADark);
  hornXArm.position.set(-0.34, 0, 0);
  hornXPivot.add(hornXArm);
  const hornXHub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.14, 16), matMetal);
  hornXHub.rotation.x = Math.PI / 2;
  hornXPivot.add(hornXHub);

  // Servo 1 (Bottom MG996R — Y Axis)
  const towerY = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.55, 0.32), matPLAWhite);
  towerY.position.set(0.45, 0.88, -1.55);
  towerY.castShadow = true;
  rigRoot.add(towerY);

  const servoYBody = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.85, 0.72), matServo);
  servoYBody.position.set(0.45, 0.92, -1.25);
  servoYBody.castShadow = true;
  rigRoot.add(servoYBody);

  const labelY = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.5, 0.02), matPurple);
  labelY.position.set(0.55, 0.92, -0.88);
  rigRoot.add(labelY);

  const hornYPivot = new THREE.Group();
  hornYPivot.position.set(1.12, 0.96, -1.25);
  rigRoot.add(hornYPivot);
  const hornYArm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 0.95), matPLADark);
  hornYArm.position.set(0, 0, -0.34);
  hornYPivot.add(hornYArm);
  const hornYHub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.14, 16), matMetal);
  hornYHub.rotation.z = Math.PI / 2;
  hornYPivot.add(hornYHub);

  function makePushrod(mat) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1, 12), mat);
    mesh.castShadow = true;
    rigRoot.add(mesh);
    return mesh;
  }
  const rodX = makePushrod(matLinkX);
  const rodY = makePushrod(matLinkY);

  const PLATE_W = 5.4, PLATE_D = 3.8;
  const platePivot = new THREE.Group();
  platePivot.position.set(0, 2.08, 0);
  rigRoot.add(platePivot);

  const trayFloor = new THREE.Mesh(new THREE.BoxGeometry(PLATE_W, 0.14, PLATE_D), matPLAWhite);
  trayFloor.receiveShadow = true;
  trayFloor.castShadow = true;
  platePivot.add(trayFloor);

  const wallH = 0.24, wallT = 0.16;
  const wallN = new THREE.Mesh(new THREE.BoxGeometry(PLATE_W, wallH, wallT), matPLAWhite);
  wallN.position.set(0, 0.14, -PLATE_D / 2 + wallT / 2);
  const wallS = wallN.clone(); wallS.position.z = PLATE_D / 2 - wallT / 2;
  const wallW = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH, PLATE_D), matPLAWhite);
  wallW.position.set(-PLATE_W / 2 + wallT / 2, 0.14, 0);
  const wallE = wallW.clone(); wallE.position.x = PLATE_W / 2 - wallT / 2;
  [wallN, wallS, wallW, wallE].forEach((w) => { w.castShadow = true; w.receiveShadow = true; platePivot.add(w); });

  const fpcTab = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.55), matPLAWhite);
  fpcTab.position.set(0, 0.02, PLATE_D / 2 + 0.25);
  platePivot.add(fpcTab);
  const fpcPcb = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.06, 0.35), new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.4 }));
  fpcPcb.position.set(0, 0.1, PLATE_D / 2 + 0.22);
  platePivot.add(fpcPcb);

  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(PLATE_W - 0.34, PLATE_D - 0.34),
    new THREE.MeshPhysicalMaterial({ color: 0x19283e, roughness: 0.18, metalness: 0.12, transparent: true, opacity: 0.93 })
  );
  screenMesh.rotation.x = -Math.PI / 2;
  screenMesh.position.y = 0.085;
  screenMesh.receiveShadow = true;
  platePivot.add(screenMesh);

  const targetRing = new THREE.Mesh(
    new THREE.RingGeometry(0.16, 0.22, 32),
    new THREE.MeshBasicMaterial({ color: 0x34d399, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
  );
  targetRing.rotation.x = -Math.PI / 2;
  targetRing.position.y = 0.095;
  platePivot.add(targetRing);

  const clevisXLocal = new THREE.Vector3(-1.72, -0.1, 1.12);
  const clevisYLocal = new THREE.Vector3(1.12, -0.1, -1.62);
  const clevisMeshX = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.32), matPLADark);
  clevisMeshX.position.copy(clevisXLocal);
  platePivot.add(clevisMeshX);
  const clevisMeshY = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.32), matPLAWhite);
  clevisMeshY.position.copy(clevisYLocal);
  platePivot.add(clevisMeshY);

  const BALL_R = 0.28;
  const goldenBall = new THREE.Mesh(new THREE.SphereGeometry(BALL_R, 36, 36), matGoldBall);
  goldenBall.castShadow = true;
  platePivot.add(goldenBall);

  const TRAIL_LEN = 75;
  const trailPositions = new Float32Array(TRAIL_LEN * 3);
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
  const trailLine = new THREE.Line(
    trailGeo,
    new THREE.LineBasicMaterial({ color: 0xf7d782, transparent: true, opacity: 0.72 })
  );
  platePivot.add(trailLine);

  /* -----------------------------------------------------------------------
   * 3. Silky-Smooth Frame-Synced 50 Hz PD Controller + Continuous Physics
   * ----------------------------------------------------------------------- */
  const kpSlider = document.getElementById('kpSlider');
  const kdSlider = document.getElementById('kdSlider');
  const dbSlider = document.getElementById('dbSlider');
  const kpOut = document.getElementById('kpOut');
  const kdOut = document.getElementById('kdOut');
  const dbOut = document.getElementById('dbOut');
  const telePos = document.getElementById('telePos');
  const teleState = document.getElementById('teleState');
  const teleLeft = document.getElementById('teleLeft');
  const teleBottom = document.getElementById('teleBottom');
  const simModeBadge = document.getElementById('simModeBadge');

  const LEVEL_US = [1395, 1565];
  const BASE_SETPOINT = [126, 102];
  const MAX_TILT_US = [90, 60];
  const MAX_STEP_US = 15;

  let kpVal = 2.0, kdX = 36, kdY = 26, deadbandCounts = 5;
  let simMode = 'center';
  let simTime = 0;

  let bx = 54, by = 44, vx = 10, vy = 8;
  let posF = [bx, by];
  let velF = [0, 0];
  let servoUs = [LEVEL_US[0], LEVEL_US[1]];     // 50 Hz commanded servo PWM
  let visServoUs = [LEVEL_US[0], LEVEL_US[1]];  // Smooth continuous motor position
  let targetUs = [LEVEL_US[0], LEVEL_US[1]];
  let curSetX = BASE_SETPOINT[0], curSetY = BASE_SETPOINT[1];

  const scopeHist = [];
  const MAX_SCOPE = 160;
  const trailPts = [];

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  function adcToLocal(ax, ay) {
    const usableW = PLATE_W - 0.85;
    const usableD = PLATE_D - 0.85;
    return { x: ((ax / 255) - 0.5) * usableW, z: ((ay / 255) - 0.5) * usableD };
  }

  function updateSliderLabels() {
    kpVal = parseFloat(kpSlider.value);
    kdX = parseInt(kdSlider.value, 10);
    kdY = Math.round(kdX * (26 / 36));
    deadbandCounts = parseInt(dbSlider.value, 10);
    kpOut.textContent = kpVal.toFixed(1);
    kdOut.textContent = kdX + ' / ' + kdY;
    dbOut.textContent = '±' + deadbandCounts;
  }

  kpSlider.addEventListener('input', updateSliderLabels);
  kdSlider.addEventListener('input', updateSliderLabels);
  dbSlider.addEventListener('input', updateSliderLabels);
  updateSliderLabels();

  document.querySelectorAll('[data-simmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      simMode = btn.dataset.simmode;
      document.querySelectorAll('[data-simmode]').forEach((b) => b.classList.toggle('active-mode', b === btn));
      const labels = {
        center: '50 Hz PD Active',
        circle: 'Circle Trajectory',
        fig8: 'Figure-8 Tracking',
        gyro: 'Gyro + IMU Active',
        square: 'Square Waypoints',
        ponly: 'P-Only (No Damping!)'
      };
      simModeBadge.textContent = labels[simMode];
      if (simMode === 'ponly') {
        kdSlider.value = 0;
        updateSliderLabels();
        bx = 52; by = 52; vx = 0; vy = 0;
        posF = [bx, by]; velF = [0, 0];
      } else if (kdX === 0) {
        kdSlider.value = 36;
        updateSliderLabels();
      }
      trailPts.length = 0;
    });
  });

  const camPresets = {
    iso:    { pos: new THREE.Vector3(6.4, 5.8, 7.6), target: new THREE.Vector3(0, 1.35, 0) },
    top:    { pos: new THREE.Vector3(0.01, 9.2, 1.4), target: new THREE.Vector3(0, 2.0, 0) },
    gimbal: { pos: new THREE.Vector3(-4.2, 2.2, 4.3), target: new THREE.Vector3(-0.3, 1.25, 0) }
  };
  let camAnim = null;

  document.querySelectorAll('[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-cam]').forEach((b) => b.classList.toggle('active-mode', b === btn));
      const p = camPresets[btn.dataset.cam];
      if (p) camAnim = { toPos: p.pos.clone(), toTarget: p.target.clone(), t: 0 };
    });
  });

  document.getElementById('btnDropCorner').addEventListener('click', () => {
    bx = 36; by = 34; vx = 8; vy = 6;
    posF = [bx, by]; velF = [0, 0];
    trailPts.length = 0;
  });

  document.getElementById('btnNudge').addEventListener('click', () => {
    const a = Math.random() * Math.PI * 2;
    vx += Math.cos(a) * 105;
    vy += Math.sin(a) * 105;
  });

  document.getElementById('btnResetSim').addEventListener('click', () => {
    kpSlider.value = 2; kdSlider.value = 36; dbSlider.value = 5;
    updateSliderLabels();
    simMode = 'center';
    document.querySelectorAll('[data-simmode]').forEach((b) => b.classList.toggle('active-mode', b.dataset.simmode === 'center'));
    simModeBadge.textContent = '50 Hz PD Active';
    bx = 205; by = 180; vx = -6; vy = -5;
    posF = [bx, by]; velF = [0, 0];
    trailPts.length = 0;
  });

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = { x: 0, y: 0 };

  renderer.domElement.addEventListener('pointerdown', (e) => {
    downPos = { x: e.clientX, y: e.clientY };
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 7) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObject(screenMesh);
    if (hits.length > 0) {
      const localPt = platePivot.worldToLocal(hits[0].point.clone());
      const usableW = PLATE_W - 0.85, usableD = PLATE_D - 0.85;
      bx = clamp((localPt.x / usableW + 0.5) * 255, 10, 245);
      by = clamp((localPt.z / usableD + 0.5) * 255, 10, 245);
      vx = 0; vy = 0;
      posF = [bx, by]; velF = [0, 0];
      trailPts.length = 0;
    }
  });

  function computePDStep(axis, measured, sp) {
    const kd = axis === 0 ? kdX : kdY;
    const db = (simMode === 'center' || simMode === 'gyro') ? deadbandCounts : 0;
    const oldPos = posF[axis];
    const newPos = 0.5 * oldPos + 0.5 * measured;
    const speed = newPos - oldPos;

    posF[axis] = newPos;
    velF[axis] = 0.5 * velF[axis] + 0.5 * speed;

    let err = sp - posF[axis];
    if (err > db) err -= db;
    else if (err < -db) err += db;
    else err = 0;

    const out = kpVal * err - kd * velF[axis];
    return clamp(out, -MAX_TILT_US[axis], MAX_TILT_US[axis]);
  }

  function stepController50Hz() {
    if (simMode === 'circle') {
      curSetX = BASE_SETPOINT[0] + Math.cos(simTime * 1.15) * 56;
      curSetY = BASE_SETPOINT[1] + Math.sin(simTime * 1.15) * 48;
    } else if (simMode === 'fig8') {
      curSetX = BASE_SETPOINT[0] + Math.sin(simTime * 1.0) * 62;
      curSetY = BASE_SETPOINT[1] + Math.sin(simTime * 2.0) * 42;
    } else if (simMode === 'square') {
      const sq = [[74, 64], [180, 64], [180, 158], [74, 158]];
      const idx = Math.floor(simTime / 2.8) % 4;
      curSetX = sq[idx][0];
      curSetY = sq[idx][1];
    } else {
      curSetX = BASE_SETPOINT[0];
      curSetY = BASE_SETPOINT[1];
    }

    targetUs[0] = LEVEL_US[0] - computePDStep(0, bx, curSetX);
    targetUs[1] = LEVEL_US[1] - computePDStep(1, by, curSetY);

    for (let a = 0; a < 2; a++) {
      servoUs[a] += clamp(targetUs[a] - servoUs[a], -MAX_STEP_US, MAX_STEP_US);
    }

    scopeHist.push({ x: bx, y: by });
    if (scopeHist.length > MAX_SCOPE) scopeHist.shift();

    const settled = Math.abs(bx - curSetX) <= deadbandCounts + 2 &&
                    Math.abs(by - curSetY) <= deadbandCounts + 2 &&
                    Math.hypot(vx, vy) < 8;

    telePos.textContent = 'X=' + Math.round(bx) + ' Y=' + Math.round(by);
    teleState.textContent = simMode === 'gyro' ? 'IMU Stabilized' : (simMode === 'ponly' ? 'Oscillating (Kd=0)' : (settled ? 'Balanced' : 'Correcting'));
    teleState.style.color = simMode === 'ponly' ? '#f87171' : (settled || simMode === 'gyro' ? '#34d399' : '#f7d782');
    teleLeft.textContent = Math.round(visServoUs[0]) + ' us';
    teleBottom.textContent = Math.round(visServoUs[1]) + ' us';

    drawScope();
  }

  function drawScope() {
    if (!scopeCanvas) return;
    const sctx = scopeCanvas.getContext('2d');
    const W = scopeCanvas.width, H = scopeCanvas.height;
    sctx.clearRect(0, 0, W, H);

    sctx.strokeStyle = 'rgba(255,255,255,0.06)';
    sctx.lineWidth = 1;
    sctx.beginPath();
    sctx.moveTo(0, H / 2); sctx.lineTo(W, H / 2);
    for (let i = 1; i < 10; i++) {
      sctx.moveTo((W * i) / 10, 0); sctx.lineTo((W * i) / 10, H);
    }
    sctx.stroke();

    if (scopeHist.length < 2) return;
    function plot(key, color) {
      sctx.strokeStyle = color;
      sctx.lineWidth = 2;
      sctx.beginPath();
      for (let i = 0; i < scopeHist.length; i++) {
        const px = (i / (MAX_SCOPE - 1)) * W;
        const py = H - (scopeHist[i][key] / 255) * (H - 8) - 4;
        if (i === 0) sctx.moveTo(px, py); else sctx.lineTo(px, py);
      }
      sctx.stroke();
    }
    plot('x', '#f7d782');
    plot('y', '#38bdf8');
  }

  function positionRod(rodMesh, pA, pB) {
    const dir = new THREE.Vector3().subVectors(pB, pA);
    const len = dir.length();
    rodMesh.position.copy(pA).addScaledVector(dir, 0.5);
    rodMesh.scale.set(1, len, 1);
    rodMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  }

  let lastTime = performance.now();
  let ctrlAccum = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    simTime += dt;

    // 1. Run exact 50 Hz discrete PD controller on fixed 20 ms accumulator
    ctrlAccum += dt;
    while (ctrlAccum >= 0.02) {
      stepController50Hz();
      ctrlAccum -= 0.02;
    }

    // 2. Smooth continuous servo motor inertia (removes step jitter)
    const motorAlpha = 1 - Math.exp(-14 * dt);
    visServoUs[0] += (servoUs[0] - visServoUs[0]) * motorAlpha;
    visServoUs[1] += (servoUs[1] - visServoUs[1]) * motorAlpha;

    // 3. Continuous smooth double-integrator rolling physics every frame
    const tiltX = LEVEL_US[0] - visServoUs[0];
    const tiltY = LEVEL_US[1] - visServoUs[1];
    const drag = Math.exp(-0.55 * dt);

    vx = (vx + tiltX * 4.4 * dt) * drag;
    vy = (vy + tiltY * 5.2 * dt) * drag;
    bx += vx * dt;
    by += vy * dt;

    if (bx < 10)  { bx = 10;  vx = Math.abs(vx) * 0.45; }
    if (bx > 245) { bx = 245; vx = -Math.abs(vx) * 0.45; }
    if (by < 10)  { by = 10;  vy = Math.abs(vy) * 0.45; }
    if (by > 245) { by = 245; vy = -Math.abs(vy) * 0.45; }

    // 4. Camera preset lerp
    if (camAnim) {
      camAnim.t += dt * 3;
      const a = 1 - Math.exp(-8 * dt);
      camera.position.lerp(camAnim.toPos, a);
      controls.target.lerp(camAnim.toTarget, a);
      if (camAnim.t >= 1.5) camAnim = null;
    }

    // 5. Gyro Ship-Deck smooth baseplate motion
    let basePitch = 0, baseRoll = 0;
    if (simMode === 'gyro') {
      baseRoll  = Math.sin(simTime * 0.95) * 0.16;
      basePitch = Math.cos(simTime * 0.72) * 0.13;
    }
    const baseAlpha = 1 - Math.exp(-7 * dt);
    rigRoot.rotation.z += (baseRoll - rigRoot.rotation.z) * baseAlpha;
    rigRoot.rotation.x += (basePitch - rigRoot.rotation.x) * baseAlpha;

    // 6. Apply smooth plate tilt, rotating servo horns & solved pushrods
    const pdRoll  = -((LEVEL_US[0] - visServoUs[0]) / MAX_TILT_US[0]) * 0.19;
    const pdPitch =  ((LEVEL_US[1] - visServoUs[1]) / MAX_TILT_US[1]) * 0.17;

    platePivot.rotation.z = pdRoll - rigRoot.rotation.z;
    platePivot.rotation.x = pdPitch - rigRoot.rotation.x;

    hornXPivot.rotation.z = -platePivot.rotation.z * 2.3;
    hornYPivot.rotation.x =  platePivot.rotation.x * 2.3;

    rigRoot.updateMatrixWorld(true);
    const hornXTip = rigRoot.worldToLocal(hornXPivot.localToWorld(new THREE.Vector3(-0.68, 0, 0)));
    const clevXPos = rigRoot.worldToLocal(platePivot.localToWorld(clevisXLocal.clone()));
    positionRod(rodX, hornXTip, clevXPos);

    const hornYTip = rigRoot.worldToLocal(hornYPivot.localToWorld(new THREE.Vector3(0, 0, -0.68)));
    const clevYPos = rigRoot.worldToLocal(platePivot.localToWorld(clevisYLocal.clone()));
    positionRod(rodY, hornYTip, clevYPos);

    // 7. Smoothly update target ring, rolling Golden Ball & ribbon trail
    const spPos = adcToLocal(curSetX, curSetY);
    targetRing.position.set(spPos.x, 0.095, spPos.z);

    const bPos = adcToLocal(bx, by);
    goldenBall.position.set(bPos.x, 0.085 + BALL_R, bPos.z);
    goldenBall.rotation.z -= vx * dt * 0.07;
    goldenBall.rotation.x += vy * dt * 0.07;

    trailPts.push(new THREE.Vector3(bPos.x, 0.11, bPos.z));
    if (trailPts.length > TRAIL_LEN) trailPts.shift();
    for (let i = 0; i < TRAIL_LEN; i++) {
      const pt = trailPts[Math.min(i, trailPts.length - 1)] || new THREE.Vector3(bPos.x, 0.11, bPos.z);
      trailPositions[i * 3] = pt.x;
      trailPositions[i * 3 + 1] = pt.y;
      trailPositions[i * 3 + 2] = pt.z;
    }
    trailGeo.attributes.position.needsUpdate = true;

    controls.update();
    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);

  window.addEventListener('resize', () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
}
