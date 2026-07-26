/**
 * base64-image-encoder.js
 * Convierte imágenes a Base64 y viceversa.
 */
export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">Base64 Image Encoder</h1>
      <p>Convierte imágenes a Base64 y viceversa.</p>
    </header>
    <div class="grid gap-6 lg:grid-cols-2 max-w-5xl mx-auto">
      <div class="glass-panel p-6">
        <h3 style="font-size:16px;font-weight:600;margin-bottom:16px;color:var(--color-text);">Imagen → Base64</h3>
        <div id="b64-drop" class="b64-dropzone" style="border:2px dashed rgba(255,255,255,0.15);border-radius:12px;padding:40px 20px;text-align:center;cursor:pointer;transition:all 0.3s;margin-bottom:16px;">
          <div style="font-size:32px;margin-bottom:8px;">🖼️</div>
          <div style="color:var(--color-text-muted);font-size:14px;">Arrastra una imagen aquí o haz clic para seleccionar</div>
          <div style="color:var(--color-text-muted);font-size:12px;margin-top:4px;">PNG, JPG, GIF, SVG, WebP</div>
        </div>
        <input type="file" id="b64-file-input" accept="image/*" style="display:none;">
        <div id="b64-preview" style="text-align:center;margin-bottom:16px;display:none;">
          <img id="b64-preview-img" style="max-width:100%;max-height:200px;border-radius:8px;border:2px solid rgba(255,255,255,0.1);">
        </div>
        <div id="b64-file-info" style="font-size:12px;color:var(--color-text-muted);margin-bottom:12px;display:none;">
          <span id="b64-filename"></span> · <span id="b64-filesize"></span>
        </div>
        <div class="form-group mb-4">
          <label class="form-label">Base64 Output</label>
          <textarea id="b64-output" class="form-control" rows="6" readonly style="font-family:var(--font-family-mono);font-size:11px;word-break:break-all;"></textarea>
        </div>
        <div class="flex gap-3">
          <button class="btn btn-sm btn-secondary" id="b64-copy">Copiar Base64</button>
          <button class="btn btn-sm btn-outline" id="b64-copy-dataurl">Copiar Data URL</button>
        </div>
      </div>

      <div class="glass-panel p-6">
        <h3 style="font-size:16px;font-weight:600;margin-bottom:16px;color:var(--color-text);">Base64 → Imagen</h3>
        <div class="form-group mb-4">
          <label class="form-label">Pega Base64 aquí</label>
          <textarea id="b64-decode-input" class="form-control" rows="6" placeholder="data:image/png;base64,iVBORw0KGgo..." style="font-family:var(--font-family-mono);font-size:11px;word-break:break-all;"></textarea>
        </div>
        <button class="btn btn-primary w-full mb-4" id="b64-decode-btn">Decodificar</button>
        <div id="b64-decode-preview" style="text-align:center;display:none;">
          <img id="b64-decode-img" style="max-width:100%;max-height:250px;border-radius:8px;border:2px solid rgba(255,255,255,0.1);">
        </div>
        <div id="b64-decode-info" style="font-size:12px;color:var(--color-text-muted);text-align:center;margin-top:12px;display:none;">
          <span id="b64-decode-dimensions"></span>
        </div>
        <button class="btn btn-sm btn-outline w-full mt-4" id="b64-decode-download" style="display:none;">Descargar imagen decodificada</button>
      </div>
    </div>`;

  const dropzone = document.getElementById('b64-drop');
  const fileInput = document.getElementById('b64-file-input');
  const preview = document.getElementById('b64-preview');
  const previewImg = document.getElementById('b64-preview-img');
  const fileInfo = document.getElementById('b64-file-info');
  const filename = document.getElementById('b64-filename');
  const filesize = document.getElementById('b64-filesize');
  const output = document.getElementById('b64-output');
  const copyBtn = document.getElementById('b64-copy');
  const copyDataUrlBtn = document.getElementById('b64-copy-dataurl');
  const decodeInput = document.getElementById('b64-decode-input');
  const decodeBtn = document.getElementById('b64-decode-btn');
  const decodePreview = document.getElementById('b64-decode-preview');
  const decodeImg = document.getElementById('b64-decode-img');
  const decodeInfo = document.getElementById('b64-decode-info');
  const decodeDimensions = document.getElementById('b64-decode-dimensions');
  const decodeDownloadBtn = document.getElementById('b64-decode-download');

  if (!dropzone || !fileInput) return;

  let currentDataUrl = '';

  function formatSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(2) + ' MB';
  }

  function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      currentDataUrl = e.target.result;
      const base64 = currentDataUrl.split(',')[1];
      previewImg.src = currentDataUrl;
      preview.style.display = 'block';
      output.value = base64;
      fileInfo.style.display = 'block';
      filename.textContent = file.name;
      filesize.textContent = formatSize(file.size);
    };
    reader.readAsDataURL(file);
  }

  dropzone.addEventListener('click', () => fileInput.click());

  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.style.borderColor = '#3B82F6';
    dropzone.style.background = 'rgba(59,130,246,0.1)';
  });

  dropzone.addEventListener('dragleave', () => {
    dropzone.style.borderColor = 'rgba(255,255,255,0.15)';
    dropzone.style.background = '';
  });

  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.style.borderColor = 'rgba(255,255,255,0.15)';
    dropzone.style.background = '';
    const file = e.dataTransfer.files[0];
    handleFile(file);
  });

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    handleFile(file);
  });

  if (copyBtn) copyBtn.addEventListener('click', () => {
    if (output.value) {
      navigator.clipboard.writeText(output.value);
      copyBtn.textContent = '¡Copiado!';
      setTimeout(() => { copyBtn.textContent = 'Copiar Base64'; }, 2000);
    }
  });

  if (copyDataUrlBtn) copyDataUrlBtn.addEventListener('click', () => {
    if (currentDataUrl) {
      navigator.clipboard.writeText(currentDataUrl);
      copyDataUrlBtn.textContent = '¡Copiado!';
      setTimeout(() => { copyDataUrlBtn.textContent = 'Copiar Data URL'; }, 2000);
    }
  });

  if (decodeBtn) decodeBtn.addEventListener('click', () => {
    let val = decodeInput.value.trim();
    if (!val) return;

    if (!val.startsWith('data:')) {
      val = 'data:image/png;base64,' + val;
    }

    const img = new Image();
    img.onload = () => {
      decodeImg.src = val;
      decodePreview.style.display = 'block';
      decodeInfo.style.display = 'block';
      decodeDimensions.textContent = `${img.naturalWidth} × ${img.naturalHeight} px`;
      decodeDownloadBtn.style.display = 'block';
    };
    img.onerror = () => {
      decodeInfo.style.display = 'block';
      decodeDimensions.textContent = 'Error: Base64 inválido o imagen corrupta';
      decodePreview.style.display = 'none';
    };
    img.src = val;
  });

  if (decodeDownloadBtn) decodeDownloadBtn.addEventListener('click', () => {
    const src = decodeImg.src;
    if (!src) return;
    const a = document.createElement('a');
    a.href = src;
    a.download = 'imagen-decodificada.png';
    a.click();
  });

  console.log('Base64 Image Encoder initialized');
}
