/**
 * uuid-generator.js
 * Lógica matemática pura para generar UUIDs.
 */

export function init() {
  console.log("UUID Generator Module initialized");

  const outputSingle = document.getElementById('uuid-output');
  const btnGenV4 = document.getElementById('btn-generate-v4');
  const btnCopy = document.getElementById('btn-copy-uuid');
  
  const inputBulkCount = document.getElementById('uuid-bulk-count');
  const btnGenBulk = document.getElementById('btn-generate-bulk');
  const outputBulk = document.getElementById('uuid-bulk-output');

  // Función Criptográfica segura para V4
  function generateUUIDv4() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    // Fallback matemático seguro
    return ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g, c =>
      (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)
    );
  }

  // Manejadores
  const updateSingleUUID = () => {
    if (outputSingle) outputSingle.value = generateUUIDv4();
  };

  const copyToClipboard = async (text, buttonElement) => {
    try {
      await navigator.clipboard.writeText(text);
      const originalText = buttonElement.innerHTML;
      buttonElement.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><polyline points="20 6 9 17 4 12"/></svg> ¡Copiado!`;
      setTimeout(() => buttonElement.innerHTML = originalText, 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  // Eventos
  if (btnGenV4) btnGenV4.addEventListener('click', updateSingleUUID);
  if (btnCopy) btnCopy.addEventListener('click', () => copyToClipboard(outputSingle.value, btnCopy));

  if (btnGenBulk) {
    btnGenBulk.addEventListener('click', () => {
      let count = parseInt(inputBulkCount.value) || 5;
      if (count > 100) count = 100;
      if (count < 1) count = 1;
      
      const uuids = Array.from({ length: count }, generateUUIDv4);
      outputBulk.value = uuids.join('\n');
    });
  }

  // Generar uno inicial al cargar
  updateSingleUUID();
}
