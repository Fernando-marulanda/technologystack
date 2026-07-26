/** password-strength.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">Password Strength Analyzer</h1>
      <p>Analiza la fortaleza de contraseñas con métricas detalladas.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="form-group mb-4">
        <label class="form-label">Contraseña a analizar</label>
        <div style="position:relative;">
          <input id="pwd-input" type="password" class="form-control" placeholder="Ingresa una contraseña..." style="padding-right:50px;font-family:var(--font-family-mono);font-size:14px;" oninput="analyzePassword()">
          <button id="pwd-toggle" class="btn btn-sm btn-outline" style="position:absolute;right:6px;top:50%;transform:translateY(-50%);padding:4px 10px;font-size:12px;" onclick="togglePassword()">Mostrar</button>
        </div>
      </div>
      <div class="mb-4">
        <div class="flex justify-between mb-2">
          <span id="pwd-label" style="font-size:13px;color:var(--color-text-muted);">Ingresa una contraseña</span>
          <span id="pwd-score-text" style="font-size:13px;font-weight:600;"></span>
        </div>
        <div style="height:10px;background:rgba(255,255,255,0.08);border-radius:99px;overflow:hidden;">
          <div id="pwd-bar" style="height:100%;width:0%;border-radius:99px;transition:width 0.4s ease, background 0.4s ease;"></div>
        </div>
      </div>
      <div class="glass-panel p-4 mb-4">
        <h3 style="font-size:0.9rem;" class="mb-3">MÉTRICAS</h3>
        <div id="pwd-metrics" style="font-size:13px;line-height:2;"></div>
      </div>
      <div class="glass-panel p-4 mb-4">
        <h3 style="font-size:0.9rem;" class="mb-3">ENTROPÍA</h3>
        <div id="pwd-entropy" style="font-size:13px;line-height:2;"></div>
      </div>
      <div class="glass-panel p-4">
        <h3 style="font-size:0.9rem;" class="mb-3">SUGERENCIAS</h3>
        <div id="pwd-suggestions" style="font-size:13px;line-height:2;"></div>
      </div>
    </div>`;

  window.togglePassword = function () {
    const input = document.getElementById('pwd-input');
    const btn = document.getElementById('pwd-toggle');
    if (input.type === 'password') {
      input.type = 'text';
      btn.textContent = 'Ocultar';
    } else {
      input.type = 'password';
      btn.textContent = 'Mostrar';
    }
  };

  const COMMON_PASSWORDS = [
    'password', '123456', '12345678', 'qwerty', 'abc123', 'monkey', 'master',
    'dragon', 'letmein', 'login', 'princess', 'football', 'shadow', 'sunshine',
    'trustno1', 'iloveyou', 'batman', 'access', 'hello', 'charlie', 'password1',
    'admin', 'welcome', 'passw0rd', '123456789', '12345', '1234567', '123123',
    '654321', 'superman', 'qwerty123', 'michael', 'ashley', 'bailey', 'pass',
    'master', 'diamond', 'Password1'
  ];

  const KEYBOARD_PATTERNS = [
    'qwertyuiop', 'asdfghjkl', 'zxcvbnm', 'qwerty', 'asdfgh', 'zxcvbn',
    '1234567890', '0987654321', 'abcdefghij', 'jihgfedcba'
  ];

  function analyzePassword() {
    const pwd = document.getElementById('pwd-input').value;
    const bar = document.getElementById('pwd-bar');
    const label = document.getElementById('pwd-label');
    const scoreText = document.getElementById('pwd-score-text');
    const metricsEl = document.getElementById('pwd-metrics');
    const entropyEl = document.getElementById('pwd-entropy');
    const suggestionsEl = document.getElementById('pwd-suggestions');

    if (!pwd) {
      bar.style.width = '0%';
      label.textContent = 'Ingresa una contraseña';
      scoreText.textContent = '';
      metricsEl.innerHTML = '<span style="color:var(--color-text-muted);">Sin datos</span>';
      entropyEl.innerHTML = '<span style="color:var(--color-text-muted);">Sin datos</span>';
      suggestionsEl.innerHTML = '<span style="color:var(--color-text-muted);">Ingresa una contraseña para ver sugerencias.</span>';
      return;
    }

    const hasUpper = /[A-Z]/.test(pwd);
    const hasLower = /[a-z]/.test(pwd);
    const hasNumbers = /[0-9]/.test(pwd);
    const hasSymbols = /[^A-Za-z0-9]/.test(pwd);
    const hasSpaces = /\s/.test(pwd);

    const upperCount = (pwd.match(/[A-Z]/g) || []).length;
    const lowerCount = (pwd.match(/[a-z]/g) || []).length;
    const numberCount = (pwd.match(/[0-9]/g) || []).length;
    const symbolCount = (pwd.match(/[^A-Za-z0-9]/g) || []).length;

    let charsetSize = 0;
    if (hasUpper) charsetSize += 26;
    if (hasLower) charsetSize += 26;
    if (hasNumbers) charsetSize += 10;
    if (hasSymbols) charsetSize += 33;
    if (hasSpaces) charsetSize += 1;

    const entropy = pwd.length * Math.log2(Math.max(charsetSize, 1));

    let score = 0;

    score += Math.min(pwd.length * 4, 40);
    if (pwd.length >= 12) score += 10;
    if (pwd.length >= 16) score += 10;

    const typesCount = [hasUpper, hasLower, hasNumbers, hasSymbols].filter(Boolean).length;
    score += typesCount * 5;

    if (upperCount >= 2) score += 3;
    if (lowerCount >= 2) score += 3;
    if (numberCount >= 2) score += 3;
    if (symbolCount >= 2) score += 5;

    if (/[A-Z]{3,}/.test(pwd)) score -= 5;
    if (/[a-z]{5,}/.test(pwd)) score -= 5;
    if (/[0-9]{4,}/.test(pwd)) score -= 5;
    if (/(.)\1{2,}/.test(pwd)) score -= 10;

    const lowerPwd = pwd.toLowerCase();
    if (COMMON_PASSWORDS.some(p => lowerPwd.includes(p))) score -= 25;
    if (KEYBOARD_PATTERNS.some(p => lowerPwd.includes(p))) score -= 15;

    if (/^[a-zA-Z]+$/.test(pwd)) score -= 5;
    if (/^[0-9]+$/.test(pwd)) score -= 15;
    if (/^[A-Z][a-z]+[0-9]+$/.test(pwd)) score -= 3;

    const reversed = pwd.split('').reverse().join('');
    for (let i = 0; i < pwd.length - 2; i++) {
      if (pwd.charCodeAt(i + 1) === pwd.charCodeAt(i) + 1 && pwd.charCodeAt(i + 2) === pwd.charCodeAt(i) + 2) {
        score -= 8;
        break;
      }
    }

    score = Math.max(0, Math.min(100, score));

    let color, level, labelColor;
    if (score < 20) { color = '#EF4444'; level = 'Muy Débil'; labelColor = '#FCA5A5'; }
    else if (score < 40) { color = '#F97316'; level = 'Débil'; labelColor = '#FDBA74'; }
    else if (score < 60) { color = '#EAB308'; level = 'Regular'; labelColor = '#FDE047'; }
    else if (score < 80) { color = '#22C55E'; level = 'Fuerte'; labelColor = '#86EFAC'; }
    else { color = '#06B6D4'; level = 'Muy Fuerte'; labelColor = '#67E8F9'; }

    bar.style.width = score + '%';
    bar.style.background = color;
    label.textContent = 'Fortaleza: ' + level;
    label.style.color = labelColor;
    scoreText.textContent = score + '/100';
    scoreText.style.color = labelColor;

    metricsEl.innerHTML = `
      <div class="grid gap-2" style="grid-template-columns:1fr 1fr;">
        <div><span style="color:var(--color-text-muted);">Longitud:</span> <strong>${pwd.length}</strong> caracteres ${pwd.length >= 12 ? '<span style="color:#86EFAC;">✓</span>' : '<span style="color:#FCA5A5;">(recomendado: 12+)</span>'}</div>
        <div><span style="color:var(--color-text-muted);">Mayúsculas:</span> <strong>${upperCount}</strong> ${hasUpper ? '<span style="color:#86EFAC;">✓</span>' : '<span style="color:#FCA5A5;">✗</span>'}</div>
        <div><span style="color:var(--color-text-muted);">Minúsculas:</span> <strong>${lowerCount}</strong> ${hasLower ? '<span style="color:#86EFAC;">✓</span>' : '<span style="color:#FCA5A5;">✗</span>'}</div>
        <div><span style="color:var(--color-text-muted);">Números:</span> <strong>${numberCount}</strong> ${hasNumbers ? '<span style="color:#86EFAC;">✓</span>' : '<span style="color:#FCA5A5;">✗</span>'}</div>
        <div><span style="color:var(--color-text-muted);">Símbolos:</span> <strong>${symbolCount}</strong> ${hasSymbols ? '<span style="color:#86EFAC;">✓</span>' : '<span style="color:#FCA5A5;">✗</span>'}</div>
        <div><span style="color:var(--color-text-muted);">Espacios:</span> <strong>${hasSpaces ? 'Sí' : 'No'}</strong></div>
        <div><span style="color:var(--color-text-muted);">Tipos de caracteres:</span> <strong>${typesCount}/4</strong></div>
        <div><span style="color:var(--color-text-muted);">Repetidos consecutivos:</span> <strong>${(pwd.match(/(.)\1+/g) || []).length > 0 ? (pwd.match(/(.)\1+/g) || []).join(', ') : 'Ninguno'}</strong></div>
        <div><span style="color:var(--color-text-muted);">Patrones de teclado:</span> <strong>${KEYBOARD_PATTERNS.some(p => lowerPwd.includes(p)) ? '<span style="color:#FCA5A5;">Detectado</span>' : '<span style="color:#86EFAC;">Ninguno</span>'}</strong></div>
        <div><span style="color:var(--color-text-muted);">Contraseña común:</span> <strong>${COMMON_PASSWORDS.some(p => lowerPwd.includes(p)) ? '<span style="color:#FCA5A5;">¡SÍ!</span>' : '<span style="color:#86EFAC;">No</span>'}</strong></div>
      </div>`;

    const charsetBits = Math.log2(Math.max(charsetSize, 1));
    const timeToBreak = Math.pow(2, entropy) / 1e10;
    let timeStr;
    if (timeToBreak < 0.001) timeStr = 'Instantáneo';
    else if (timeToBreak < 1) timeStr = 'Menos de 1 segundo';
    else if (timeToBreak < 60) timeStr = Math.floor(timeToBreak) + ' segundos';
    else if (timeToBreak < 3600) timeStr = Math.floor(timeToBreak / 60) + ' minutos';
    else if (timeToBreak < 86400) timeStr = Math.floor(timeToBreak / 3600) + ' horas';
    else if (timeToBreak < 31536000) timeStr = Math.floor(timeToBreak / 86400) + ' días';
    else if (timeToBreak < 31536000 * 1000) timeStr = Math.floor(timeToBreak / 31536000) + ' años';
    else if (timeToBreak < 31536000 * 1e6) timeStr = Math.floor(timeToBreak / 31536000 / 1000) + ' mil años';
    else if (timeToBreak < 31536000 * 1e9) timeStr = Math.floor(timeToBreak / 31536000 / 1e6) + ' millones de años';
    else timeStr = 'Más de mil millones de años';

    entropyEl.innerHTML = `
      <div class="grid gap-2" style="grid-template-columns:1fr 1fr;">
        <div><span style="color:var(--color-text-muted);">Entropía:</span> <strong>${entropy.toFixed(1)} bits</strong></div>
        <div><span style="color:var(--color-text-muted);">Tamaño del alfabeto:</span> <strong>${charsetSize} caracteres</strong></div>
        <div><span style="color:var(--color-text-muted);">Bits por carácter:</span> <strong>${charsetBits.toFixed(2)}</strong></div>
        <div><span style="color:var(--color-text-muted);">Tiempo estimado para romper:</span> <strong>${timeStr}</strong></div>
      </div>
      <div class="mt-2" style="font-size:12px;color:var(--color-text-muted);">
        Entropía máxima recomendada: 128 bits (segura para la mayoría de usos). Nivel actual: ${entropy >= 128 ? '<span style="color:#86EFAC;">Excelente</span>' : entropy >= 80 ? '<span style="color:#FDE047;">Buena</span>' : entropy >= 50 ? '<span style="color:#FDBA74;">Regular</span>' : '<span style="color:#FCA5A5;">Baja</span>'}
      </div>`;

    const suggestions = [];
    if (pwd.length < 12) suggestions.push('Aumenta la longitud a al menos 12 caracteres (idealmente 16+).');
    if (!hasUpper) suggestions.push('Añade letras mayúsculas (A-Z).');
    if (!hasLower) suggestions.push('Añade letras minúsculas (a-z).');
    if (!hasNumbers) suggestions.push('Añade números (0-9).');
    if (!hasSymbols) suggestions.push('Añade símbolos (!@#$%^&*).');
    if (typesCount < 3) suggestions.push('Mezcla al menos 3 tipos diferentes de caracteres.');
    if (COMMON_PASSWORDS.some(p => lowerPwd.includes(p))) suggestions.push('¡Evita contraseñas comunes como "password", "123456", etc.!');
    if (KEYBOARD_PATTERNS.some(p => lowerPwd.includes(p))) suggestions.push('Evita patrones de teclado como "qwerty" o "asdfgh".');
    if (/(.)\1{2,}/.test(pwd)) suggestions.push('Evita caracteres repetidos consecutivos (ej: "aaa", "111").');
    if (/^[a-zA-Z]+$/.test(pwd)) suggestions.push('Incluye números y símbolos para mayor complejidad.');
    if (/^[0-9]+$/.test(pwd)) suggestions.push('Una contraseña solo numérica es muy fácil de adivinar.');
    if (/[A-Z]{3,}/.test(pwd)) suggestions.push('Evita secuencias de solo mayúsculas.');
    if (/^[A-Z][a-z]+[0-9]+$/.test(pwd)) suggestions.push('Evita el patrón "Capital + minúsculas + números" que es muy predecible.');
    if (suggestions.length === 0) suggestions.push('¡Excelente! Tu contraseña tiene una buena fortaleza.');

    suggestionsEl.innerHTML = suggestions.map(s => `<div style="padding:4px 0;color:#A1A1AA;">• ${s}</div>`).join('');

    console.log('Password Strength Analyzer initialized');
  }

  analyzePassword();
  console.log('Password Strength Analyzer initialized');
}
