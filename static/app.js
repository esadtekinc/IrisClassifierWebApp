// ── Sample data for quick-fill buttons ───────────────────────────────────
const SAMPLES = {
  setosa:     { sepal_length: 5.1, sepal_width: 3.5, petal_length: 1.4, petal_width: 0.2 },
  versicolor: { sepal_length: 6.4, sepal_width: 2.9, petal_length: 4.3, petal_width: 1.3 },
  virginica:  { sepal_length: 7.7, sepal_width: 3.0, petal_length: 6.1, petal_width: 2.3 },
};

const CLASS_COLORS = ['setosa', 'versicolor', 'virginica'];
const CLASS_ICONS  = ['🌸', '🌼', '💜'];

// ── DOM refs ──────────────────────────────────────────────────────────────
const form       = document.getElementById('predict-form');
const submitBtn  = document.getElementById('submit-btn');
const btnText    = submitBtn.querySelector('.btn-text');
const spinner    = document.getElementById('spinner');
const resultCard = document.getElementById('result-card');
const resultName = document.getElementById('result-name');
const resultIcon = document.getElementById('result-icon');
const probBars   = document.getElementById('prob-bars');
const errorBox   = document.getElementById('error-box');
const errorText  = document.getElementById('error-text');

// ── Quick-fill buttons ────────────────────────────────────────────────────
function fillInputs(sample) {
  document.getElementById('sepal-length').value = sample.sepal_length;
  document.getElementById('sepal-width').value  = sample.sepal_width;
  document.getElementById('petal-length').value = sample.petal_length;
  document.getElementById('petal-width').value  = sample.petal_width;
  hideResult();
}

document.getElementById('btn-setosa').addEventListener('click',     () => fillInputs(SAMPLES.setosa));
document.getElementById('btn-versicolor').addEventListener('click', () => fillInputs(SAMPLES.versicolor));
document.getElementById('btn-virginica').addEventListener('click',  () => fillInputs(SAMPLES.virginica));

// ── Helpers ───────────────────────────────────────────────────────────────
function setLoading(loading) {
  submitBtn.disabled = loading;
  btnText.textContent = loading ? 'Predicting…' : 'Predict Species';
  spinner.hidden = !loading;
}

function hideResult() {
  resultCard.hidden = true;
  errorBox.hidden   = true;
}

function showError(msg) {
  errorBox.hidden = false;
  errorText.textContent = msg;
  resultCard.hidden = true;
}

function showResult(data) {
  errorBox.hidden = false;

  // Class name + icon
  const idx = data.predicted_class;
  resultName.textContent = data.class_name;
  resultIcon.textContent = CLASS_ICONS[idx];

  // Probability bars
  probBars.innerHTML = '';
  const probs = data.probabilities;

  Object.entries(probs).forEach(([name, pct], i) => {
    const colorClass = CLASS_COLORS[i];
    const row = document.createElement('div');
    row.className = 'prob-bar-row';
    row.innerHTML = `
      <div class="prob-bar-header">
        <span class="prob-bar-name">${name}</span>
        <span class="prob-bar-pct" id="pct-${i}">${pct.toFixed(1)}%</span>
      </div>
      <div class="prob-track">
        <div class="prob-fill ${colorClass}" id="fill-${i}"></div>
      </div>
    `;
    probBars.appendChild(row);
  });

  errorBox.hidden = true;
  resultCard.hidden = false;

  // Animate bars after DOM paint
  requestAnimationFrame(() => {
    Object.values(probs).forEach((pct, i) => {
      setTimeout(() => {
        const fill = document.getElementById(`fill-${i}`);
        if (fill) fill.style.width = `${pct}%`;
      }, i * 80);
    });
  });
}

// ── Form submit ───────────────────────────────────────────────────────────
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const sepal_length = parseFloat(document.getElementById('sepal-length').value);
  const sepal_width  = parseFloat(document.getElementById('sepal-width').value);
  const petal_length = parseFloat(document.getElementById('petal-length').value);
  const petal_width  = parseFloat(document.getElementById('petal-width').value);

  if ([sepal_length, sepal_width, petal_length, petal_width].some(isNaN)) {
    showError('Please fill in all four measurement fields.');
    return;
  }

  setLoading(true);
  hideResult();

  try {
    const res = await fetch('/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sepal_length, sepal_width, petal_length, petal_width }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || `Server error: ${res.status}`);
    }

    const data = await res.json();
    showResult(data);
  } catch (err) {
    showError(err.message || 'Could not reach the server. Is it running?');
  } finally {
    setLoading(false);
  }
});
