// =====================================================
// Simulator Struktur THP
// 100% Client-Side (Static) — HTML/CSS/JS murni
// =====================================================

const STORAGE_VERSION = 'v8';

// 13 Divisi
const DEFAULT_DIVISIONS = [
  { id: 1, division_name: 'Business Governance & Innovation Division', complexity_level: 4, impact_level: 5, scope_level: 4, strategic_level: 4, risk_level: 5 },
  { id: 2, division_name: 'Human Capital Division', complexity_level: 3, impact_level: 3, scope_level: 4, strategic_level: 3, risk_level: 3 },
  { id: 3, division_name: 'Corporate Regulatory Compliance Division', complexity_level: 4, impact_level: 4, scope_level: 3, strategic_level: 3, risk_level: 5 },
  { id: 4, division_name: 'Network Operation Center Division', complexity_level: 5, impact_level: 4, scope_level: 4, strategic_level: 3, risk_level: 5 },
  { id: 5, division_name: 'Information Technology Division', complexity_level: 5, impact_level: 4, scope_level: 5, strategic_level: 4, risk_level: 5 },
  { id: 6, division_name: 'Sales Marketing Division', complexity_level: 3, impact_level: 4, scope_level: 4, strategic_level: 4, risk_level: 3 },
  { id: 7, division_name: 'Operasional Regional Division', complexity_level: 4, impact_level: 4, scope_level: 4, strategic_level: 3, risk_level: 4 },
  { id: 8, division_name: 'Commercial Strategic & Partner Division', complexity_level: 4, impact_level: 4, scope_level: 3, strategic_level: 4, risk_level: 3 },
  { id: 9, division_name: 'Customer Experience Division', complexity_level: 3, impact_level: 3, scope_level: 3, strategic_level: 3, risk_level: 3 },
  { id: 10, division_name: 'Infrastructure & Operation Division', complexity_level: 4, impact_level: 5, scope_level: 4, strategic_level: 4, risk_level: 5 },
  { id: 11, division_name: 'Electrical Infrastructure Reliability Division', complexity_level: 4, impact_level: 4, scope_level: 3, strategic_level: 3, risk_level: 5 },
  { id: 12, division_name: 'Finance, Tax and Accounting Division', complexity_level: 4, impact_level: 4, scope_level: 3, strategic_level: 3, risk_level: 4 },
  { id: 13, division_name: 'General Services & Supply Chain Division', complexity_level: 3, impact_level: 3, scope_level: 4, strategic_level: 3, risk_level: 3 }
];

// Parameter default (termasuk setting tunjangan tetap struktural, tenure, keluarga)
const DEFAULT_PARAMS = {
  umk: 3700000,
  entry_anchor: 0.50,
  post_entry_anchor: 0.75,
  proficiency_step: 0.08,
  overlap: 0.12,
  min_thp: 3700000,
  max_thp: 15000000,
  ceiling: 15000000,
  multiplier_base: 0.90,
  multiplier_range: 0.30,
  gaji_pokok_min: 2775000,   // = 75% × UMK
  gaji_pokok_max: 9250000,   // = 250% × UMK
  gp_ratio: 0.75,            // = 75% ratio

  // Tunjangan Struktural
  struct_base: 300000,

  // Tunjangan Lama Kerja
  tenure_start: 50000,
  tenure_increment: 75000,
  tenure_cap: 1500000,

  // Tunjangan Keluarga
  spouse_allowance: 300000,
  child_allowance: 150000,
  family_cap: 600000
};

// Proficiency A-E
const PROFICIENCIES = [
  { code: 'A', label: 'Foundation', idx: 0 },
  { code: 'B', label: 'Developing', idx: 1 },
  { code: 'C', label: 'Proficient', idx: 2 },
  { code: 'D', label: 'Advanced', idx: 3 },
  { code: 'E', label: 'Mastery', idx: 4 }
];

// Compa-Ratio per proficiency level (SHRM standard)
const COMPA_RATIO = { 0: 0.80, 1: 0.90, 2: 1.00, 3: 1.10, 4: 1.20 };

