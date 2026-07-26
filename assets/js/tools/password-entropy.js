/** password-entropy.js */
export function init() {
  const LEVELS = [
    { max: 28, label: 'Muy débil', color: '#EF4444', desc: 'Se puede descifrar instantáneamente' },
    { max: 35, label: 'Débil', color: '#F97316', desc: 'Descifrable en minutos/horas' },
    { max: 59, label: 'Regular', color: '#EAB308', desc: 'Descifrable en días/semanas' },
    { max: 127, label: 'Fuerte', color: '#22C55E', desc: 'Descifrable en años' },
    { max: Infinity, label: 'Muy fuerte', color: '#06B6D4', desc: 'Prácticamente inquebrantable' }
  ];

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">Password Entropy Calculator</h1>
      <p>Calcula la entropía y tiempo de descifrado de contraseñas.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="form-group mb-4">
        <label class="form-label">Contraseña a analizar</label>
        <div style="position:relative;">
          <input id="pe-input" type="password" class="form-control" placeholder="Ingresa una contraseña..." style="padding-right:60px;font-family:var(--font-family-mono);font-size:14px;">
          <button id="pe-toggle" class="btn btn-sm btn-outline" style="position:absolute;right:6px;top:50%;transform:translateY(-50%);padding:4px 10px;font-size:12px;">Mostrar</button>
        </div>
      </div>
      <div class="mb-4">
        <div class="flex justify-between mb-2">
          <span id="pe-level-text" style="font-size:13px;color:var(--color-text-muted);">Ingresa una contraseña</span>
          <span id="pe-entropy-val" style="font-size:13px;font-weight:600;"></span>
        </div>
        <div style="height:10px;background:rgba(255,255,255,0.08);border-radius:99px;overflow:hidden;">
          <div id="pe-bar" style="height:100%;width:0%;border-radius:99px;transition:width 0.4s ease, background 0.4s ease;"></div>
        </div>
      </div>
      <div id="pe-details" class="glass-panel p-4 mb-4" style="min-height:40px;">
        <span style="color:var(--color-text-muted);font-size:13px;">Ingresa una contraseña para ver los detalles.</span>
      </div>
      <div id="pe-crack" class="glass-panel p-4 mb-4" style="min-height:40px;">
        <span style="color:var(--color-text-muted);font-size:13px;">El tiempo de descifrado aparecerá aquí.</span>
      </div>
      <div class="glass-panel p-4">
        <h3 style="font-size:0.9rem;" class="mb-3">NIVELES DE ENTROPÍA</h3>
        <div style="font-size:13px;">
          ${LEVELS.map(l => `
            <div class="flex justify-between" style="border-bottom:1px solid rgba(255,255,255,0.06);padding:6px 0;">
              <div><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${l.color};margin-right:6px;"></span>${l.label}</div>
              <div><span style="color:var(--color-text-muted);">${l.max === Infinity ? '128+ bits' : '≤ ' + l.max + ' bits'}</span> — ${l.desc}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>`;

  const input = document.getElementById('pe-input');
  const toggleBtn = document.getElementById('pe-toggle');
  const bar = document.getElementById('pe-bar');
  const levelText = document.getElementById('pe-level-text');
  const entropyVal = document.getElementById('pe-entropy-val');
  const details = document.getElementById('pe-details');
  const crack = document.getElementById('pe-crack');

  toggleBtn.addEventListener('click', function () {
    if (input.type === 'password') {
      input.type = 'text';
      toggleBtn.textContent = 'Ocultar';
    } else {
      input.type = 'password';
      toggleBtn.textContent = 'Mostrar';
    }
  });

  function calcEntropy(pwd) {
    if (!pwd) return 0;
    let charset = 0;
    if (/[a-z]/.test(pwd)) charset += 26;
    if ((/[A-Z]/.test(pwd))) charset += 26;
    if (/[0-9]/.test(pwd)) charset += 10;
    if (/[^a-zA-Z0-9]/.test(pwd)) charset += 33;
    if (charset === 0) charset = 1;
    return pwd.length * Math.log2(charset);
  }

  function formatTime(seconds) {
    if (seconds < 0.001) return 'Instantáneo';
    if (seconds < 1) return 'Menos de 1 segundo';
    if (seconds < 60) return Math.floor(seconds) + ' segundos';
    if (seconds < 3600) return Math.floor(seconds / 60) + ' minutos';
    if (seconds < 86400) return Math.floor(seconds / 3600) + ' horas';
    if (seconds < 31536000) return Math.floor(seconds / 86400) + ' días';
    if (seconds < 31536000 * 1000) return Math.floor(seconds / 31536000) + ' años';
    if (seconds < 31536000 * 1e6) return Math.floor(seconds / 31536000 / 1000) + ' mil años';
    if (seconds < 31536000 * 1e9) return Math.floor(seconds / 31536000 / 1e6) + ' millones de años';
    return 'Más de mil millones de años';
  }

  function analyze() {
    const pwd = input.value;
    if (!pwd) {
      bar.style.width = '0%';
      levelText.textContent = 'Ingresa una contraseña';
      entropyVal.textContent = '';
      details.innerHTML = '<span style="color:var(--color-text-muted);font-size:13px;">Ingresa una contraseña para ver los detalles.</span>';
      crack.innerHTML = '<span style="color:var(--color-text-muted);font-size:13px;">El tiempo de descifrado aparecerá aquí.</span>';
      return;
    }

    const entropy = calcEntropy(pwd);
    let charsetSize = 0;
    if (/[a-z]/.test(pwd)) charsetSize += 26;
    if (/[A-Z]/.test(pwd)) charsetSize += 26;
    if (/[0-9]/.test(pwd)) charsetSize += 10;
    if (/[^a-zA-Z0-9]/.test(pwd)) charsetSize += 33;

    const level = LEVELS.find(l => entropy <= l.max) || LEVELS[LEVELS.length - 1];
    const pct = Math.min((entropy / 128) * 100, 100);

    bar.style.width = pct + '%';
    bar.style.background = level.color;
    levelText.textContent = 'Nivel: ' + level.label;
    levelText.style.color = level.color;
    entropyVal.textContent = entropy.toFixed(1) + ' bits';
    entropyVal.style.color = level.color;

    const bitsPerChar = charsetSize > 0 ? Math.log2(charsetSize) : 0;
    const combinations = Math.pow(2, entropy);

    details.innerHTML = `
      <div class="grid gap-2" style="grid-template-columns:1fr 1fr;font-size:13px;">
        <div><span style="color:var(--color-text-muted);">Longitud:</span> <strong>${pwd.length} caracteres</strong></div>
        <div><span style="color:var(--color-text-muted);">Tamaño alfabeto:</span> <strong>${charsetSize}</strong></div>
        <div><span style="color:var(--color-text-muted);">Bits por carácter:</span> <strong>${bitsPerChar.toFixed(2)}</strong></div>
        <div><span style="color:var(--color-text-muted);">Entropía total:</span> <strong>${entropy.toFixed(1)} bits</strong></div>
        <div><span style="color:var(--color-text-muted);">Combinaciones posibles:</span> <strong>${combinations.toExponential(2)}</strong></div>
        <div><span style="color:var(--color-text-muted);">Clasificación:</span> <strong style="color:${level.color};">${level.label}</strong></div>
      </div>`;

    const bruteForcePerSec = 1e10;
    const onlinePerSec = 100;
    const offlineSlow = 1e6;
    const offlineFast = 1e10;
    const gpuCluster = 1e12;

    const timeOnline = Math.pow(2, entropy) / onlinePerSec;
    const timeOffline = Math.pow(2, entropy) / offlineSlow;
    const timeFast = Math.pow(2, entropy) / offlineFast;
    const timeGPU = Math.pow(2, entropy) / gpuCluster;

    crack.innerHTML = `
      <h3 style="font-size:0.9rem;" class="mb-3">TIEMPO ESTIMADO DE DESCIFRADO</h3>
      <div class="grid gap-2" style="grid-template-columns:1fr 1fr;font-size:13px;">
        <div style="padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.06);"><span style="color:var(--color-text-muted);">En línea (~100 intentos/s):</span><br><strong>${formatTime(timeOnline)}</strong></div>
        <div style="padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.06);"><span style="color:var(--color-text-muted);">Offline lento (~1M/s):</span><br><strong>${formatTime(timeOffline)}</strong></div>
        <div style="padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.06);"><span style="color:var(--color-text-muted);">GPU típico (~10B/s):</span><br><strong>${formatTime(timeFast)}</strong></div>
        <div style="padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.06);"><span style="color:var(--color-text-muted);">Cluster GPU (~1T/s):</span><br><strong>${formatTime(timeGPU)}</strong></div>
      </div>
      <div class="mt-2" style="font-size:11px;color:var(--color-text-muted);">
        Basado en fuerza bruta pura. Ataques con diccionario son significativamente más rápidos.
      </div>`;
  }

  input.addEventListener('input', analyze);
  analyze();
  console.log('Password Entropy Calculator initialized');
}