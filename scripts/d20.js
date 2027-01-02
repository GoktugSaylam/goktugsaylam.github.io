(function () {
  const PHI = (1 + Math.sqrt(5)) / 2;
  const RAW_VERTS = [
    [-1,  PHI, 0], [ 1,  PHI, 0], [-1, -PHI, 0], [ 1, -PHI, 0],
    [ 0, -1,  PHI], [ 0,  1,  PHI], [ 0, -1, -PHI], [ 0,  1, -PHI],
    [ PHI, 0, -1], [ PHI, 0,  1], [-PHI, 0, -1], [-PHI, 0,  1]
  ].map(([x, y, z]) => {
    const l = Math.hypot(x, y, z);
    return [x / l, y / l, z / l];
  });

  const RAW_FACES = [
    [0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],
    [1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
    [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],
    [4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]
  ];

  // Balanced d20 numbering (1..20)
  const FACE_NUMS = [20, 2, 12, 8, 14, 18, 4, 16, 6, 10, 1, 19, 9, 13, 7, 11, 15, 5, 17, 3];

  const vSub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const vDot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const vCross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0]
  ];
  const vNorm = (a) => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  };
  const clamp = (x, lo, hi) => (x < lo ? lo : x > hi ? hi : x);
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const lerp2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

  const FACES = RAW_FACES.map((raw, idx) => {
    let [i0, i1, i2] = raw;
    let A = RAW_VERTS[i0], B = RAW_VERTS[i1], C = RAW_VERTS[i2];
    const center = [
      (A[0] + B[0] + C[0]) / 3,
      (A[1] + B[1] + C[1]) / 3,
      (A[2] + B[2] + C[2]) / 3
    ];
    let normal = vNorm(vCross(vSub(B, A), vSub(C, A)));
    if (vDot(normal, center) < 0) {
      [i1, i2] = [i2, i1];
      [B, C] = [C, B];
      normal = [-normal[0], -normal[1], -normal[2]];
    }
    const u = vNorm(vSub(B, A));
    const v = vNorm(vCross(normal, u));
    const right = [-u[0], -u[1], -u[2]];
    const down = [-v[0], -v[1], -v[2]];
    const num = FACE_NUMS[idx];
    const label = (num === 6 || num === 9) ? `${num}.` : String(num);
    return { verts: [i0, i1, i2], center, normal, right, down, num, label };
  });

  function qNorm(q) {
    const l = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
    return [q[0] / l, q[1] / l, q[2] / l, q[3] / l];
  }
  function qMul(a, b) {
    return [
      a[0]*b[0] - a[1]*b[1] - a[2]*b[2] - a[3]*b[3],
      a[0]*b[1] + a[1]*b[0] + a[2]*b[3] - a[3]*b[2],
      a[0]*b[2] - a[1]*b[3] + a[2]*b[0] + a[3]*b[1],
      a[0]*b[3] + a[1]*b[2] - a[2]*b[1] + a[3]*b[0]
    ];
  }
  function qFromAxisAngle(axis, rad) {
    const half = rad * 0.5;
    const s = Math.sin(half);
    return [Math.cos(half), axis[0] * s, axis[1] * s, axis[2] * s];
  }
  function qSlerp(a, b, t) {
    let dot = a[0]*b[0] + a[1]*b[1] + a[2]*b[2] + a[3]*b[3];
    let b2 = b;
    if (dot < 0) { dot = -dot; b2 = [-b[0], -b[1], -b[2], -b[3]]; }
    if (dot > 0.9995) {
      return qNorm([
        a[0] + t * (b2[0] - a[0]),
        a[1] + t * (b2[1] - a[1]),
        a[2] + t * (b2[2] - a[2]),
        a[3] + t * (b2[3] - a[3])
      ]);
    }
    const theta0 = Math.acos(dot);
    const theta = theta0 * t;
    const sinTheta = Math.sin(theta);
    const sinTheta0 = Math.sin(theta0);
    const s0 = Math.cos(theta) - dot * sinTheta / sinTheta0;
    const s1 = sinTheta / sinTheta0;
    return [
      s0 * a[0] + s1 * b2[0],
      s0 * a[1] + s1 * b2[1],
      s0 * a[2] + s1 * b2[2],
      s0 * a[3] + s1 * b2[3]
    ];
  }
  function qRotate(q, v) {
    const [w, x, y, z] = q;
    const [vx, vy, vz] = v;
    const tx = 2 * (y * vz - z * vy);
    const ty = 2 * (z * vx - x * vz);
    const tz = 2 * (x * vy - y * vx);
    return [
      vx + w * tx + (y * tz - z * ty),
      vy + w * ty + (z * tx - x * tz),
      vz + w * tz + (x * ty - y * tx)
    ];
  }
  function qFromMatRows(r0, r1, r2) {
    const m00 = r0[0], m01 = r0[1], m02 = r0[2];
    const m10 = r1[0], m11 = r1[1], m12 = r1[2];
    const m20 = r2[0], m21 = r2[1], m22 = r2[2];
    const tr = m00 + m11 + m22;
    let w, x, y, z;
    if (tr > 0) {
      const s = Math.sqrt(tr + 1.0) * 2;
      w = 0.25 * s; x = (m21 - m12) / s; y = (m02 - m20) / s; z = (m10 - m01) / s;
    } else if (m00 > m11 && m00 > m22) {
      const s = Math.sqrt(1.0 + m00 - m11 - m22) * 2;
      w = (m21 - m12) / s; x = 0.25 * s; y = (m01 + m10) / s; z = (m02 + m20) / s;
    } else if (m11 > m22) {
      const s = Math.sqrt(1.0 + m11 - m00 - m22) * 2;
      w = (m02 - m20) / s; x = (m01 + m10) / s; y = 0.25 * s; z = (m12 + m21) / s;
    } else {
      const s = Math.sqrt(1.0 + m22 - m00 - m11) * 2;
      w = (m10 - m01) / s; x = (m02 + m20) / s; y = (m12 + m21) / s; z = 0.25 * s;
    }
    return qNorm([w, x, y, z]);
  }

  const FACE_TARGET_Q = FACES.map(f => qFromMatRows(f.right, f.down, f.normal));

  // Optional Cloudflare Worker endpoint (e.g. "https://d20.goktugsaylam.com")
  const D20_API = "https://d20-stats.saylamgoktug.workers.dev";

  let modalEl = null;
  let canvasEl = null;
  let ctx = null;
  let statusEl = null;
  let rollBtnEl = null;
  let closeBtnEl = null;
  let rafId = null;
  let isOpen = false;
  let lastTriggerEl = null;
  let activeEffect = null; // null | "nat20" | "nat1"

  let qCur = qMul(qFromAxisAngle([0, 1, 0], 0.45), qFromAxisAngle([1, 0, 0], 0.35));
  let rollAnim = null;
  let holdUntil = 0;
  let lockUntil = 0;
  let lastTiltSign = 1;
  let lastRolledNum = null;
  let lastNat20Rank = null;
  let rollSeq = 0;

  const CSS_SIZE = 152;

  function projectPoint(v, cx, cy, R) {
    const s = 3.5 / (3.5 - v[2]);
    return [cx + v[0] * R * s, cy + v[1] * R * s, v[2]];
  }

  function traceRoundedTriangle(ctx2d, p0, p1, p2, inset, cornerFrac) {
    const c = [(p0[0] + p1[0] + p2[0]) / 3, (p0[1] + p1[1] + p2[1]) / 3];
    const pts = [lerp2(p0, c, inset), lerp2(p1, c, inset), lerp2(p2, c, inset)];

    const a0 = lerp2(pts[0], pts[2], cornerFrac);
    const b0 = lerp2(pts[0], pts[1], cornerFrac);
    const a1 = lerp2(pts[1], pts[0], cornerFrac);
    const b1 = lerp2(pts[1], pts[2], cornerFrac);
    const a2 = lerp2(pts[2], pts[1], cornerFrac);
    const b2 = lerp2(pts[2], pts[0], cornerFrac);

    ctx2d.beginPath();
    ctx2d.moveTo(b0[0], b0[1]);
    ctx2d.lineTo(a1[0], a1[1]);
    ctx2d.quadraticCurveTo(pts[1][0], pts[1][1], b1[0], b1[1]);
    ctx2d.lineTo(a2[0], a2[1]);
    ctx2d.quadraticCurveTo(pts[2][0], pts[2][1], b2[0], b2[1]);
    ctx2d.lineTo(a0[0], a0[1]);
    ctx2d.quadraticCurveTo(pts[0][0], pts[0][1], b0[0], b0[1]);
    ctx2d.closePath();
  }

  function renderGraphite(ctx2d, size, q) {
    ctx2d.clearRect(0, 0, size, size);
    const cx = size / 2, cy = size / 2, R = size * 0.355;
    const rVerts = RAW_VERTS.map(v => qRotate(q, v));
    const pVerts = rVerts.map(v => projectPoint(v, cx, cy, R));

    const visible = FACES.map((f, idx) => {
      const n = qRotate(q, f.normal);
      const o = qRotate(q, f.center);
      const r = qRotate(q, f.right);
      const d = qRotate(q, f.down);
      const light = clamp(n[0] * -0.45 + n[1] * -0.55 + n[2] * 0.7, 0, 1);
      return { f, idx, n, o, r, d, light };
    })
      .filter(rf => rf.n[2] > -0.02)
      .sort((a, b) => a.o[2] - b.o[2]);

    ctx2d.lineJoin = "round";
    ctx2d.lineCap = "round";

    for (const rf of visible) {
      const [i0, i1, i2] = rf.f.verts;
      const p0 = pVerts[i0], p1 = pVerts[i1], p2 = pVerts[i2];

      // Opaque surface-matched occlusion triangle (#16181c)
      ctx2d.fillStyle = "#16181c";
      ctx2d.beginPath();
      ctx2d.moveTo(p0[0], p0[1]);
      ctx2d.lineTo(p1[0], p1[1]);
      ctx2d.lineTo(p2[0], p2[1]);
      ctx2d.closePath();
      ctx2d.fill();

      // Graphite rounded inset facet (shifts to matte gold on Natural 20)
      const isGold = activeEffect === "nat20";
      const fillRgb = isGold ? "226, 190, 120" : "235, 232, 225";
      const edgeRgb = isGold ? "226, 190, 120" : "224, 222, 216";
      const numRgb = isGold ? "242, 214, 155" : "235, 232, 225";

      traceRoundedTriangle(ctx2d, p0, p1, p2, 0.036, 0.13);
      const lift = isGold ? (0.025 + rf.light * 0.065) : (0.016 + rf.light * 0.045);
      ctx2d.fillStyle = `rgba(${fillRgb}, ${lift.toFixed(3)})`;
      ctx2d.fill();

      const edgeA = (isGold ? 0.16 : 0.09) + smoothstep(0.0, 0.85, rf.n[2]) * (isGold ? 0.28 : 0.18);
      ctx2d.strokeStyle = `rgba(${edgeRgb}, ${edgeA.toFixed(3)})`;
      ctx2d.lineWidth = 0.85;
      ctx2d.stroke();

      const numA = smoothstep(0.26, 0.92, rf.n[2]) * (isGold ? 0.86 : 0.74);
      if (numA > 0.02) {
        const scale = 0.0215;
        const oShift = [
          rf.o[0] + rf.d[0] * 0.036,
          rf.o[1] + rf.d[1] * 0.036,
          rf.o[2] + rf.d[2] * 0.036
        ];
        const pO = projectPoint(oShift, cx, cy, R);
        const pU = projectPoint([oShift[0] + rf.r[0] * scale, oShift[1] + rf.r[1] * scale, oShift[2] + rf.r[2] * scale], cx, cy, R);
        const pV = projectPoint([oShift[0] + rf.d[0] * scale, oShift[1] + rf.d[1] * scale, oShift[2] + rf.d[2] * scale], cx, cy, R);

        ctx2d.save();
        ctx2d.transform(pU[0] - pO[0], pU[1] - pO[1], pV[0] - pO[0], pV[1] - pO[1], pO[0], pO[1]);
        ctx2d.fillStyle = `rgba(${numRgb}, ${numA.toFixed(3)})`;
        ctx2d.font = '400 12.2px "Fraunces", Georgia, serif';
        ctx2d.textAlign = "center";
        ctx2d.textBaseline = "middle";
        ctx2d.fillText(rf.f.label, 0, 0);
        ctx2d.restore();
      }
    }
  }

  function getLang() {
    return document.documentElement.lang === "tr" ? "tr" : "en";
  }

  function syncFooterLuckyLabel() {
    const btn = document.getElementById("footer-lucky-btn");
    if (btn) {
      btn.classList.toggle("is-nat20", activeEffect === "nat20");
      btn.classList.toggle("is-nat1", activeEffect === "nat1");
      if (activeEffect === "nat20") btn.textContent = "Nat 20";
      else if (activeEffect === "nat1") btn.textContent = "Nat 1";
      else btn.textContent = "d20";
    }
    const greeting = document.querySelector(".hero-greeting");
    if (greeting) {
      const isTr = getLang() === "tr";
      if (activeEffect === "nat1") {
        greeting.textContent = isTr ? "Eyvah," : "Oops,";
      } else {
        greeting.textContent = isTr ? "Merhaba," : "Hello,";
      }
    }
  }

  function applyRollEffect(num) {
    activeEffect = num === 20 ? "nat20" : num === 1 ? "nat1" : null;
    if (activeEffect === "nat1") {
      // Alternate or randomize side + subtle varied angle (0.95deg - 2.25deg)
      const sign = Math.random() < 0.72 ? -lastTiltSign : (Math.random() < 0.5 ? -1 : 1);
      lastTiltSign = sign;
      const deg = (sign * (0.95 + Math.random() * 1.3)).toFixed(2);
      document.body.style.setProperty("--nat1-tilt", `${deg}deg`);
    } else {
      document.body.style.removeProperty("--nat1-tilt");
    }
    document.body.classList.toggle("d20-nat20", activeEffect === "nat20");
    document.body.classList.toggle("d20-nat1", activeEffect === "nat1");
    if (modalEl) {
      const panel = modalEl.querySelector(".d20-panel");
      if (panel) {
        panel.classList.toggle("is-nat20", activeEffect === "nat20");
        panel.classList.remove("is-shake");
        if (activeEffect === "nat1") {
          void panel.offsetWidth;
          panel.classList.add("is-shake");
        }
      }
    }
    syncFooterLuckyLabel();
  }

  function formatOutcome(num, nat20Rank) {
    const isTr = getLang() === "tr";
    if (num === 20) {
      const base = isTr ? "Doğal 20 ✦" : "Natural 20 ✦";
      return typeof nat20Rank === "number" ? `${base} · #${nat20Rank}` : base;
    }
    if (num === 1) return isTr ? "Doğal 1" : "Natural 1";
    return `d20 · ${num}`;
  }

  function reportRoll(face, seq) {
    if (!D20_API) return;
    fetch(`${D20_API}/roll`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ face })
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || typeof data.count !== "number" || face !== 20 || seq !== rollSeq) return;
        lastNat20Rank = data.count;
        if (rollAnim && rollAnim.seq === seq) {
          rollAnim.nat20Rank = data.count;
        } else if (statusEl && lastRolledNum === 20) {
          statusEl.textContent = formatOutcome(20, data.count);
        }
      })
      .catch(() => {});
  }

  function ensureModal() {
    if (modalEl) return;
    modalEl = document.createElement("div");
    modalEl.id = "d20-modal";
    modalEl.className = "d20-tray";
    modalEl.setAttribute("role", "dialog");
    modalEl.setAttribute("aria-modal", "false");
    modalEl.setAttribute("aria-labelledby", "d20-modal-status");
    modalEl.setAttribute("aria-hidden", "true");
    modalEl.innerHTML = `
      <div class="d20-panel">
        <button type="button" id="d20-stage-btn" class="d20-stage-btn" aria-label="Roll d20">
          <canvas id="d20-canvas" class="d20-canvas" width="${CSS_SIZE}" height="${CSS_SIZE}"></canvas>
        </button>
        <div id="d20-modal-status" class="d20-status font-mono" aria-live="polite">d20</div>
        <button type="button" id="d20-close-btn" class="d20-close" aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
    `;
    document.body.appendChild(modalEl);

    canvasEl = document.getElementById("d20-canvas");
    statusEl = document.getElementById("d20-modal-status");
    rollBtnEl = document.getElementById("d20-stage-btn");
    closeBtnEl = document.getElementById("d20-close-btn");

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasEl.width = CSS_SIZE * dpr;
    canvasEl.height = CSS_SIZE * dpr;
    ctx = canvasEl.getContext("2d");

    // Draggable tray (stays where parked; >5px drag won't trigger accidental roll)
    const panel = modalEl.querySelector(".d20-panel");
    let dragState = null;
    let suppressClickUntil = 0;

    function clampTrayPosition(left, top) {
      const margin = 16;
      const header = document.getElementById("site-header");
      const headerBottom = header ? Math.ceil(header.getBoundingClientRect().bottom) : 52;
      const marginTop = Math.max(margin, headerBottom + 12);
      const rect = modalEl.getBoundingClientRect();
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = (window.visualViewport && window.visualViewport.height) || document.documentElement.clientHeight || window.innerHeight;
      const maxX = Math.max(margin, vw - rect.width - margin);
      const maxY = Math.max(marginTop, vh - rect.height - margin);
      return [clamp(left, margin, maxX), clamp(top, marginTop, maxY)];
    }

    panel.addEventListener("dragstart", (e) => e.preventDefault());
    panel.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      if (e.target.closest("#d20-close-btn")) return;
      if (e.pointerType === "mouse") e.preventDefault();
      const rect = modalEl.getBoundingClientRect();
      dragState = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        origLeft: rect.left,
        origTop: rect.top,
        moved: false
      };
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      const dx = e.clientX - dragState.startX;
      const dy = e.clientY - dragState.startY;
      if (!dragState.moved && Math.hypot(dx, dy) > 5) {
        dragState.moved = true;
        modalEl.classList.add("is-placed", "is-dragging");
        document.body.classList.add("tray-dragging");
        try { window.getSelection().removeAllRanges(); } catch {}
        try { panel.setPointerCapture(e.pointerId); } catch {}
      }
      if (dragState.moved) {
        const [x, y] = clampTrayPosition(dragState.origLeft + dx, dragState.origTop + dy);
        modalEl.style.left = `${x}px`;
        modalEl.style.top = `${y}px`;
      }
    });

    function endDrag(e) {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      if (dragState.moved) {
        suppressClickUntil = performance.now() + 180;
        modalEl.classList.remove("is-dragging");
        document.body.classList.remove("tray-dragging");
        try { panel.releasePointerCapture(e.pointerId); } catch {}
      }
      dragState = null;
    }

    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    window.addEventListener("resize", () => {
      if (!modalEl || !modalEl.classList.contains("is-placed")) return;
      const rect = modalEl.getBoundingClientRect();
      const [x, y] = clampTrayPosition(rect.left, rect.top);
      modalEl.style.left = `${x}px`;
      modalEl.style.top = `${y}px`;
    });

    closeBtnEl.addEventListener("click", closeD20Modal);
    rollBtnEl.addEventListener("click", () => {
      if (performance.now() < suppressClickUntil) return;
      triggerRoll();
    });
    window.addEventListener("keydown", (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") closeD20Modal();
      else if (e.key === " " || e.key === "Enter") {
        if (document.activeElement === closeBtnEl) return;
        if (!modalEl.contains(document.activeElement)) return;
        e.preventDefault();
        triggerRoll();
      }
    });
  }

  function fairRandomInt(n) {
    if (window.crypto && window.crypto.getRandomValues) {
      const limit = Math.floor(0x100000000 / n) * n;
      const buf = new Uint32Array(1);
      let r;
      do {
        window.crypto.getRandomValues(buf);
        r = buf[0];
      } while (r >= limit);
      return r % n;
    }
    return Math.floor(Math.random() * n);
  }

  function triggerRoll() {
    const now = performance.now();
    if (rollAnim || now < lockUntil) return;

    const idx = fairRandomInt(FACES.length);
    const num = FACES[idx].num;
    const seq = ++rollSeq;
    lastNat20Rank = null;
    reportRoll(num, seq);

    if (statusEl) {
      statusEl.textContent = "···";
      statusEl.classList.remove("crit", "fumble");
    }

    const ax = vNorm([Math.random() - 0.5, Math.random() - 0.5, (Math.random() - 0.5) * 0.4]);
    rollAnim = {
      startTime: now,
      duration: 940,
      qStart: qCur.slice(),
      qTarget: FACE_TARGET_Q[idx].slice(),
      axis: ax,
      turns: 2,
      num,
      seq,
      nat20Rank: null
    };

    if (!rafId && isOpen) {
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  const ambientAxis = vNorm([0.38, 0.88, 0.22]);

  function drawFrame(now) {
    if (!isOpen || !ctx) {
      rafId = null;
      return;
    }
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (rollAnim) {
      const rawT = reducedMotion ? 1 : Math.min(1, (now - rollAnim.startTime) / rollAnim.duration);
      const ease = 1 - Math.pow(1 - rawT, 3);
      const baseQ = qSlerp(rollAnim.qStart, rollAnim.qTarget, ease);
      const spinAngle = ease * rollAnim.turns * Math.PI * 2;
      const spinQ = qFromAxisAngle(rollAnim.axis, spinAngle);
      qCur = qNorm(qMul(spinQ, baseQ));
      if (rawT >= 1) {
        qCur = rollAnim.qTarget.slice();
        const rolled = rollAnim.num;
        const rank = rollAnim.nat20Rank;
        lastRolledNum = rolled;
        rollAnim = null;
        holdUntil = now + 2600;
        if (rolled === 20 || rolled === 1) {
          lockUntil = now + 2400;
          if (rollBtnEl) rollBtnEl.classList.add("is-locked");
        }
        if (statusEl) {
          statusEl.textContent = formatOutcome(rolled, rank);
          statusEl.classList.toggle("crit", rolled === 20);
          statusEl.classList.toggle("fumble", rolled === 1);
        }
        applyRollEffect(rolled);
      }
    } else {
      if (lockUntil && now >= lockUntil) {
        lockUntil = 0;
        if (rollBtnEl) rollBtnEl.classList.remove("is-locked");
      }
      if (!reducedMotion && now > holdUntil) {
        const stepQ = qFromAxisAngle(ambientAxis, 0.0045);
        qCur = qNorm(qMul(stepQ, qCur));
      }
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderGraphite(ctx, CSS_SIZE, qCur);

    if (!reducedMotion || rollAnim || lockUntil) {
      rafId = requestAnimationFrame(drawFrame);
    } else {
      rafId = null;
    }
  }

  function openD20Modal() {
    ensureModal();
    if (isOpen) {
      closeD20Modal();
      return;
    }
    if (typeof window.closeMusicTray === "function") {
      window.closeMusicTray(true);
    }
    lastTriggerEl = document.activeElement;
    isOpen = true;
    const isTr = getLang() === "tr";
    rollBtnEl.setAttribute("aria-label", isTr ? "Zar at" : "Roll d20");
    closeBtnEl.setAttribute("aria-label", isTr ? "Kapat" : "Close");

    if (statusEl) {
      if (lastRolledNum !== null) {
        statusEl.textContent = formatOutcome(lastRolledNum, lastRolledNum === 20 ? lastNat20Rank : null);
        statusEl.classList.toggle("crit", lastRolledNum === 20);
        statusEl.classList.toggle("fumble", lastRolledNum === 1);
      } else {
        statusEl.textContent = isTr ? "atmak için tıkla" : "click to roll";
        statusEl.classList.remove("crit", "fumble");
      }
    }

    modalEl.classList.add("open");
    modalEl.setAttribute("aria-hidden", "false");
    rollBtnEl.focus({ preventScroll: true });

    if (!rafId) {
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  function closeD20Modal(silent) {
    if (!isOpen || !modalEl) return;
    isOpen = false;
    rollAnim = null;
    lockUntil = 0;
    if (rollBtnEl) rollBtnEl.classList.remove("is-locked");
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    modalEl.classList.remove("open");
    modalEl.setAttribute("aria-hidden", "true");
    if (silent !== true && lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus({ preventScroll: true });
    }
    lastTriggerEl = null;
  }

  window.openD20Modal = openD20Modal;
  window.closeD20Modal = closeD20Modal;
  window.syncD20EffectUI = syncFooterLuckyLabel;
})();