// Definisi band per track (Non-Staff / Kemitraan di-exclude)
function getBandsForDivision(divisionName) {
  const isRegional = divisionName === 'Operasional Regional Division';
  const commonBands = [
    { band_code: 'D1', band_name: 'Staff — Entry Level', growth: 1.00, track: 'Fungsional', sublevels: true, entry: true },
    { band_code: 'D2', band_name: 'Staff — Officer', growth: 1.00, track: 'Fungsional', sublevels: true, entry: false },
    { band_code: 'D3-1', band_name: 'Principal (Fungsional)', growth: 1.30, track: 'Fungsional', sublevels: true, entry: false },
    { band_code: 'D4-1', band_name: 'Specialist (Fungsional)', growth: 1.65, track: 'Fungsional', sublevels: true, entry: false },
  ];
  const managerialBands = isRegional ? [
    { band_code: 'D33', band_name: 'Branch Leader (Regional)', growth: 1.30, track: 'Managerial Regional', sublevels: true, entry: false },
    { band_code: 'D43', band_name: 'Head of Regional (Regional)', growth: 1.65, track: 'Managerial Regional', sublevels: true, entry: false },
    { band_code: 'D5', band_name: 'General Regional (Regional)', growth: 2.35, track: 'Managerial Regional', sublevels: true, entry: false },
  ] : [
    { band_code: 'D3-2', band_name: 'Associate of Department (HO)', growth: 1.30, track: 'Managerial HO', sublevels: true, entry: false },
    { band_code: 'D4-2', band_name: 'Head of Department (HO)', growth: 1.65, track: 'Managerial HO', sublevels: true, entry: false },
    { band_code: 'D5', band_name: 'Associate of Division (HO)', growth: 2.35, track: 'Managerial HO', sublevels: true, entry: false },
    { band_code: 'D6', band_name: 'Head of Division (HO)', growth: 3.35, track: 'Managerial HO', sublevels: true, entry: false },
  ];
  return [...commonBands, ...managerialBands];
}

// State
let divisions = [];
let parameters = {};

const AUTH_KEY = 'payroll_auth_ok';
const USERNAME_HASH = '45205feb08b8f4de24e2b6be45bac1a7e1aa42d902666562157bdc9531ac23cc';
const PASSWORD_HASH = '0ce2534fffce640b7da03af336b552d85b515f15f18c680a41a589ee4cc895d7';

// =====================================================
// AUTH
// =====================================================
async function sha256(value) {
  const bytes = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function initAuth() {
  const isAuthed = localStorage.getItem(AUTH_KEY) === '1';
  document.getElementById('login-screen').classList.toggle('hidden', isAuthed);
  document.getElementById('app-shell').classList.toggle('hidden', !isAuthed);

  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    const ok = await sha256(username) === USERNAME_HASH && await sha256(password) === PASSWORD_HASH;
    document.getElementById('login-error').classList.toggle('hidden', ok);
    if (!ok) return;
    localStorage.setItem(AUTH_KEY, '1');
    location.reload();
  });

  return isAuthed;
}

// =====================================================
// TAB SWITCHER
// =====================================================
function showTab(tabId) {
  document.getElementById('tab1').hidden = (tabId !== 'tab1');
  document.getElementById('tab2').hidden = (tabId !== 'tab2');
  document.getElementById('tab3').hidden = (tabId !== 'tab3');

  const btn1 = document.getElementById('btn-tab1');
  const btn2 = document.getElementById('btn-tab2');
  const btn3 = document.getElementById('btn-tab3');

  // Reset kelas aktif
  [btn1, btn2, btn3].forEach(btn => {
    btn.className = 'px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors bg-slate-200 text-slate-700 hover:bg-slate-300';
  });

  // Set kelas aktif
  const activeBtn = document.getElementById(`btn-${tabId}`);
  activeBtn.className = 'px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors bg-slate-800 text-white hover:bg-slate-700';

  if (tabId === 'tab3') {
    renderFullSimulation();
  }
}

