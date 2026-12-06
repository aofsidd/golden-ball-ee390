/* =========================================================================
 * Golden Ball — Motion Design, Hotspots, Lightbox, Live PCB Gerber & Tabs
 * ========================================================================= */

(function () {
  /* 1. Scroll Progress Bar */
  const progressEl = document.getElementById('scrollProgress');
  function updateScrollBar() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    if (progressEl && max > 0) {
      progressEl.style.width = ((window.scrollY / max) * 100).toFixed(1) + '%';
    }
  }
  window.addEventListener('scroll', updateScrollBar, { passive: true });
  updateScrollBar();

  /* 2. Scroll-Triggered Reveal + Animated Spec Counters */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');

      const counter = entry.target.querySelector('[data-count]');
      if (counter && !counter.dataset.done) {
        counter.dataset.done = '1';
        const target = parseFloat(counter.dataset.count);
        const prefix = counter.dataset.prefix || '';
        const suffix = counter.dataset.suffix || '';
        const start = performance.now();
        const dur = 900;
        function tick(now) {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          counter.textContent = prefix + Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }
      revealObs.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

  /* 3. Cursor-Following Golden Card Spotlight */
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* 4. Subtle Ambient Hero Gold Dust Particles */
  const pCanvas = document.getElementById('heroParticles');
  if (pCanvas) {
    const pctx = pCanvas.getContext('2d');
    const dots = [];
    function resizeHero() {
      pCanvas.width = pCanvas.clientWidth;
      pCanvas.height = pCanvas.clientHeight;
    }
    resizeHero();
    window.addEventListener('resize', resizeHero);
    for (let i = 0; i < 38; i++) {
      dots.push({
        x: Math.random() * pCanvas.width,
        y: Math.random() * pCanvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.28,
        r: 1 + Math.random() * 2.1,
        a: 0.25 + Math.random() * 0.55
      });
    }
    (function drawParticles() {
      pctx.clearRect(0, 0, pCanvas.width, pCanvas.height);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0) d.x = pCanvas.width;
        if (d.x > pCanvas.width) d.x = 0;
        if (d.y < 0) d.y = pCanvas.height;
        if (d.y > pCanvas.height) d.y = 0;
        pctx.fillStyle = 'rgba(247, 215, 130, ' + d.a.toFixed(2) + ')';
        pctx.beginPath();
        pctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        pctx.fill();
      }
      requestAnimationFrame(drawParticles);
    })();
  }

  /* 5. Interactive Exploded CAD Hotspots */
  const hotspotsData = [
    {
      title: '1. 300 mm Tight-Fit Touchscreen Tray',
      desc: 'Custom 3D-printed cradle housing the 4-wire resistive glass sheet with raised safety walls.',
      tag: '8-bit X/Y + Z'
    },
    {
      title: '2. 4-Wire FPC Breakout Pocket',
      desc: 'Routes X+, X−, Y+, and Y− cleanly from the screen ribbon directly to CH552 analog pins A0–A3.',
      tag: 'P1.1/1.4/1.5/3.2'
    },
    {
      title: '3. Central 2-DOF Universal Gimbal',
      desc: 'Cross-pin central joint carries the platform weight while decoupling pitch and roll axes.',
      tag: '2-Axis Pivot'
    },
    {
      title: '4. Vertical Pushrod Linkages',
      desc: 'Transfers servo horn rotation smoothly to the under-plate clevises with minimal backlash.',
      tag: 'Low Backlash'
    },
    {
      title: '5. Orthogonal MG996R 20 kg Servos',
      desc: 'High-torque metal-gear actuators driven at 50 Hz PWM on P3.1 (X) and P3.0 (Y) from 5V PCB rails.',
      tag: '2 × 20 kg·cm'
    }
  ];

  const hsTitle = document.getElementById('hsTitle');
  const hsDesc = document.getElementById('hsDesc');
  const hsTag = document.getElementById('hsTag');
  document.querySelectorAll('.hotspot').forEach((btn) => {
    function activate() {
      const d = hotspotsData[parseInt(btn.dataset.hs, 10)];
      if (!d) return;
      document.querySelectorAll('.hotspot').forEach((b) => b.classList.toggle('active', b === btn));
      hsTitle.textContent = d.title;
      hsDesc.textContent = d.desc;
      hsTag.textContent = d.tag;
    }
    btn.addEventListener('click', activate);
    btn.addEventListener('mouseenter', activate);
  });

  /* 6. Hardware Gallery Fullscreen Lightbox */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCaption');
  const lbClose = document.getElementById('lightboxClose');

  function closeLb() { if (lightbox) lightbox.classList.remove('open'); }

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      if (!lightbox) return;
      lbImg.src = item.dataset.full;
      lbImg.alt = item.dataset.caption;
      lbCap.textContent = item.dataset.caption;
      lightbox.classList.add('open');
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLb(); });
  }
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLb(); });

  /* 7. Live KiCad Gerber PCB Viewer + Animated 5V Power Flow */
  const pcbCanvas = document.getElementById('pcbCanvas');
  if (pcbCanvas) {
    const pctx = pcbCanvas.getContext('2d');
    const chkFCu = document.getElementById('chkFCu');
    const chkBCu = document.getElementById('chkBCu');
    const chkSilk = document.getElementById('chkSilk');
    const chkDrill = document.getElementById('chkDrill');
    const chkPower = document.getElementById('chkPower');

    const BOUNDS = { minX: 20.0, maxX: 62.5, minY: -52.5, maxY: -20.0 };
    const layers = { fCu: null, bCu: null, silk: null, pth: null, npth: null };
    let flowPhase = 0;

    function parseGerber(text) {
      const apertures = {}, ops = [];
      let curAp = null, curX = 0, curY = 0, inRegion = false, regionPts = [];
      const lines = text.split(/\r?\n/);

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line || line.startsWith('G04')) continue;

        const apMatch = line.match(/^%ADD(\d+)([A-Za-z]+),([^*]+)\*%$/);
        if (apMatch) {
          const code = 'D' + apMatch[1], type = apMatch[2];
          const params = apMatch[3].split('X').map(Number);
          if (type === 'C') apertures[code] = { type: 'C', d: params[0] };
          else if (type === 'R' || type === 'O') apertures[code] = { type: type, w: params[0], h: params[1] || params[0] };
          else if (type === 'RoundRect') {
            const r = params[0] || 0.1;
            const xs = [params[1], params[3], params[5], params[7]];
            const ys = [params[2], params[4], params[6], params[8]];
            apertures[code] = {
              type: 'R',
              w: (Math.max.apply(null, xs) - Math.min.apply(null, xs)) + 2 * r,
              h: (Math.max.apply(null, ys) - Math.min.apply(null, ys)) + 2 * r,
              r: r
            };
          } else apertures[code] = { type: 'C', d: params[0] || 0.25 };
          continue;
        }
        if (line.startsWith('%')) continue;
        if (line === 'G36*') { inRegion = true; regionPts = []; continue; }
        if (line === 'G37*') {
          if (regionPts.length > 2) ops.push({ kind: 'poly', pts: regionPts });
          inRegion = false; regionPts = [];
          continue;
        }
        const selMatch = line.match(/^(D\d+)\*$/);
        if (selMatch && parseInt(selMatch[1].slice(1), 10) >= 10) {
          curAp = apertures[selMatch[1]] || { type: 'C', d: 0.25 };
          continue;
        }
        const cmdMatch = line.match(/^(?:X(-?\d+))?(?:Y(-?\d+))?(?:I(-?\d+))?(?:J(-?\d+))?D0([123])\*$/);
        if (cmdMatch) {
          const nx = cmdMatch[1] !== undefined ? parseInt(cmdMatch[1], 10) / 1e6 : curX;
          const ny = cmdMatch[2] !== undefined ? parseInt(cmdMatch[2], 10) / 1e6 : curY;
          const d = cmdMatch[5];
          if (inRegion) {
            if (d === '2') {
              if (regionPts.length > 2) ops.push({ kind: 'poly', pts: regionPts });
              regionPts = [{ x: nx, y: ny }];
            } else if (d === '1') regionPts.push({ x: nx, y: ny });
          } else {
            if (d === '1' && curAp) ops.push({ kind: 'line', x1: curX, y1: curY, x2: nx, y2: ny, w: curAp.d || curAp.w || 0.2 });
            else if (d === '3' && curAp) ops.push({ kind: 'flash', x: nx, y: ny, ap: curAp });
          }
          curX = nx; curY = ny;
        }
      }
      return ops;
    }

    function parseDrill(text) {
      const tools = {}, holes = [];
      let curDia = 1.0;
      const lines = text.split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        const tDef = line.match(/^(T\d+)C([\d.]+)/);
        if (tDef) { tools[tDef[1]] = parseFloat(tDef[2]); continue; }
        const tSel = line.match(/^(T\d+)$/);
        if (tSel && tools[tSel[1]]) { curDia = tools[tSel[1]]; continue; }
        const slot = line.match(/^X(-?[\d.]+)Y(-?[\d.]+)G85X(-?[\d.]+)Y(-?[\d.]+)/);
        if (slot) {
          holes.push({ kind: 'slot', x1: +slot[1], y1: +slot[2], x2: +slot[3], y2: +slot[4], d: curDia });
          continue;
        }
        const pt = line.match(/^X(-?[\d.]+)Y(-?[\d.]+)$/);
        if (pt) holes.push({ kind: 'hole', x: +pt[1], y: +pt[2], d: curDia });
      }
      return holes;
    }

    function drawPcb() {
      const W = pcbCanvas.width, H = pcbCanvas.height;
      pctx.clearRect(0, 0, W, H);

      const bw = BOUNDS.maxX - BOUNDS.minX, bh = BOUNDS.maxY - BOUNDS.minY;
      const pad = 42;
      const scale = Math.min((W - pad * 2) / bw, (H - pad * 2) / bh);
      const ox = (W - bw * scale) / 2, oy = (H - bh * scale) / 2;
      const tx = (x) => ox + (x - BOUNDS.minX) * scale;
      const ty = (y) => oy + (BOUNDS.maxY - y) * scale;

      pctx.save();
      pctx.shadowColor = 'rgba(0,0,0,0.65)';
      pctx.shadowBlur = 28;
      pctx.shadowOffsetY = 10;
      pctx.fillStyle = '#0d3b29';
      pctx.beginPath();
      pctx.roundRect(ox, oy, bw * scale, bh * scale, 7);
      pctx.fill();
      pctx.restore();

      pctx.strokeStyle = 'rgba(217,174,76,0.55)';
      pctx.lineWidth = 2;
      pctx.beginPath();
      pctx.roundRect(ox, oy, bw * scale, bh * scale, 7);
      pctx.stroke();

      function renderLayer(ops, color, alpha) {
        if (!ops) return;
        pctx.save();
        pctx.globalAlpha = alpha;
        pctx.fillStyle = color; pctx.strokeStyle = color;
        pctx.lineCap = 'round'; pctx.lineJoin = 'round';
        for (let i = 0; i < ops.length; i++) {
          const op = ops[i];
          if (op.kind === 'poly') {
            pctx.beginPath();
            pctx.moveTo(tx(op.pts[0].x), ty(op.pts[0].y));
            for (let j = 1; j < op.pts.length; j++) pctx.lineTo(tx(op.pts[j].x), ty(op.pts[j].y));
            pctx.closePath(); pctx.fill();
          } else if (op.kind === 'line') {
            pctx.lineWidth = Math.max(1.2, op.w * scale);
            pctx.beginPath();
            pctx.moveTo(tx(op.x1), ty(op.y1)); pctx.lineTo(tx(op.x2), ty(op.y2));
            pctx.stroke();
          } else if (op.kind === 'flash') {
            const x = tx(op.x), y = ty(op.y);
            if (op.ap.type === 'C') {
              pctx.beginPath(); pctx.arc(x, y, (op.ap.d * scale) / 2, 0, Math.PI * 2); pctx.fill();
            } else {
              const rw = op.ap.w * scale, rh = op.ap.h * scale;
              const rr = op.ap.type === 'O' ? Math.min(rw, rh) / 2 : (op.ap.r || 0.15) * scale;
              pctx.beginPath(); pctx.roundRect(x - rw / 2, y - rh / 2, rw, rh, rr); pctx.fill();
            }
          }
        }
        pctx.restore();
      }

      if (chkBCu.checked) renderLayer(layers.bCu, '#2563eb', 0.45);
      if (chkFCu.checked) renderLayer(layers.fCu, '#e0b34c', 0.88);
      if (chkSilk.checked) renderLayer(layers.silk, '#f8fafc', 0.92);

      if (chkDrill.checked) {
        const allHoles = (layers.pth || []).concat(layers.npth || []);
        pctx.save();
        pctx.fillStyle = '#070b12'; pctx.strokeStyle = '#070b12'; pctx.lineCap = 'round';
        for (let i = 0; i < allHoles.length; i++) {
          const h = allHoles[i];
          if (h.kind === 'hole') {
            pctx.beginPath(); pctx.arc(tx(h.x), ty(h.y), (h.d * scale) / 2, 0, Math.PI * 2); pctx.fill();
          } else {
            pctx.lineWidth = h.d * scale;
            pctx.beginPath(); pctx.moveTo(tx(h.x1), ty(h.y1)); pctx.lineTo(tx(h.x2), ty(h.y2)); pctx.stroke();
          }
        }
        pctx.restore();
      }

      // Animated 5V power distribution glow pulses (USB-C -> Servo Headers + QT Py)
      if (chkPower && chkPower.checked) {
        const routes = [
          [{ x: 34.0, y: -24.5 }, { x: 34.0, y: -36.0 }, { x: 35.0, y: -47.96 }],
          [{ x: 34.0, y: -24.5 }, { x: 34.0, y: -36.0 }, { x: 39.0, y: -47.96 }],
          [{ x: 34.0, y: -24.5 }, { x: 45.0, y: -24.5 }, { x: 45.0, y: -38.54 }]
        ];
        pctx.save();
        for (let r = 0; r < routes.length; r++) {
          const pts = routes[r];
          pctx.strokeStyle = 'rgba(247, 215, 130, 0.38)';
          pctx.lineWidth = 3;
          pctx.beginPath();
          pctx.moveTo(tx(pts[0].x), ty(pts[0].y));
          for (let k = 1; k < pts.length; k++) pctx.lineTo(tx(pts[k].x), ty(pts[k].y));
          pctx.stroke();

          // Moving glowing current dot along route
          const t = (flowPhase + r * 0.31) % 1;
          const seg = t < 0.5 ? 0 : 1;
          const st = (t < 0.5 ? t * 2 : (t - 0.5) * 2);
          const px = pts[seg].x + (pts[seg + 1].x - pts[seg].x) * st;
          const py = pts[seg].y + (pts[seg + 1].y - pts[seg].y) * st;
          pctx.fillStyle = '#fff5c0';
          pctx.shadowColor = '#f7d782';
          pctx.shadowBlur = 12;
          pctx.beginPath();
          pctx.arc(tx(px), ty(py), 4.2, 0, Math.PI * 2);
          pctx.fill();
        }
        pctx.restore();
      }

      pctx.fillStyle = 'rgba(247, 215, 130, 0.8)';
      pctx.font = '600 11px JetBrains Mono, monospace';
      pctx.textAlign = 'center';
      pctx.fillText('42.55 mm', W / 2, oy - 12);
      pctx.save();
      pctx.translate(ox - 16, H / 2);
      pctx.rotate(-Math.PI / 2);
      pctx.fillText('32.55 mm', 0, 0);
      pctx.restore();
    }

    Promise.all([
      fetch('assets/gerbers/Servo-Carrier-F_Cu.gbr').then((r) => r.text()),
      fetch('assets/gerbers/Servo-Carrier-B_Cu.gbr').then((r) => r.text()),
      fetch('assets/gerbers/Servo-Carrier-F_Silkscreen.gbr').then((r) => r.text()),
      fetch('assets/gerbers/Servo-Carrier-PTH.drl').then((r) => r.text()),
      fetch('assets/gerbers/Servo-Carrier-NPTH.drl').then((r) => r.text())
    ]).then(([fCu, bCu, silk, pth, npth]) => {
      layers.fCu = parseGerber(fCu);
      layers.bCu = parseGerber(bCu);
      layers.silk = parseGerber(silk);
      layers.pth = parseDrill(pth);
      layers.npth = parseDrill(npth);
      (function animPcb() {
        flowPhase = (flowPhase + 0.008) % 1;
        drawPcb();
        requestAnimationFrame(animPcb);
      })();
    }).catch(() => drawPcb());
  }

  /* 8. Code Tabs & Copy Button */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panels = {
    arduino: document.getElementById('panel-arduino'),
    keil: document.getElementById('panel-keil')
  };
  let activeTab = 'arduino';

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      activeTab = btn.dataset.tab;
      tabBtns.forEach((b) => b.classList.toggle('active', b === btn));
      Object.keys(panels).forEach((k) => panels[k].classList.toggle('active', k === activeTab));
    });
  });

  const copyBtn = document.getElementById('copyCodeBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      const codeEl = document.getElementById('code-' + activeTab);
      if (!codeEl) return;
      navigator.clipboard.writeText(codeEl.textContent).then(() => {
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { copyBtn.textContent = 'Copy Code'; }, 1600);
      });
    });
  }

  /* 9. Interactive 4-Wire Resistive Touchscreen Multiplexing Simulator */
  const tsCanvas = document.getElementById('touchSimCanvas');
  if (tsCanvas) {
    const tctx = tsCanvas.getContext('2d');
    const phaseLabel = document.getElementById('tsPhaseLabel');
    const codeLine = document.getElementById('tsCodeLine');
    const outX = document.getElementById('tsX');
    const outY = document.getElementById('tsY');
    const outZ = document.getElementById('tsZ');
    const outC = document.getElementById('tsContact');
    const btnLift = document.getElementById('btnLiftBall');

    let mode = 'auto';
    let autoIdx = 0;
    let bx = 152, by = 114;
    let touching = true;
    let dragging = false;

    document.querySelectorAll('[data-tphase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.tphase;
        document.querySelectorAll('[data-tphase]').forEach((b) => b.classList.toggle('active-mode', b === btn));
      });
    });

    if (btnLift) {
      btnLift.addEventListener('click', () => {
        touching = !touching;
        btnLift.textContent = touching ? 'Lift Ball' : 'Place Ball';
        btnLift.classList.toggle('active-mode', !touching);
      });
    }

    function getRect() {
      return { x: 86, y: 46, w: tsCanvas.width - 172, h: tsCanvas.height - 92 };
    }

    function moveBall(ev) {
      const r = tsCanvas.getBoundingClientRect();
      const px = (ev.clientX - r.left) * (tsCanvas.width / r.width);
      const py = (ev.clientY - r.top) * (tsCanvas.height / r.height);
      const p = getRect();
      bx = Math.max(8, Math.min(247, Math.round(((px - p.x) / p.w) * 255)));
      by = Math.max(8, Math.min(247, Math.round(((py - p.y) / p.h) * 255)));
      if (!touching) {
        touching = true;
        if (btnLift) { btnLift.textContent = 'Lift Ball'; btnLift.classList.remove('active-mode'); }
      }
    }

    tsCanvas.addEventListener('pointerdown', (e) => { dragging = true; tsCanvas.setPointerCapture(e.pointerId); moveBall(e); });
    tsCanvas.addEventListener('pointermove', (e) => { if (dragging) moveBall(e); });
    tsCanvas.addEventListener('pointerup', () => { dragging = false; });

    setInterval(() => { autoIdx = (autoIdx + 1) % 3; }, 1650);

    function drawPinBadge(x, y, name, state, color) {
      tctx.fillStyle = 'rgba(13, 20, 33, 0.94)';
      tctx.strokeStyle = color;
      tctx.lineWidth = 1.6;
      tctx.beginPath();
      tctx.roundRect(x - 38, y - 18, 76, 36, 8);
      tctx.fill();
      tctx.stroke();

      tctx.textAlign = 'center';
      tctx.fillStyle = '#eef2f7';
      tctx.font = '700 11px JetBrains Mono, monospace';
      tctx.fillText(name, x, y - 2);
      tctx.fillStyle = color;
      tctx.font = '600 9.5px JetBrains Mono, monospace';
      tctx.fillText(state, x, y + 11);
    }

    function drawTouchSim() {
      const W = tsCanvas.width, H = tsCanvas.height;
      const p = getRect();
      const activePhase = mode === 'auto' ? ['x', 'y', 'z'][autoIdx] : mode;

      tctx.clearRect(0, 0, W, H);

      // Voltage gradient heatmap across active resistive layer
      let grad;
      if (activePhase === 'x') {
        grad = tctx.createLinearGradient(p.x, p.y, p.x + p.w, p.y);
        grad.addColorStop(0, 'rgba(37, 99, 235, 0.42)');
        grad.addColorStop(0.5, 'rgba(217, 174, 76, 0.22)');
        grad.addColorStop(1, 'rgba(239, 68, 68, 0.48)');
      } else if (activePhase === 'y') {
        grad = tctx.createLinearGradient(p.x, p.y, p.x, p.y + p.h);
        grad.addColorStop(0, 'rgba(37, 99, 235, 0.42)');
        grad.addColorStop(0.5, 'rgba(217, 174, 76, 0.22)');
        grad.addColorStop(1, 'rgba(239, 68, 68, 0.48)');
      } else {
        grad = tctx.createLinearGradient(p.x, p.y, p.x + p.w, p.y + p.h);
        grad.addColorStop(0, 'rgba(239, 68, 68, 0.42)');
        grad.addColorStop(1, 'rgba(37, 99, 235, 0.42)');
      }

      tctx.fillStyle = grad;
      tctx.strokeStyle = 'rgba(247, 215, 130, 0.5)';
      tctx.lineWidth = 2;
      tctx.beginPath();
      tctx.roundRect(p.x, p.y, p.w, p.h, 10);
      tctx.fill();
      tctx.stroke();

      // Subtle equipotential lines
      tctx.strokeStyle = 'rgba(255,255,255,0.09)';
      tctx.lineWidth = 1;
      for (let i = 1; i < 8; i++) {
        tctx.beginPath();
        if (activePhase === 'x') {
          const lx = p.x + (p.w * i) / 8;
          tctx.moveTo(lx, p.y); tctx.lineTo(lx, p.y + p.h);
        } else {
          const ly = p.y + (p.h * i) / 8;
          tctx.moveTo(p.x, ly); tctx.lineTo(p.x + p.w, ly);
        }
        tctx.stroke();
      }

      // Pin state badges around the 4 sides
      if (activePhase === 'x') {
        drawPinBadge(42, H / 2, 'X− (A2)', 'LOW 0V', '#60a5fa');
        drawPinBadge(W - 42, H / 2, 'X+ (A3)', 'HIGH 3.3V', '#f87171');
        drawPinBadge(W / 2, 22, 'Y− (A0)', 'HI-Z INPUT', '#68778f');
        drawPinBadge(W / 2, H - 22, 'Y+ (A1)', 'ADC SENSE', '#34d399');
        phaseLabel.textContent = 'Phase 1 — Measure X Position';
        codeLine.textContent = 'driveScreen(X_PLUS, X_MINUS); x = readADC(Y_PLUS);';
      } else if (activePhase === 'y') {
        drawPinBadge(42, H / 2, 'X− (A2)', 'HI-Z INPUT', '#68778f');
        drawPinBadge(W - 42, H / 2, 'X+ (A3)', 'ADC SENSE', '#34d399');
        drawPinBadge(W / 2, 22, 'Y− (A0)', 'LOW 0V', '#60a5fa');
        drawPinBadge(W / 2, H - 22, 'Y+ (A1)', 'HIGH 3.3V', '#f87171');
        phaseLabel.textContent = 'Phase 2 — Measure Y Position';
        codeLine.textContent = 'driveScreen(Y_PLUS, Y_MINUS); y = readADC(X_PLUS);';
      } else {
        drawPinBadge(42, H / 2, 'X− (A2)', 'HIGH 3.3V', '#f87171');
        drawPinBadge(W - 42, H / 2, 'X+ (A3)', 'ADC Z2', '#34d399');
        drawPinBadge(W / 2, 22, 'Y− (A0)', 'ADC Z1', '#34d399');
        drawPinBadge(W / 2, H - 22, 'Y+ (A1)', 'LOW 0V', '#60a5fa');
        phaseLabel.textContent = 'Phase 3 — Detect Contact (Z1, Z2)';
        codeLine.textContent = 'driveScreen(X_MINUS, Y_PLUS); z1=Y_MINUS; z2=X_PLUS;';
      }

      // Compute realistic ADC readings
      const z1 = touching ? Math.round(70 + (1 - by / 255) * 45) : 0;
      const z2 = touching ? Math.round(z1 + 42) : 255;
      const contact = Math.max(0, Math.min(255, 255 - (z2 - z1)));

      outX.textContent = touching ? bx + ' (' + ((bx / 255) * 3.3).toFixed(2) + 'V)' : '0 (Float)';
      outY.textContent = touching ? by + ' (' + ((by / 255) * 3.3).toFixed(2) + 'V)' : '0 (Float)';
      outZ.textContent = z1 + ' / ' + z2;
      outC.textContent = touching ? contact + ' (Valid)' : '0 (No Ball)';
      outC.style.color = touching ? '#34d399' : '#f87171';

      // Draw touch point & Golden Ball
      if (touching) {
        const sx = p.x + (bx / 255) * p.w;
        const sy = p.y + (by / 255) * p.h;

        tctx.strokeStyle = 'rgba(247, 215, 130, 0.5)';
        tctx.setLineDash([4, 4]);
        tctx.beginPath();
        tctx.moveTo(sx, p.y); tctx.lineTo(sx, p.y + p.h);
        tctx.moveTo(p.x, sy); tctx.lineTo(p.x + p.w, sy);
        tctx.stroke();
        tctx.setLineDash([]);

        const bg = tctx.createRadialGradient(sx - 4, sy - 5, 2, sx, sy, 14);
        bg.addColorStop(0, '#fff9db');
        bg.addColorStop(0.4, '#f4ca64');
        bg.addColorStop(1, '#7a520b');
        tctx.fillStyle = bg;
        tctx.beginPath();
        tctx.arc(sx, sy, 14, 0, Math.PI * 2);
        tctx.fill();
      } else {
        tctx.fillStyle = 'rgba(248, 113, 113, 0.85)';
        tctx.font = '600 13px Space Grotesk, sans-serif';
        tctx.textAlign = 'center';
        tctx.fillText('No Ball Contact — Open Circuit (z2 − z1 ≈ 255)', W / 2, H / 2);
      }

      requestAnimationFrame(drawTouchSim);
    }
    drawTouchSim();
  }
})();
