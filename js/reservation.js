/* ───── RESERVATION ───── */
const prices = { paris: 12500, florence: 14800, prehistoire: 22000 };
const destNames = { paris: "Paris · 1889", florence: "Florence · 1504", prehistoire: "Crétacé · −65M" };
const classMult = { Standard: 1, Premium: 1.6, Imperial: 2.4 };

const state = {
  step: 1, destination: null, date: '', duration: 7, travelers: 2,
  class: 'Standard', first: '', last: '', email: '', phone: ''
};

try {
  const s = JSON.parse(localStorage.getItem('tta_resa') || '{}');
  Object.assign(state, s);
} catch (e) {}

function save() {
  localStorage.setItem('tta_resa', JSON.stringify(state));
}

const stepsEl = document.querySelectorAll('.step');
const dots = document.querySelectorAll('#progress .step-dot');
const lines = document.querySelectorAll('#progress .line');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function renderStep() {
  stepsEl.forEach(s => s.classList.toggle('active', +s.dataset.step === state.step));
  dots.forEach((d, i) => {
    d.classList.remove('active', 'done');
    if (i + 1 < state.step) d.classList.add('done');
    else if (i + 1 === state.step) d.classList.add('active');
  });
  lines.forEach((l, i) => {
    l.style.background = (i + 1 < state.step) ? 'var(--gold)' : 'var(--line-strong)';
  });
  prevBtn.style.visibility = state.step === 1 ? 'hidden' : 'visible';
  nextBtn.textContent = state.step === 5 ? 'Réviser →' : 'Suivant →';
  nextBtn.style.display = state.step === 5 ? 'none' : 'inline-flex';
  if (state.step === 5) renderSummary();
}

function renderSummary() {
  document.getElementById('sDest').textContent = state.destination ? destNames[state.destination] : '—';
  document.getElementById('sDate').textContent = state.date || '—';
  document.getElementById('sDur').textContent = state.duration + ' jours';
  document.getElementById('sTrav').textContent = state.travelers + (state.travelers > 1 ? ' voyageurs' : ' voyageur');
  document.getElementById('sClass').textContent = state.class;
  document.getElementById('sName').textContent = (state.first + ' ' + state.last).trim() || '—';
  document.getElementById('sPrice').textContent = state.destination
    ? (prices[state.destination] * state.travelers * classMult[state.class] * (state.duration / 7))
        .toLocaleString('fr-FR', { maximumFractionDigits: 0 }) + ' €'
    : '—';
}

function flash(el) {
  el.animate([
    { transform: 'translateX(0)' },
    { transform: 'translateX(-6px)' },
    { transform: 'translateX(6px)' },
    { transform: 'translateX(0)' }
  ], { duration: 300 });
}

prevBtn.addEventListener('click', () => {
  if (state.step > 1) { state.step--; save(); renderStep(); }
});
nextBtn.addEventListener('click', () => {
  if (state.step === 1 && !state.destination) { flash(nextBtn); return; }
  if (state.step === 4 && (!state.first || !state.email)) { flash(nextBtn); return; }
  if (state.step < 5) { state.step++; save(); renderStep(); }
});

document.querySelectorAll('input[name=destination]').forEach(r => {
  r.addEventListener('change', () => { state.destination = r.value; save(); });
  if (state.destination === r.value) r.checked = true;
});

const ds = document.getElementById('durationSlider');
const dv = document.getElementById('durationVal');
ds.value = state.duration;
dv.textContent = state.duration;
ds.addEventListener('input', () => { state.duration = +ds.value; dv.textContent = ds.value; save(); });

const dd = document.getElementById('departDate');
dd.value = state.date;
dd.addEventListener('change', () => { state.date = dd.value; save(); });

document.getElementById('travMinus').addEventListener('click', () => {
  if (state.travelers > 1) {
    state.travelers--;
    document.getElementById('travCount').textContent = state.travelers;
    save();
  }
});
document.getElementById('travPlus').addEventListener('click', () => {
  if (state.travelers < 6) {
    state.travelers++;
    document.getElementById('travCount').textContent = state.travelers;
    save();
  }
});
document.getElementById('travCount').textContent = state.travelers;

document.querySelectorAll('input[name=class]').forEach(r => {
  r.addEventListener('change', () => { state.class = r.value; save(); });
  if (state.class === r.value) r.checked = true;
});

['first', 'last', 'email', 'phone'].forEach(k => {
  const id = k === 'first' ? 'firstName' : k === 'last' ? 'lastName' : k;
  const el = document.getElementById(id);
  el.value = state[k] || '';
  el.addEventListener('input', () => { state[k] = el.value; save(); });
});

document.getElementById('confirmBtn').addEventListener('click', () => {
  const ref = 'TTA · ' +
    Math.random().toString(36).slice(2, 7).toUpperCase() +
    '-' + Date.now().toString(36).slice(-4).toUpperCase();
  document.getElementById('ref').textContent = ref;
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
  const conf = document.getElementById('confirmation');
  conf.classList.add('show');
  document.getElementById('stepCtrls').style.display = 'none';
  localStorage.setItem('tta_resa_confirmed', JSON.stringify({ ...state, ref, at: Date.now() }));
  requestAnimationFrame(() => conf.scrollIntoView({ behavior: 'smooth', block: 'center' }));
});

renderStep();