// =====================================================
// LOCAL STORAGE
// =====================================================
function checkStorageVersion() {
  try {
    localStorage.setItem('payroll_version', STORAGE_VERSION);
    if (!localStorage.getItem('payroll_params')) localStorage.setItem('payroll_params', JSON.stringify(DEFAULT_PARAMS));
    if (!localStorage.getItem('payroll_divisions')) localStorage.setItem('payroll_divisions', JSON.stringify(DEFAULT_DIVISIONS));
  } catch (e) { console.warn('localStorage tidak tersedia.'); }
}

function getLocalParams() {
  try {
    const s = localStorage.getItem('payroll_params');
    if (s) return { ...DEFAULT_PARAMS, ...JSON.parse(s) };
    localStorage.setItem('payroll_params', JSON.stringify(DEFAULT_PARAMS));
  } catch (e) {}
  return DEFAULT_PARAMS;
}

function saveLocalParams(p) { try { localStorage.setItem('payroll_params', JSON.stringify(p)); } catch (e) {} }

function getLocalDivisions() {
  try { const s = localStorage.getItem('payroll_divisions'); if (s) return JSON.parse(s); localStorage.setItem('payroll_divisions', JSON.stringify(DEFAULT_DIVISIONS)); } catch (e) {}
  return DEFAULT_DIVISIONS;
}

function saveLocalDivisions(d) { try { localStorage.setItem('payroll_divisions', JSON.stringify(d)); } catch (e) {} }

function showNotice(title, message, onClose) {
  document.getElementById('app-modal-title').textContent = title;
  document.getElementById('app-modal-message').textContent = message;
  document.getElementById('app-modal-cancel').hidden = true;
  document.getElementById('app-modal-ok').onclick = () => {
    MicroModal.close('app-modal');
    if (onClose) onClose();
  };
  MicroModal.show('app-modal');
}

function showConfirm(title, message, onConfirm) {
  document.getElementById('app-modal-title').textContent = title;
  document.getElementById('app-modal-message').textContent = message;
  document.getElementById('app-modal-cancel').hidden = false;
  document.getElementById('app-modal-cancel').onclick = () => MicroModal.close('app-modal');
  document.getElementById('app-modal-ok').onclick = () => {
    MicroModal.close('app-modal');
    onConfirm();
  };
  MicroModal.show('app-modal');
}

function resetLocalMemory() {
  showConfirm('Reset Memory Lokal', 'Reset semua parameter dan setting divisi ke default?', () => {
    try {
      localStorage.removeItem('payroll_params');
      localStorage.removeItem('payroll_divisions');
      localStorage.removeItem(AUTH_KEY);
      localStorage.setItem('payroll_version', STORAGE_VERSION);
    } catch (e) {}
    parameters = { ...DEFAULT_PARAMS };
    divisions = DEFAULT_DIVISIONS.map(d => ({ ...d }));
    saveLocalParams(parameters);
    saveLocalDivisions(divisions);
    loadParamsUI();
    renderDivisionEditor();
    populateDivisionFilter();
    renderFullSimulation();
    showNotice('Memory Direset', 'Memory lokal berhasil direset. Silakan login kembali.', () => location.reload());
  });
}

// =====================================================
// INISIALISASI
// =====================================================
window.addEventListener('DOMContentLoaded', () => {
  MicroModal.init();
  if (!initAuth()) return;
  checkStorageVersion();
  parameters = getLocalParams();
  divisions = getLocalDivisions();

  renderDivisionEditor();
  loadParamsUI();
  populateDivisionFilter();

  document.getElementById('reset-storage-btn').addEventListener('click', resetLocalMemory);

  // Listener untuk Tab 2 real-time preview nominal struktural
  document.getElementById('param-struct-base').addEventListener('input', updateParameterOutlines);

  // Listener filter simulasi Tab 3
  document.getElementById('filter-division').addEventListener('change', renderFullSimulation);
  document.getElementById('sim-tenure-years').addEventListener('input', renderFullSimulation);
  document.getElementById('sim-family-status').addEventListener('change', renderFullSimulation);
  document.getElementById('sim-children').addEventListener('change', renderFullSimulation);

  document.getElementById('save-divisions-btn').addEventListener('click', saveDivisionsFromEditor);
  document.getElementById('parameters-form').addEventListener('submit', saveParametersFromForm);
});

