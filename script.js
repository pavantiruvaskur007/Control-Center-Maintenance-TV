'use strict';

/* ── CLOCK ──────────────────────────────────────────────── */
!function tick() {
  const n = new Date();
  const t = document.getElementById('clk');
  const d = document.getElementById('clk-d');
  if (t) t.textContent = [n.getHours(), n.getMinutes(), n.getSeconds()]
    .map(v => String(v).padStart(2, '0')).join(':');
  if (d) d.textContent = n.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  setTimeout(tick, 1000);
}();

/* ═══════════════════════════════════════════════════════════
   TOP LOSS DRIVERS DATA — 10 entries for auto-scroll
═══════════════════════════════════════════════════════════ */
const LOSSES = [
  { rank: 1, name: 'Compressor C-201 Failure',     line: 'Line 3 — Hydrotreating',      dt: 180, dtPct: 100, tp: 340, tpPct: 100, critical: true },
  { rank: 2, name: 'Heat Exchanger E-105 Leak',    line: 'Line 4 — Utilities',           dt: 120, dtPct: 67,  tp: 215, tpPct: 63,  critical: true },
  { rank: 3, name: 'Valve V-308 Sticking',         line: 'Line 6 — Alkylation',          dt: 85,  dtPct: 47,  tp: 152, tpPct: 45,  critical: false },
  { rank: 4, name: 'Pump P-401 Bearing Wear',      line: 'Line 2 — Catalytic Cracking',  dt: 72,  dtPct: 40,  tp: 128, tpPct: 38,  critical: false },
  { rank: 5, name: 'Motor M-22 Electrical Trip',   line: 'Line 9 — Coker Unit',          dt: 55,  dtPct: 31,  tp: 95,  tpPct: 28,  critical: false },
  { rank: 6, name: 'Conveyor Belt Misalignment',   line: 'Line 10 — Isomerization',      dt: 42,  dtPct: 23,  tp: 78,  tpPct: 23,  critical: false },
  { rank: 7, name: 'Agitator A-12 Gearbox Fault',  line: 'Line 1 — Crude Distillation',  dt: 38,  dtPct: 21,  tp: 65,  tpPct: 19,  critical: false },
  { rank: 8, name: 'Cooling Tower Fan Vibration',  line: 'Line 4 — Utilities',           dt: 30,  dtPct: 17,  tp: 52,  tpPct: 15,  critical: false },
  { rank: 9, name: 'Instrument Air Compressor',    line: 'Line 8 — Vacuum Distillation', dt: 24,  dtPct: 13,  tp: 40,  tpPct: 12,  critical: false },
  { rank: 10, name: 'Filter F-206 Clogging',       line: 'Line 5 — Reformer',            dt: 18,  dtPct: 10,  tp: 30,  tpPct: 9,   critical: false },
];

/* ═══════════════════════════════════════════════════════════
   DELAYED WO TECHNICIANS — sorted by delay count desc
═══════════════════════════════════════════════════════════ */
// Total delayed WOs = 15 (must match WO widget delayed count)
const TECHS = [
  { name: 'R. Thompson',   id: 'T-1042', delays: 3 },
  { name: 'J. Martinez',   id: 'T-1015', delays: 3 },
  { name: 'K. Patel',      id: 'T-1028', delays: 2 },
  { name: 'D. Williams',   id: 'T-1007', delays: 2 },
  { name: 'A. Chen',       id: 'T-1033', delays: 2 },
  { name: 'M. Rodriguez',  id: 'T-1051', delays: 1 },
  { name: 'S. Kumar',      id: 'T-1019', delays: 1 },
  { name: 'B. Jackson',    id: 'T-1044', delays: 1 },
];

function renderDelayedTechs() {
  const el = document.getElementById('wo-delay-rows');
  if (!el) return;

  // Enforce decreasing sort by delay count
  const sorted = [...TECHS].sort((a, b) => b.delays - a.delays);

  function delayTier(count) {
    if (count >= 3) return 'delay-high';
    if (count >= 2) return 'delay-med';
    return 'delay-low';
  }

  const html = sorted.map(t => `
    <div class="wo-delay-row">
      <div class="wo-delay-info">
        <span class="wo-delay-name">${t.name}</span>
        <span class="wo-delay-id">${t.id}</span>
      </div>
      <span class="wo-delay-count ${delayTier(t.delays)}">${t.delays}</span>
    </div>
  `).join('');

  el.innerHTML = html + html;

  const container = document.getElementById('wo-delay-scroll');
  if (el.scrollHeight > container.offsetHeight) {
    const dur = Math.max(16, TECHS.length * 3);
    el.style.setProperty('--wo-delay-dur', dur + 's');
  } else {
    el.style.animation = 'none';
  }
}

function rankClass(r) {
  if (r <= 2) return 'rank-1';
  if (r <= 4) return 'rank-3';
  if (r === 5) return 'rank-5';
  return 'rank-default';
}

function renderLossDrivers() {
  const el = document.getElementById('impact-rows');
  if (!el) return;

  const html = LOSSES.map(l => `
    <div class="impact-row${l.critical ? ' row-critical' : ''}">
      <div class="impact-rank ${rankClass(l.rank)}">#${l.rank}</div>
      <div class="impact-info">
        <span class="impact-name">${l.name}</span>
      </div>
      <span class="impact-location">${l.line}</span>
      <div class="impact-bars">
        <div class="impact-bar-group">
          <div class="impact-bar-track"><div class="impact-bar-fill fill-red" style="width:${l.dtPct}%"></div></div>
          <span class="impact-bar-val">${l.dt} min</span>
        </div>
        <div class="impact-bar-group">
          <div class="impact-bar-track"><div class="impact-bar-fill fill-purple" style="width:${l.tpPct}%"></div></div>
          <span class="impact-bar-val">-${l.tp} units</span>
        </div>
      </div>
    </div>
  `).join('');

  // Duplicate for seamless scroll
  el.innerHTML = html + html;

  // Set scroll speed based on content height
  const container = document.getElementById('impact-scroll');
  if (el.scrollHeight > container.offsetHeight) {
    const dur = Math.max(20, LOSSES.length * 4);
    el.style.setProperty('--impact-scroll-dur', dur + 's');
  } else {
    el.style.animation = 'none';
  }
}

/* ── INIT ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderLossDrivers();
  renderDelayedTechs();

  // Animate SVG pie/ring strokes
  document.querySelectorAll('.pie-seg, .wo-ring-svg circle:nth-child(2)').forEach(circle => {
    const targetOffset = circle.getAttribute('stroke-dashoffset');
    const totalLen = circle.getAttribute('stroke-dasharray');
    if (!totalLen) return;
    const total = parseFloat(totalLen.split(/[\s,]+/)[0]) + parseFloat(totalLen.split(/[\s,]+/)[1] || 0);
    circle.style.strokeDashoffset = String(total);
    circle.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        circle.style.strokeDashoffset = targetOffset;
      });
    });
  });

  // Animate gauge bar fills
  document.querySelectorAll('.gauge-fill').forEach(bar => {
    const target = bar.style.width;
    bar.style.width = '0%';
    bar.style.transition = 'width 1s cubic-bezier(0.4,0,0.2,1)';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bar.style.width = target;
      });
    });
  });

  // Animate big numbers (count up)
  document.querySelectorAll('.backlog-number, .issue-num, .aging-val').forEach(el => {
    const target = parseInt(el.textContent);
    if (isNaN(target)) return;
    const duration = 800;
    const start = performance.now();
    el.textContent = '0';
    function step(ts) {
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
});
