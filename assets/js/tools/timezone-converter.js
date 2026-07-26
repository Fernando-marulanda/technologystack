/**
 * timezone-converter.js
 * Convierte horas entre diferentes zonas horarias.
 */
export function init() {
  const timezones = [
    { tz: 'America/New_York', label: 'Nueva York (EST/EDT)', offset: -5 },
    { tz: 'America/Chicago', label: 'Chicago (CST/CDT)', offset: -6 },
    { tz: 'America/Denver', label: 'Denver (MST/MDT)', offset: -7 },
    { tz: 'America/Los_Angeles', label: 'Los Ángeles (PST/PDT)', offset: -8 },
    { tz: 'America/Sao_Paulo', label: 'São Paulo (BRT)', offset: -3 },
    { tz: 'Europe/Madrid', label: 'Madrid (CET/CEST)', offset: 1 },
    { tz: 'Europe/London', label: 'Londres (GMT/BST)', offset: 0 },
    { tz: 'Europe/Paris', label: 'París (CET/CEST)', offset: 1 },
    { tz: 'Europe/Berlin', label: 'Berlín (CET/CEST)', offset: 1 },
    { tz: 'Europe/Moscow', label: 'Moscú (MSK)', offset: 3 },
    { tz: 'Asia/Dubai', label: 'Dubái (GST)', offset: 4 },
    { tz: 'Asia/Kolkata', label: 'Mumbai (IST)', offset: 5.5 },
    { tz: 'Asia/Shanghai', label: 'Shanghái (CST)', offset: 8 },
    { tz: 'Asia/Tokyo', label: 'Tokio (JST)', offset: 9 },
    { tz: 'Asia/Seoul', label: 'Seúl (KST)', offset: 9 },
    { tz: 'Australia/Sydney', label: 'Sídney (AEST)', offset: 10 },
    { tz: 'Pacific/Auckland', label: 'Auckland (NZST)', offset: 12 }
  ];

  const presets = [
    { label: 'Americas', zones: ['America/New_York', 'America/Chicago', 'America/Los_Angeles', 'America/Sao_Paulo'] },
    { label: 'Europa', zones: ['Europe/Madrid', 'Europe/London', 'Europe/Paris', 'Europe/Berlin', 'Europe/Moscow'] },
    { label: 'Asia', zones: ['Asia/Dubai', 'Asia/Kolkata', 'Asia/Shanghai', 'Asia/Tokyo', 'Asia/Seoul'] },
    { label: 'Global', zones: ['America/New_York', 'Europe/London', 'Asia/Tokyo', 'Australia/Sydney', 'Pacific/Auckland'] }
  ];

  let selectedZones = ['America/New_York', 'Europe/Madrid', 'Asia/Tokyo', 'Australia/Sydney'];
  let intervalId = null;

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Timezone Converter</h1><p>Convierte horas entre diferentes zonas horarias.</p></header>
    <div class="glass-panel p-6 max-w-4xl mx-auto">
      <div class="grid gap-4 sm:grid-cols-2 mb-6">
        <div class="form-group">
          <label class="form-label">Hora de Origen</label>
          <input type="time" id="tzc-time" class="form-control" value="${new Date().toTimeString().slice(0,5)}" oninput="tzcUpdate()">
        </div>
        <div class="form-group">
          <label class="form-label">Fecha</label>
          <input type="date" id="tzc-date" class="form-control" value="${new Date().toISOString().slice(0,10)}" oninput="tzcUpdate()">
        </div>
      </div>
      <div class="form-group mb-4">
        <label class="form-label">Zona de Origen</label>
        <select id="tzc-source" class="form-control" onchange="tzcUpdate()">
          ${timezones.map(z => `<option value="${z.tz}" ${z.tz==='Europe/Madrid'?'selected':''}>${z.label}</option>`).join('')}
        </select>
      </div>
      <div class="form-group mb-4">
        <label class="form-label">Presets de Zonas</label>
        <div class="flex flex-wrap gap-2">
          ${presets.map(p => `<button class="btn btn-sm btn-outline" onclick="tzcPreset('${p.zones.join(',')}')">${p.label}</button>`).join('')}
        </div>
      </div>
      <div class="form-group mb-4">
        <label class="form-label">Agregar Zona Objetivo</label>
        <div class="flex gap-2">
          <select id="tzc-add-zone" class="form-control" style="flex:1;">
            ${timezones.map(z => `<option value="${z.tz}">${z.label}</option>`).join('')}
          </select>
          <button class="btn btn-sm btn-primary" onclick="tzcAddZone()">Agregar</button>
        </div>
      </div>
      <div id="tzc-results" class="grid gap-3"></div>
    </div>`;

  let timer = setInterval(() => {
    const now = new Date();
    const timeInput = document.getElementById('tzc-time');
    const dateInput = document.getElementById('tzc-date');
    if (timeInput && dateInput) {
      timeInput.value = now.toTimeString().slice(0,5);
      dateInput.value = now.toISOString().slice(0,10);
      tzcUpdate();
    }
  }, 1000);

  console.log('Timezone Converter initialized');

  window.tzcUpdate = function() {
    const timeVal = document.getElementById('tzc-time').value;
    const dateVal = document.getElementById('tzc-date').value;
    const sourceTz = document.getElementById('tzc-source').value;

    if (!timeVal || !dateVal) return;

    const [hours, minutes] = timeVal.split(':').map(Number);
    const baseDate = new Date(dateVal + 'T00:00:00');

    const sourceOffset = getTimezoneOffset(sourceTz, baseDate);
    const sourceDate = new Date(baseDate.getTime() + (hours * 60 + minutes - sourceOffset) * 60000);

    const container = document.getElementById('tzc-results');
    if (!container) return;

    let html = '';
    selectedZones.forEach(zone => {
      const tzInfo = timezones.find(z => z.tz === zone);
      const offset = getTimezoneOffset(zone, sourceDate);
      const diff = offset - sourceOffset;
      const targetDate = new Date(sourceDate.getTime() + diff * 60000);
      const targetH = targetDate.getUTCHours();
      const targetM = targetDate.getUTCMinutes();
      const timeStr = `${String(targetH).padStart(2,'0')}:${String(targetM).padStart(2,'0')}`;
      const offsetH = Math.abs(offset);
      const offsetSign = offset >= 0 ? '+' : '-';
      const offsetStr = `${offsetSign}${Math.floor(offsetH)}:${String(Math.round((offsetH % 1) * 60)).padStart(2,'0')}`;
      const diffStr = diff === 0 ? '(mismo horario)' : diff > 0 ? `(+${diff}h)` : `(${diff}h)`;
      const isSource = zone === sourceTz;

      html += `
        <div class="glass-panel p-4" style="border-left:3px solid ${isSource ? 'var(--color-primary)' : 'var(--color-border)'};">
          <div class="flex justify-between items-center">
            <div>
              <div style="font-size:0.85rem;color:var(--color-text-muted);">${tzInfo ? tzInfo.label : zone} <span class="badge">UTC${offsetStr}</span></div>
              <div style="font-size:1.8rem;font-family:var(--font-family-mono);font-weight:bold;">${timeStr}</div>
            </div>
            <div class="text-right">
              <div style="font-size:0.85rem;color:var(--color-text-muted);">${diffStr}</div>
              ${!isSource ? `<button class="btn btn-sm btn-outline" onclick="tzcRemoveZone('${zone}')" title="Quitar">✕</button>` : '<span class="badge">Origen</span>'}
            </div>
          </div>
        </div>`;
    });

    container.innerHTML = html;
  };

  function getTimezoneOffset(tz, date) {
    try {
      const str = date.toLocaleString('en-US', { timeZone: tz, timeZoneName: 'shortOffset' });
      const match = str.match(/GMT([+-]\d+:?\d*)/);
      if (match) {
        const parts = match[1].split(':');
        return parseInt(parts[0]) * 60 + (parts[1] ? parseInt(parts[1]) : 0);
      }
    } catch (e) {}

    const tzInfo = timezones.find(z => z.tz === tz);
    return tzInfo ? tzInfo.offset * 60 : 0;
  }

  window.tzcPreset = function(zones) {
    selectedZones = zones.split(',');
    tzcUpdate();
  };

  window.tzcAddZone = function() {
    const zone = document.getElementById('tzc-add-zone').value;
    if (!selectedZones.includes(zone)) {
      selectedZones.push(zone);
      tzcUpdate();
    }
  };

  window.tzcRemoveZone = function(zone) {
    selectedZones = selectedZones.filter(z => z !== zone);
    tzcUpdate();
  };

  tzcUpdate();
}