// =====================================================
// TAB 1: EDITOR KOMPLEKSITAS DIVISI
// =====================================================
function renderDivisionEditor() {
  const tbody = document.getElementById('division-editor-body');
  tbody.innerHTML = '';
  const factors = [
    { key: 'complexity_level' }, { key: 'impact_level' }, { key: 'scope_level' }, { key: 'strategic_level' }, { key: 'risk_level' }
  ];
  divisions.forEach(d => {
    const tr = document.createElement('tr');
    tr.className = 'hover:bg-slate-50';
    let cells = `<td class="py-2 px-3 font-semibold text-slate-800 text-xs">${d.division_name}</td>`;
    factors.forEach(f => {
      cells += `<td class="py-2 px-3 text-center"><select id="div-${d.id}-${f.key}" class="bg-white border border-slate-300 rounded px-1 py-1 text-xs w-14 editor-select" data-div-id="${d.id}"><option value="1" ${d[f.key]==1?'selected':''}>1</option><option value="2" ${d[f.key]==2?'selected':''}>2</option><option value="3" ${d[f.key]==3?'selected':''}>3</option><option value="4" ${d[f.key]==4?'selected':''}>4</option><option value="5" ${d[f.key]==5?'selected':''}>5</option></select></td>`;
    });
    cells += `<td class="py-2 px-3 text-center font-bold text-slate-900" id="div-${d.id}-score">-</td>`;
    cells += `<td class="py-2 px-3 text-center text-slate-600" id="div-${d.id}-dci">-</td>`;
    cells += `<td class="py-2 px-3 text-center font-semibold text-slate-900" id="div-${d.id}-multiplier">-</td>`;
    tr.innerHTML = cells;
    tbody.appendChild(tr);
  });
  document.querySelectorAll('.editor-select').forEach(s => s.addEventListener('change', () => recalcSingleRow(s.dataset.divId)));
  divisions.forEach(d => recalcSingleRow(d.id));
}

function recalcSingleRow(divId) {
  const c = Number(document.getElementById(`div-${divId}-complexity_level`).value);
  const i = Number(document.getElementById(`div-${divId}-impact_level`).value);
  const s = Number(document.getElementById(`div-${divId}-scope_level`).value);
  const st = Number(document.getElementById(`div-${divId}-strategic_level`).value);
  const r = Number(document.getElementById(`div-${divId}-risk_level`).value);
  const score = (c*25)+(i*25)+(s*20)+(st*15)+(r*15);
  const dci = score / 500;
  const mult = parameters.multiplier_base + (dci * parameters.multiplier_range);
  document.getElementById(`div-${divId}-score`).textContent = score;
  document.getElementById(`div-${divId}-dci`).textContent = dci.toFixed(2);
  document.getElementById(`div-${divId}-multiplier`).textContent = mult.toFixed(3) + 'x';
}

function saveDivisionsFromEditor() {
  const updated = divisions.map(d => ({
    ...d,
    complexity_level: Number(document.getElementById(`div-${d.id}-complexity_level`).value),
    impact_level: Number(document.getElementById(`div-${d.id}-impact_level`).value),
    scope_level: Number(document.getElementById(`div-${d.id}-scope_level`).value),
    strategic_level: Number(document.getElementById(`div-${d.id}-strategic_level`).value),
    risk_level: Number(document.getElementById(`div-${d.id}-risk_level`).value),
  }));
  divisions = updated;
  saveLocalDivisions(updated);
  populateDivisionFilter();
  showNotice('Setting Divisi Disimpan', 'Setting divisi berhasil disimpan dan sudah digunakan di Simulasi Payroll.');
}

