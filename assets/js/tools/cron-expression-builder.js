/** cron-expression-builder.js */
export function init() {
  let fields = [
    { id: 'minute', label: 'Minuto', value: '*', range: [0, 59] },
    { id: 'hour', label: 'Hora', value: '*', range: [0, 23] },
    { id: 'day', label: 'Día del Mes', value: '*', range: [1, 31] },
    { id: 'month', label: 'Mes', value: '*', range: [1, 12] },
    { id: 'weekday', label: 'Día de Semana', value: '*', range: [0, 7] }
  ];

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Cron Expression Builder</h1><p>Construye expresiones cron con explicación visual.</p></header>
    <div class="glass-panel p-6 max-w-4xl mx-auto">
      <div class="glass-panel p-4 mb-6" style="text-align:center;">
        <label class="form-label mb-2" style="margin-bottom:8px;">Expresión Cron</label>
        <div id="ce-expression" style="font-size:1.8rem;font-family:var(--font-family-mono);color:var(--color-primary);letter-spacing:2px;">* * * * *</div>
      </div>

      <div id="ce-desc" class="glass-panel p-4 mb-6 text-center" style="color:var(--color-secondary);font-size:1rem;min-height:48px;"></div>

      <div class="grid gap-3 sm:grid-cols-5 mb-6" id="ce-fields">
        ${fields.map(f => `
          <div class="form-group text-center">
            <label class="form-label">${f.label}<br><small style="color:var(--color-text-muted);">${f.range[0]}-${f.range[1]}</small></label>
            <input class="form-control" id="ce-${f.id}" value="*" style="font-family:var(--font-family-mono);text-align:center;" oninput="ceUpdateField('${f.id}',this.value)">
            <div class="flex gap-1 justify-center mt-2">
              <button class="btn btn-sm btn-outline" onclick="ceSetField('${f.id}','*')" title="Todos">*</button>
              <button class="btn btn-sm btn-outline" onclick="ceShowPicker('${f.id}')" title="Seleccionar">☰</button>
            </div>
          </div>`).join('')}
      </div>

      <div class="form-group mb-6">
        <label class="form-label">Atajos Rápidos</label>
        <div class="flex flex-wrap gap-2">
          ${[
            ['Cada minuto', '* * * * *'],
            ['Cada 5 min', '*/5 * * * *'],
            ['Cada hora', '0 * * * *'],
            ['Cada 6 horas', '0 */6 * * *'],
            ['Diario a medianoche', '0 0 * * *'],
            ['Diario a las 9am', '0 9 * * *'],
            ['Lunes a viernes 9am', '0 9 * * 1-5'],
            ['Semanal (Domingo)', '0 0 * * 0'],
            ['Mensual (día 1)', '0 0 1 * *'],
            ['Anual (1 enero)', '0 0 1 1 *']
          ].map(([name, expr]) => `<button class="btn btn-sm btn-outline" onclick="ceSetAll('${expr}')">${name}</button>`).join('')}
        </div>
      </div>

      <div id="ce-picker" class="glass-panel p-4 mb-6" style="display:none;">
        <div class="flex justify-between items-center mb-3">
          <span class="form-label" id="ce-picker-title">Seleccionar valores</span>
          <button class="btn btn-sm btn-outline" onclick="ceClosePicker()">Cerrar</button>
        </div>
        <div id="ce-picker-body"></div>
      </div>

      <div class="mb-6">
        <label class="form-label">Próximas 10 ejecuciones</label>
        <div id="ce-next-runs" class="glass-panel p-4"></div>
      </div>

      <button class="btn btn-secondary" onclick="ceCopy()">Copiar Expresión</button>
    </div>`;

  console.log('Cron Expression Builder initialized');

  window.ceUpdateField = function(id, val) {
    const f = fields.find(f => f.id === id);
    if (f) f.value = val;
    ceRefresh();
  };

  window.ceSetField = function(id, val) {
    document.getElementById(`ce-${id}`).value = val;
    const f = fields.find(f => f.id === id);
    if (f) f.value = val;
    ceRefresh();
  };

  window.ceSetAll = function(expr) {
    const parts = expr.split(' ');
    fields.forEach((f, i) => {
      if (parts[i] !== undefined) {
        f.value = parts[i];
        document.getElementById(`ce-${f.id}`).value = parts[i];
      }
    });
    ceRefresh();
  };

  window.ceShowPicker = function(id) {
    const picker = document.getElementById('ce-picker');
    const body = document.getElementById('ce-picker-body');
    const title = document.getElementById('ce-picker-title');
    const f = fields.find(f => f.id === id);
    if (!f) return;

    picker.style.display = 'block';
    title.textContent = `Seleccionar ${f.label}`;

    let html = '<div class="flex flex-wrap gap-2 mb-3">';
    for (let i = f.range[0]; i <= f.range[1]; i++) {
      const currentValues = f.value.split(',').includes(String(i));
      html += `<button class="btn btn-sm ${currentValues ? 'btn-primary' : 'btn-outline'}" onclick="ceTogglePickerValue('${id}',${i})" style="min-width:40px;">${i}</button>`;
    }
    html += '</div>';
    html += '<div class="flex gap-2">';
    html += `<button class="btn btn-sm btn-outline" onclick="cePickerPreset('${id}','*')">Todos (*)</button>`;
    html += `<button class="btn btn-sm btn-outline" onclick="cePickerPreset('${id}','0-30')">Primera mitad (0-30)</button>`;
    html += `<button class="btn btn-sm btn-outline" onclick="cePickerPreset('${id}','30-59')">Segunda mitad (30-59)</button>`;
    html += `<button class="btn btn-sm btn-outline" onclick="cePickerPreset('${id}','*/5')">Cada 5 (*/5)</button>`;
    html += `<button class="btn btn-sm btn-outline" onclick="cePickerPreset('${id}','*/10')">Cada 10 (*/10)</button>`;
    html += '</div>';
    body.innerHTML = html;
  };

  window.ceClosePicker = function() {
    document.getElementById('ce-picker').style.display = 'none';
  };

  window.ceTogglePickerValue = function(id, val) {
    const f = fields.find(f => f.id === id);
    if (!f) return;
    let parts = f.value === '*' ? [] : f.value.split(',').map(Number).filter(n => !isNaN(n));
    const idx = parts.indexOf(val);
    if (idx >= 0) {
      parts.splice(idx, 1);
    } else {
      parts.push(val);
      parts.sort((a, b) => a - b);
    }
    f.value = parts.length ? parts.join(',') : '*';
    document.getElementById(`ce-${id}`).value = f.value;
    ceShowPicker(id);
    ceRefresh();
  };

  window.cePickerPreset = function(id, val) {
    const f = fields.find(f => f.id === id);
    if (f) f.value = val;
    document.getElementById(`ce-${id}`).value = val;
    ceShowPicker(id);
    ceRefresh();
  };

  window.ceRefresh = function() {
    const expr = fields.map(f => f.value).join(' ');
    document.getElementById('ce-expression').textContent = expr;
    document.getElementById('ce-desc').textContent = ceDescribe(fields);
    ceShowNextRuns();
  };

  window.ceCopy = async function() {
    const text = document.getElementById('ce-expression').textContent;
    if (text) await navigator.clipboard.writeText(text);
  };

  function ceDescribe(fields) {
    const [min, hour, dom, mon, dow] = fields.map(f => f.value);
    const parts = [];

    if (dom !== '*' && mon !== '*' && dow !== '*') {
      parts.push(`El día ${dom} del mes ${mon} y día de semana ${dow}`);
    } else if (dom !== '*' && mon !== '*') {
      parts.push(`El día ${dom} del mes ${mon}`);
    } else if (dom !== '*' && dow !== '*') {
      parts.push(`El día ${dom} del mes, día de semana ${dow}`);
    } else if (mon !== '*') {
      parts.push(`El mes ${mon}`);
    } else if (dow !== '*') {
      const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
      if (dow.includes('-')) {
        const [a, b] = dow.split('-');
        parts.push(`De ${dayNames[a] || a} a ${dayNames[b] || b}`);
      } else {
        parts.push(`Cada ${dayNames[dow] || dow}`);
      }
    } else {
      parts.push('Todos los días');
    }

    if (hour !== '*') {
      if (hour.includes('/')) {
        parts.push(`cada ${hour.split('/')[1]} horas`);
      } else if (hour.includes('-')) {
        const [a, b] = hour.split('-');
        parts.push(`entre las ${a}:00 y ${b}:00`);
      } else {
        parts.push(`a las ${hour.padStart(2, '0')}:00`);
      }
    } else {
      parts.push('a cada hora');
    }

    if (min !== '*') {
      if (min.includes('/')) {
        parts.push(`cada ${min.split('/')[1]} minutos`);
      } else if (min.includes('-')) {
        const [a, b] = min.split('-');
        parts.push(`desde el minuto ${a} hasta el ${b}`);
      } else {
        parts.push(`en el minuto ${min.padStart(2, '0')}`);
      }
    } else {
      parts.push('en cada minuto');
    }

    return parts.join(', ') + '.';
  }

  function ceShowNextRuns() {
    const container = document.getElementById('ce-next-runs');
    const [minExpr, hourExpr, domExpr, monExpr, dowExpr] = fields.map(f => f.value);
    const runs = [];
    const now = new Date();
    const candidate = new Date(now);
    candidate.setSeconds(0);
    candidate.setMilliseconds(0);
    candidate.setMinutes(candidate.getMinutes() + 1);

    let attempts = 0;
    while (runs.length < 10 && attempts < 525960) {
      attempts++;
      if (ceMatches(candidate, minExpr, hourExpr, domExpr, monExpr, dowExpr)) {
        runs.push(new Date(candidate));
      }
      candidate.setMinutes(candidate.getMinutes() + 1);
    }

    if (!runs.length) {
      container.innerHTML = '<p class="text-muted">No se encontraron próximas ejecuciones.</p>';
      return;
    }

    container.innerHTML = runs.map((r, i) => {
      const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
      return `<div style="padding:6px 0;${i < runs.length - 1 ? 'border-bottom:1px solid var(--color-border);' : ''}">${r.toLocaleDateString('es-ES', opts)}</div>`;
    }).join('');
  }

  function ceMatches(date, minExpr, hourExpr, domExpr, monExpr, dowExpr) {
    return ceFieldMatch(date.getMinutes(), minExpr, 0, 59) &&
           ceFieldMatch(date.getHours(), hourExpr, 0, 23) &&
           ceFieldMatch(date.getDate(), domExpr, 1, 31) &&
           ceFieldMatch(date.getMonth() + 1, monExpr, 1, 12) &&
           ceFieldMatch(date.getDay(), dowExpr, 0, 7);
  }

  function ceFieldMatch(val, expr, min, max) {
    if (expr === '*') return true;
    if (expr.includes('/')) {
      const parts = expr.split('/');
      const base = parts[0] === '*' ? min : parseInt(parts[0]);
      const step = parseInt(parts[1]);
      return (val - base) % step === 0 && val >= base;
    }
    return expr.split(',').some(part => {
      if (part.includes('-')) {
        const [a, b] = part.split('-').map(Number);
        return val >= a && val <= b;
      }
      return parseInt(part) === val;
    });
  }

  ceRefresh();
}
