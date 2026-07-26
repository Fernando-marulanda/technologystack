/**
 * json-formatter.js
 * Parseador, validador y minificador de JSON.
 */

export function init() {
  const input = document.getElementById('json-input');
  const output = document.getElementById('json-output');
  const btnFormat = document.getElementById('btn-json-format');
  const btnMinify = document.getElementById('btn-json-minify');
  const btnClear = document.getElementById('btn-json-clear');
  const btnCopy = document.getElementById('btn-json-copy');
  const statusBadge = document.getElementById('json-status');

  function setStatus(isValid, msg) {
    statusBadge.textContent = msg;
    statusBadge.className = `badge ml-2 ${isValid ? 'badge-primary' : ''}`;
    if(!isValid) {
      statusBadge.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
      statusBadge.style.color = 'var(--color-error)';
      statusBadge.style.borderColor = 'rgba(239, 68, 68, 0.2)';
    } else {
      statusBadge.style = ''; // Reset inline styles
    }
    statusBadge.classList.remove('hidden');
  }

  function processJSON(minify = false) {
    const raw = input.value.trim();
    if (!raw) {
      output.value = '';
      statusBadge.classList.add('hidden');
      return;
    }

    try {
      const parsed = JSON.parse(raw);
      output.value = minify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2);
      input.classList.remove('is-invalid');
      output.classList.remove('is-invalid');
      setStatus(true, 'Válido');
    } catch (e) {
      output.value = `Error de validación:\n${e.message}`;
      input.classList.add('is-invalid');
      output.classList.add('is-invalid');
      setStatus(false, 'Inválido');
    }
  }

  if(btnFormat) btnFormat.addEventListener('click', () => processJSON(false));
  if(btnMinify) btnMinify.addEventListener('click', () => processJSON(true));
  
  if(btnClear) {
    btnClear.addEventListener('click', () => {
      input.value = '';
      output.value = '';
      input.classList.remove('is-invalid');
      output.classList.remove('is-invalid');
      statusBadge.classList.add('hidden');
    });
  }

  if(btnCopy) {
    btnCopy.addEventListener('click', async () => {
      if(!output.value || output.classList.contains('is-invalid')) return;
      await navigator.clipboard.writeText(output.value);
      btnCopy.textContent = '¡Copiado!';
      setTimeout(() => btnCopy.textContent = 'Copiar Salida', 2000);
    });
  }
}