// =====================================================
// TAB 2: EDITOR PARAMETER
// =====================================================
function loadParamsUI() {
  parameters = getLocalParams();
  
  // Global params
  document.getElementById('param-umk').value = parameters.umk;
  document.getElementById('param-entry').value = parameters.entry_anchor;
  document.getElementById('param-post-entry').value = parameters.post_entry_anchor;
  document.getElementById('param-step').value = parameters.proficiency_step;
  document.getElementById('param-overlap').value = parameters.overlap;
  document.getElementById('param-min-thp').value = parameters.min_thp;
  document.getElementById('param-max-thp').value = parameters.max_thp;
  document.getElementById('param-ceiling').value = parameters.ceiling;
  document.getElementById('param-mult-base').value = parameters.multiplier_base;
  document.getElementById('param-mult-range').value = parameters.multiplier_range;
  document.getElementById('param-gp-min').value = parameters.gaji_pokok_min;
  document.getElementById('param-gp-max').value = parameters.gaji_pokok_max;
  document.getElementById('param-gp-ratio').value = parameters.gp_ratio;

  // Struktural
  document.getElementById('param-struct-base').value = parameters.struct_base;
  updateParameterOutlines();

  // Lama Kerja
  document.getElementById('param-tenure-start').value = parameters.tenure_start;
  document.getElementById('param-tenure-inc').value = parameters.tenure_increment;
  document.getElementById('param-tenure-cap').value = parameters.tenure_cap;

  // Keluarga
  document.getElementById('param-spouse-all').value = parameters.spouse_allowance;
  document.getElementById('param-child-all').value = parameters.child_allowance;
  document.getElementById('param-family-cap').value = parameters.family_cap;
}

function updateParameterOutlines() {
  const base = Number(document.getElementById('param-struct-base').value) || 0;
  document.getElementById('out-struct-d32').textContent = formatCurrency(base * 1);
  document.getElementById('out-struct-d42').textContent = formatCurrency(base * 2);
  document.getElementById('out-struct-d5').textContent = formatCurrency(base * 3);
  document.getElementById('out-struct-d6').textContent = formatCurrency(base * 4);
}

function saveParametersFromForm(e) {
  e.preventDefault();
  const payload = {
    umk: Number(document.getElementById('param-umk').value),
    entry_anchor: Number(document.getElementById('param-entry').value),
    post_entry_anchor: Number(document.getElementById('param-post-entry').value),
    proficiency_step: Number(document.getElementById('param-step').value),
    overlap: Number(document.getElementById('param-overlap').value),
    min_thp: Number(document.getElementById('param-min-thp').value),
    max_thp: Number(document.getElementById('param-max-thp').value),
    ceiling: Number(document.getElementById('param-ceiling').value),
    multiplier_base: Number(document.getElementById('param-mult-base').value),
    multiplier_range: Number(document.getElementById('param-mult-range').value),
    gaji_pokok_min: Number(document.getElementById('param-gp-min').value),
    gaji_pokok_max: Number(document.getElementById('param-gp-max').value),
    gp_ratio: Number(document.getElementById('param-gp-ratio').value),

    struct_base: Number(document.getElementById('param-struct-base').value),

    tenure_start: Number(document.getElementById('param-tenure-start').value),
    tenure_increment: Number(document.getElementById('param-tenure-inc').value),
    tenure_cap: Number(document.getElementById('param-tenure-cap').value),

    spouse_allowance: Number(document.getElementById('param-spouse-all').value),
    child_allowance: Number(document.getElementById('param-child-all').value),
    family_cap: Number(document.getElementById('param-family-cap').value)
  };
  saveLocalParams(payload);
  parameters = payload;
  divisions.forEach(d => recalcSingleRow(d.id));
  renderFullSimulation();

  const warning = payload.gaji_pokok_min > payload.min_thp
    ? `\n\nCatatan: Gapok Min lebih besar dari Minimal THP. Sistem akan menaikkan THP Min minimal sebesar Gapok Min + Tunjangan Tetap.`
    : '';
  showNotice('Parameter Disimpan', `Semua parameter berhasil disimpan dan sudah digunakan di Simulasi Payroll.${warning}`);
}

