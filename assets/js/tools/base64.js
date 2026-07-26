/**
 * base64.js
 * Lógica para codificar y decodificar en Base64 con soporte UTF-8.
 */

export function init() {
  const input = document.getElementById('b64-input');
  const output = document.getElementById('b64-output');
  const btnEncode = document.getElementById('btn-encode');
  const btnDecode = document.getElementById('btn-decode');
  const btnCopy = document.getElementById('btn-copy-b64');

  // Funciones seguras para UTF-8 usando TextEncoder/Decoder
  function encodeBase64(str) {
    const bytes = new TextEncoder().encode(str);
    const binString = String.fromCodePoint(...bytes);
    return btoa(binString);
  }

  function decodeBase64(b64) {
    const binString = atob(b64);
    const bytes = Uint8Array.from(binString, (m) => m.codePointAt(0));
    return new TextDecoder().decode(bytes);
  }

  if(btnEncode) {
    btnEncode.addEventListener('click', () => {
      try {
        output.value = encodeBase64(input.value);
        output.classList.remove('is-invalid');
      } catch (e) {
        output.value = 'Error: Entrada no válida para codificar.';
        output.classList.add('is-invalid');
      }
    });
  }

  if(btnDecode) {
    btnDecode.addEventListener('click', () => {
      try {
        // Limpiar espacios y saltos de línea comunes al pegar Base64
        const cleanB64 = input.value.replace(/\s+/g, '');
        output.value = decodeBase64(cleanB64);
        output.classList.remove('is-invalid');
      } catch (e) {
        output.value = 'Error: La entrada no es un Base64 válido.';
        output.classList.add('is-invalid');
      }
    });
  }

  if(btnCopy) {
    btnCopy.addEventListener('click', async () => {
      if(!output.value || output.classList.contains('is-invalid')) return;
      await navigator.clipboard.writeText(output.value);
      btnCopy.textContent = '¡Copiado!';
      setTimeout(() => btnCopy.textContent = 'Copiar', 2000);
    });
  }
}
