/** byte-converter.js */
export function init() {
  const UNITS = [
    { name: 'Bytes', short: 'B', factor: 1 },
    { name: 'Kilobytes', short: 'KB', factor: 1024 },
    { name: 'Megabytes', short: 'MB', factor: 1024 ** 2 },
    { name: 'Gigabytes', short: 'GB', factor: 1024 ** 3 },
    { name: 'Terabytes', short: 'TB', factor: 1024 ** 4 },
    { name: 'Petabytes', short: 'PB', factor: 1024 ** 5 }
  ];

  const FILE_REF = [
    { desc: 'Texto plano (1 página)', size: '2 KB' },
    { desc: 'Foto JPEG promedio', size: '2-5 MB' },
    { desc: 'Canción MP3 (4 min)', size: '4 MB' },
    { desc: 'Película HD (1h30)', size: '4-5 GB' },
    { desc: 'Disco duro SSD 512GB', size: '512 GB' },
    { desc: 'Disco duro 2TB', size: '2 TB' }
  ];

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">Byte Converter</h1>
      <p>Convierte entre bytes, kilobytes, megabytes y más.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="grid gap-4 lg:grid-cols-2 mb-4">
        <div class="form-group">
          <label class="form-label">Valor</label>
          <input id="byte-input" type="number" class="form-control" value="1" min="0" step="any" placeholder="Ingresa un valor...">
        </div>
        <div class="form-group">
          <label class="form-label">Unidad de origen</label>
          <select id="byte-from" class="form-control">
            ${UNITS.map((u, i) => `<option value="${i}" ${i === 0 ? 'selected' : ''}>${u.name} (${u.short})</option>`).join('')}
          </select>
        </div>
      </div>
      <button id="btn-convert" class="btn btn-primary mb-6 ripple">Convertir</button>
      <div id="byte-results" class="glass-panel p-4 mb-4" style="min-height:60px;">
        <span style="color:var(--color-text-muted);">Ingresa un valor para ver la conversión.</span>
      </div>
      <div class="glass-panel p-4">
        <h3 style="font-size:0.9rem;" class="mb-3">REFERENCIA DE ARCHIVOS COMUNES</h3>
        <div style="font-size:13px;line-height:2;">
          ${FILE_REF.map(f => `<div class="flex justify-between" style="border-bottom:1px solid rgba(255,255,255,0.06);padding:2px 0;"><span style="color:var(--color-text-muted);">${f.desc}</span><strong>${f.size}</strong></div>`).join('')}
        </div>
      </div>
    </div>`;

  const input = document.getElementById('byte-input');
  const fromSelect = document.getElementById('byte-from');
  const btnConvert = document.getElementById('btn-convert');
  const results = document.getElementById('byte-results');

  function formatNum(n) {
    if (n === 0) return '0';
    if (n < 0.001 && n > 0) return n.toExponential(3);
    if (n < 1) return n.toFixed(6);
    if (n < 1000) return parseFloat(n.toPrecision(10)).toString();
    return parseFloat(n.toPrecision(10)).toLocaleString('es-ES');
  }

  function convert() {
    const val = parseFloat(input.value);
    const fromIdx = parseInt(fromSelect.value);

    if (isNaN(val) || val < 0) {
      results.innerHTML = '<span style="color:#FCA5A5;">Ingresa un valor numérico válido.</span>';
      return;
    }

    const bytes = val * UNITS[fromIdx].factor;
    let html = '<div style="font-size:13px;">';
    html += '<div class="grid gap-2" style="grid-template-columns:1fr 1fr;">';
    for (const unit of UNITS) {
      const converted = bytes / unit.factor;
      const isSource = unit.factor === UNITS[fromIdx].factor;
      const bg = isSource ? 'background:rgba(99,102,241,0.15);padding:6px 10px;border-radius:6px;' : 'padding:6px 10px;';
      html += `<div style="${bg}"><span style="color:var(--color-text-muted);">${unit.name}:</span> <strong>${formatNum(converted)}</strong> ${unit.short}</div>`;
    }
    html += '</div>';
    html += `<div class="mt-3" style="font-size:12px;color:var(--color-text-muted);">
      ${formatNum(bytes)} bytes = ${formatNum(bytes / 1024)} KB = ${formatNum(bytes / (1024**2))} MB
    </div>`;
    html += `<button class="btn btn-sm btn-outline mt-2 ripple" onclick="navigator.clipboard.writeText('${formatNum(bytes)} bytes').then(()=>{})">Copiar en bytes</button>`;
    html += '</div>';
    results.innerHTML = html;
  }

  btnConvert.addEventListener('click', convert);
  input.addEventListener('input', convert);
  fromSelect.addEventListener('change', convert);

  convert();
  console.log('Byte Converter initialized');
}