// =====================================================
// TAB 3: SIMULASI PAYROLL
// =====================================================
function populateDivisionFilter() {
  const sel = document.getElementById('filter-division');
  if (!sel) return;
  sel.innerHTML = '<option value="all">Semua Divisi</option>';
  divisions.forEach(d => {
    const opt = document.createElement('option');
    opt.value = d.id;
    opt.textContent = d.division_name;
    sel.appendChild(opt);
  });
}

function calcDivisionMultiplier(d) {
  const score = (d.complexity_level*25)+(d.impact_level*25)+(d.scope_level*20)+(d.strategic_level*15)+(d.risk_level*15);
  const dci = score / 500;
  const mult = parameters.multiplier_base + (dci * parameters.multiplier_range);
  return { score, dci, mult };
}

function getMaxHOMultiplier() {
  let maxMult = 0;
  divisions.forEach(d => {
    if (d.division_name !== 'Operasional Regional Division') {
      const { mult } = calcDivisionMultiplier(d);
      if (mult > maxMult) maxMult = mult;
    }
  });
  return maxMult || 1;
}

// Kalkulasi Tunjangan Tetap Kumulatif berdasarkan Setting Parameter & Profil Karyawan
function calcFixedAllowance(bandCode, tenureYears, familyStatus, childrenCount) {
  // 1. Tunjangan Struktural
  let structAllowance = 0;
  if (['D3-2', 'D33'].includes(bandCode)) {
    structAllowance = parameters.struct_base * 1;
  } else if (['D4-2', 'D43'].includes(bandCode)) {
    structAllowance = parameters.struct_base * 2;
  } else if (bandCode === 'D5') {
    structAllowance = parameters.struct_base * 3;
  } else if (bandCode === 'D6') {
    structAllowance = parameters.struct_base * 4;
  }

  // 2. Tunjangan Lama Kerja
  let tenureAllowance = 0;
  if (tenureYears >= 1) {
    tenureAllowance = parameters.tenure_start + (tenureYears - 1) * parameters.tenure_increment;
    if (tenureYears >= 20) {
      tenureAllowance = Math.max(tenureAllowance, parameters.tenure_cap); // pembulatan kebijakan
    }
    tenureAllowance = Math.min(tenureAllowance, parameters.tenure_cap);
  }

  // 3. Tunjangan Keluarga
  let spouseAllowance = familyStatus === 'married' ? parameters.spouse_allowance : 0;
  let childAllowance = Math.min(2, childrenCount) * parameters.child_allowance;
  let familyAllowance = Math.min(spouseAllowance + childAllowance, parameters.family_cap);

  return {
    structural: structAllowance,
    tenure: tenureAllowance,
    family: familyAllowance,
    total: structAllowance + tenureAllowance + familyAllowance
  };
}

function calcTHP(band, mult, d6Ceiling, tenureYears, familyStatus, childrenCount) {
  const anchor = band.entry ? parameters.entry_anchor : parameters.post_entry_anchor;
  const baseAnchor = parameters.umk * anchor * band.growth * mult;
  const profs = band.sublevels ? PROFICIENCIES : [{ code: '', label: 'Level Tunggal', idx: 0 }];

  const isD6orD7 = band.band_code === 'D6' || band.band_code === 'D7';
  const effectiveCeiling = (isD6orD7 && d6Ceiling) ? d6Ceiling : parameters.ceiling;

  // Hitung Tunjangan Tetap Kumulatif
  const fixedAll = calcFixedAllowance(band.band_code, tenureYears, familyStatus, childrenCount);

  return profs.map(p => {
    const factor = 1 + (p.idx * parameters.proficiency_step);
    const rawMin = (baseAnchor * factor) + fixedAll.total;
    const rawMaxUncapped = rawMin * (1 + parameters.proficiency_step + parameters.overlap);

      // THP boleh di bawah UMK penuh selama Gapok memenuhi floor dan komponen tunjangan valid.
      const thpFloor = Math.max(parameters.min_thp, parameters.gaji_pokok_min + fixedAll.total);
      const thpCeiling = Math.min(parameters.max_thp, effectiveCeiling);

      const min = Math.min(Math.max(rawMin, thpFloor), thpCeiling);
      const maxUncapped = Math.max(rawMaxUncapped, thpFloor);
      const max = Math.min(maxUncapped, thpCeiling);
      const mid = min + (max - min) * 0.50;
      const capped = maxUncapped > thpCeiling;

      function splitTHP(thp) {
        const rawGapok = thp * parameters.gp_ratio;
        const clampedGapok = Math.min(Math.max(rawGapok, parameters.gaji_pokok_min), parameters.gaji_pokok_max, thp);
        const gapok = Math.round(clampedGapok / 1000) * 1000;
        const variableAllowance = Math.max(0, thp - gapok - fixedAll.total);
        return { gapok, allowance: fixedAll.total + variableAllowance };
      }

      const minSplit = splitTHP(min);
      const midSplit = splitTHP(mid);
      const maxSplit = splitTHP(max);
      const gpMin = minSplit.gapok;
      const tunjMin = minSplit.allowance;
      const gpMid = midSplit.gapok;
      const tunjMid = midSplit.allowance;
      const gpMax = maxSplit.gapok;
      const tunjMax = maxSplit.allowance;

    return {
      code: band.band_code + (p.code ? '-' + p.code : ''),
      bandName: band.band_name, track: band.track,
      min: Math.round(min), gpMin: Math.round(gpMin), tunjMin: Math.round(tunjMin),
      mid: Math.round(mid), gpMid: Math.round(gpMid), tunjMid: Math.round(tunjMid),
      max: Math.round(max), gpMax: Math.round(gpMax), tunjMax: Math.round(tunjMax),
      capped, isD6orD7
    };
  });
}

function renderFullSimulation() {
  const tbody = document.getElementById('result-table-body');
  if (!tbody) return;
  tbody.innerHTML = '';

  const filterVal = document.getElementById('filter-division')?.value || 'all';
  const targetDivisions = filterVal === 'all' ? divisions : divisions.filter(d => d.id == filterVal);
  
  // Profil Karyawan simulasi
  const tenureYears = Number(document.getElementById('sim-tenure-years').value) || 0;
  const familyStatus = document.getElementById('sim-family-status').value;
  const childrenCount = Number(document.getElementById('sim-children').value) || 0;

  const maxDivMult = getMaxHOMultiplier();

  let allMonotonicOk = true, allOverlapOk = true, anyCeilingTriggered = false;
  let d6MaxValues = [];
  let d6UniqueOk = true;

  targetDivisions.forEach(d => {
    const { score, dci, mult } = calcDivisionMultiplier(d);
    const isHO = d.division_name !== 'Operasional Regional Division';
    const d6Ceiling = isHO ? parameters.ceiling * (mult / maxDivMult) : null;

    // Header baris divisi
    const htr = document.createElement('tr');
    htr.className = 'bg-slate-800 text-white';
    const ceilingNote = isHO ? ` | D6 Ceiling: ${formatCurrency(d6Ceiling)}` : '';
    htr.innerHTML = `<td colspan="13" class="py-2 px-2.5 font-bold text-xs">${d.division_name} — Skor: ${score}/500 | DCI: ${dci.toFixed(2)} | Mult: ${mult.toFixed(3)}x${ceilingNote}</td>`;
    tbody.appendChild(htr);

    const bands = getBandsForDivision(d.division_name);
    let prevMax = null;

    bands.forEach(band => {
      const rows = calcTHP(band, mult, d6Ceiling, tenureYears, familyStatus, childrenCount);
      rows.forEach(r => {
        if (r.min >= r.mid || r.mid >= r.max) allMonotonicOk = false;
        if (r.capped) anyCeilingTriggered = true;
        if (prevMax !== null && r.min >= prevMax) allOverlapOk = false;

        // Kumpulkan D6 Max values
        if (band.band_code === 'D6' && r.code.endsWith('-E')) {
          d6MaxValues.push(r.max);
        }

        const tr = document.createElement('tr');
        tr.className = 'hover:bg-slate-100 transition-colors border-b border-slate-200';
        const d6Badge = r.isD6orD7 ? '<span class="text-[8px] bg-indigo-100 text-indigo-700 px-1 py-0.5 rounded font-bold ml-1">D6+</span>' : '';
        
        tr.innerHTML = `
          <td class="py-2 px-2 font-bold text-slate-900 whitespace-nowrap">${r.code}${d6Badge}</td>
          <td class="py-2 px-2 text-slate-600">${r.bandName}</td>
          <td class="py-2 px-2 text-slate-500">${r.track}</td>
          
          <td class="py-2 px-2 text-right font-bold text-slate-800 bg-blue-50/30">${formatCurrency(r.min)}</td>
          <td class="py-2 px-2 text-right font-semibold text-emerald-800 bg-blue-50/30">${formatCurrency(r.gpMin)}</td>
          <td class="py-2 px-2 text-right text-sky-700 bg-blue-50/30">${formatCurrency(r.tunjMin)}</td>
          
          <td class="py-2 px-2 text-right font-bold text-slate-800 bg-amber-50/10">${formatCurrency(r.mid)}</td>
          <td class="py-2 px-2 text-right font-semibold text-emerald-800 bg-amber-50/10">${formatCurrency(r.gpMid)}</td>
          <td class="py-2 px-2 text-right text-sky-700 bg-amber-50/10">${formatCurrency(r.tunjMid)}</td>
          
          <td class="py-2 px-2 text-right font-bold text-slate-800 bg-emerald-50/10">${formatCurrency(r.max)}</td>
          <td class="py-2 px-2 text-right font-semibold text-emerald-800 bg-emerald-50/10">${formatCurrency(r.gpMax)}</td>
          <td class="py-2 px-2 text-right text-sky-700 bg-emerald-50/10">${formatCurrency(r.tunjMax)}</td>
          
          <td class="py-2 px-2 text-center"><span class="inline-block w-2 h-2 rounded-full ${r.capped?'bg-amber-400':'bg-emerald-500'}"></span></td>
        `;
        tbody.appendChild(tr);
        prevMax = r.max;
      });
      prevMax = null;
    });
  });

  // Cek keunikan D6 Max
  const uniqueD6 = new Set(d6MaxValues);
  if (d6MaxValues.length > 0 && uniqueD6.size !== d6MaxValues.length) d6UniqueOk = false;

  const vm = document.getElementById('validation-monotonic');
  const vo = document.getElementById('validation-overlap');
  const vc = document.getElementById('validation-ceiling');
  const vd6 = document.getElementById('validation-d6');

  setValidation(vm, allMonotonicOk, 'Min < Mid < Max OK', 'Progression Terputus');
  setValidation(vo, allOverlapOk, 'Overlap Terverifikasi', 'Gap Ditemukan');
  setValidation(vc, !anyCeilingTriggered, 'Di Bawah Plafon', 'Plafon Tercapai');
  setValidation(vd6, d6UniqueOk, `D6 Unik (${uniqueD6.size}/${d6MaxValues.length})`, 'D6 Tidak Unik');
}

function setValidation(el, ok, okText, failText) {
  if (!el) return;
  if (ok) {
    el.className = 'flex items-center gap-2 text-[10px] md:text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded';
    el.innerHTML = `<span>✅</span> ${okText}`;
  } else {
    el.className = 'flex items-center gap-2 text-[10px] md:text-xs font-semibold text-red-800 bg-red-50 border border-red-200 px-3 py-2 rounded';
    el.innerHTML = `<span>❌</span> ${failText}`;
  }
}

// =====================================================
// HELPER
// =====================================================
function formatCurrency(val) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(val);
}
