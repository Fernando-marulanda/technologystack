/**
 * cron-expression-parser.js
 * Analiza expresiones cron y muestra cuándo se ejecutan.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Cron Expression Parser</h1><p>Analiza expresiones cron y muestra cuándo se ejecutan.</p></header>
    <div class="grid gap-6 lg:grid-cols-2 max-w-5xl mx-auto">
      <div class="glass-panel p-6">
        <div class="form-group mb-4">
          <label class="form-label">Expresión Cron</label>
          <div class="flex gap-2">
            <input id="cep-input" class="form-control" style="font-family:var(--font-family-mono);font-size:1.1rem;flex:1;" value="0 9 * * 1-5" placeholder="min hour dom month dow" oninput="cepParse()">
            <button class="btn btn-primary" onclick="cepParse()">Analizar</button>
          </div>
        </div>
        <div class="grid gap-3 grid-cols-5 text-center mb-4">
          <div>
            <div style="font-size:0.75rem;color:var(--color-text-muted);">Minuto</div>
            <div class="badge" id="cep-f0" style="font-family:var(--font-family-mono);">0</div>
          </div>
          <div>
            <div style="font-size:0.75rem;color:var(--color-text-muted);">Hora</div>
            <div class="badge" id="cep-f1" style="font-family:var(--font-family-mono);">9</div>
          </div>
          <div>
            <div style="font-size:0.75rem;color:var(--color-text-muted);">Día Mes</div>
            <div class="badge" id="cep-f2" style="font-family:var(--font-family-mono);">*</div>
          </div>
          <div>
            <div style="font-size:0.75rem;color:var(--color-text-muted);">Mes</div>
            <div class="badge" id="cep-f3" style="font-family:var(--font-family-mono);">*</div>
          </div>
          <div>
            <div style="font-size:0.75rem;color:var(--color-text-muted);">Día Semana</div>
            <div class="badge" id="cep-f4" style="font-family:var(--font-family-mono);">1-5</div>
          </div>
        </div>
        <div class="form-group mb-4">
          <div id="cep-explanation" class="glass-panel p-4" style="font-size:0.95rem;line-height:1.6;"></div>
        </div>
        <div id="cep-error" style="color:var(--color-error);font-size:0.9rem;margin-bottom:1rem;display:none;"></div>
        <h3 class="form-label mb-2">Presets Rápidos</h3>
        <div class="flex flex-wrap gap-2">
          ${[
            ['Cada minuto','* * * * *'],
            ['Cada hora','0 * * * *'],
            ['Diario 9am','0 9 * * *'],
            ['Lunes a Viernes 9am','0 9 * * 1-5'],
            ['Semanal dom 00:00','0 0 * * 0'],
            ['Mensual día 1','0 0 1 * *'],
            ['Anual enero 1','0 0 1 1 *'],
            ['Cada 15 min','*/15 * * * *'],
            ['Cada 6 horas','0 */6 * * *'],
            ['Lunes y Jueves','0 0 * * 1,4']
          ].map(([n,c]) => `<button class="btn btn-sm btn-outline" onclick="cepSet('${c}')" title="${c}">${n}</button>`).join('')}
        </div>
      </div>
      <div class="glass-panel p-6">
        <h2 class="form-label mb-4">Próximas 20 Ejecuciones</h2>
        <div id="cep-next-list" style="font-family:var(--font-family-mono);font-size:13px;max-height:50vh;overflow-y:auto;"></div>
      </div>
      <div class="glass-panel p-6 lg:col-span-2">
        <h2 class="form-label mb-4">Referencia de Campos</h2>
        <div class="grid gap-4 sm:grid-cols-5" style="font-size:0.85rem;">
          <div class="glass-panel p-3">
            <div class="badge mb-2">Minuto</div>
            <div style="color:var(--color-text-muted);">Rango: 0-59</div>
            <div style="color:var(--color-text-muted);">* = cada minuto</div>
            <div style="color:var(--color-text-muted);">*/5 = cada 5 min</div>
          </div>
          <div class="glass-panel p-3">
            <div class="badge mb-2">Hora</div>
            <div style="color:var(--color-text-muted);">Rango: 0-23</div>
            <div style="color:var(--color-text-muted);">* = cada hora</div>
            <div style="color:var(--color-text-muted);">10,14 = 10am y 2pm</div>
          </div>
          <div class="glass-panel p-3">
            <div class="badge mb-2">Día del Mes</div>
            <div style="color:var(--color-text-muted);">Rango: 1-31</div>
            <div style="color:var(--color-text-muted);">* = cada día</div>
            <div style="color:var(--color-text-muted);">1,15 = día 1 y 15</div>
          </div>
          <div class="glass-panel p-3">
            <div class="badge mb-2">Mes</div>
            <div style="color:var(--color-text-muted);">Rango: 1-12</div>
            <div style="color:var(--color-text-muted);">* = cada mes</div>
            <div style="color:var(--color-text-muted);">1,7 = enero y julio</div>
          </div>
          <div class="glass-panel p-3">
            <div class="badge mb-2">Día de Semana</div>
            <div style="color:var(--color-text-muted);">Rango: 0-7 (0=dom)</div>
            <div style="color:var(--color-text-muted);">1-5 = lunes a viernes</div>
            <div style="color:var(--color-text-muted);">0,6 = fines de semana</div>
          </div>
        </div>
      </div>
    </div>`;

  console.log('Cron Expression Parser initialized');

  window.cepSet = function(expr) {
    document.getElementById('cep-input').value = expr;
    cepParse();
  };

  window.cepParse = function() {
    const input = document.getElementById('cep-input').value.trim();
    const fields = input.split(/\s+/);
    const errorEl = document.getElementById('cep-error');
    const explanationEl = document.getElementById('cep-explanation');
    const nextList = document.getElementById('cep-next-list');

    for (let i = 0; i < 5; i++) {
      const el = document.getElementById('cep-f' + i);
      if (el) el.textContent = fields[i] || '?';
    }

    if (fields.length !== 5) {
      errorEl.style.display = 'block';
      errorEl.textContent = 'Error: Se esperan exactamente 5 campos (min hour dom month dow).';
      explanationEl.innerHTML = '';
      nextList.innerHTML = '';
      return;
    }

    const ranges = [
      { min: 0, max: 59, name: 'minuto' },
      { min: 0, max: 23, name: 'hora' },
      { min: 1, max: 31, name: 'día del mes' },
      { min: 1, max: 12, name: 'mes' },
      { min: 0, max: 7, name: 'día de semana' }
    ];

    for (let i = 0; i < 5; i++) {
      const err = validateField(fields[i], ranges[i]);
      if (err) {
        errorEl.style.display = 'block';
        errorEl.textContent = `Error en campo ${ranges[i].name}: ${err}`;
        explanationEl.innerHTML = '';
        nextList.innerHTML = '';
        return;
      }
    }

    errorEl.style.display = 'none';
    explanationEl.innerHTML = describeCron(fields);
    const nextRuns = getNextRuns(fields, 20);
    nextList.innerHTML = nextRuns.map(r =>
      `<div style="padding:4px 0;border-bottom:1px solid var(--color-border);">${r}</div>`
    ).join('');
  };

  function validateField(field, range) {
    if (field === '*') return null;
    const parts = field.split(',');
    for (const part of parts) {
      if (part.includes('/')) {
        const [base, step] = part.split('/');
        if (base !== '*') {
          const b = parseInt(base);
          if (isNaN(b) || b < range.min || b > range.max) return `Valor ${base} fuera de rango (${range.min}-${range.max})`;
        }
        const s = parseInt(step);
        if (isNaN(s) || s <= 0) return `Step inválido: ${step}`;
      } else if (part.includes('-')) {
        const [a, b] = part.split('-').map(Number);
        if (isNaN(a) || isNaN(b) || a < range.min || b > range.max || a > b) return `Rango inválido: ${part}`;
      } else {
        const v = parseInt(part);
        if (isNaN(v) || v < range.min || v > range.max) return `Valor ${part} fuera de rango (${range.min}-${range.max})`;
      }
    }
    return null;
  }

  function expandField(field, min, max) {
    if (field === '*') return Array.from({ length: max - min + 1 }, (_, i) => i + min);
    const values = new Set();
    const parts = field.split(',');
    for (const part of parts) {
      if (part.includes('/')) {
        const [base, step] = part.split('/');
        const b = base === '*' ? min : parseInt(base);
        const s = parseInt(step);
        for (let i = b; i <= max; i += s) values.add(i);
      } else if (part.includes('-')) {
        const [a, b] = part.split('-').map(Number);
        for (let i = a; i <= b; i++) values.add(i);
      } else {
        values.add(parseInt(part));
      }
    }
    return [...values].sort((a, b) => a - b);
  }

  function describeCron(fields) {
    const [minF, hourF, domF, monF, dowF] = fields;
    let desc = '<strong>Esta expresión se ejecuta cuando:</strong><br><br>';

    if (minF !== '*') desc += `<strong>Minuto(s):</strong> ${minF}<br>`;
    else desc += '<strong>Minuto:</strong> Cada minuto<br>';

    if (hourF !== '*') desc += `<strong>Hora(s):</strong> ${hourF}<br>`;
    else desc += '<strong>Hora:</strong> Cada hora<br>';

    if (domF !== '*') desc += `<strong>Día del mes:</strong> ${domF}<br>`;
    else desc += '<strong>Día del mes:</strong> Cada día<br>';

    if (monF !== '*') desc += `<strong>Mes(es):</strong> ${monF}<br>`;
    else desc += '<strong>Mes:</strong> Cada mes<br>';

    if (dowF !== '*') {
      const dayNames = { 0: 'Domingo', 1: 'Lunes', 2: 'Martes', 3: 'Miércoles', 4: 'Jueves', 5: 'Viernes', 6: 'Sábado', 7: 'Domingo' };
      const days = dowF.split(',').flatMap(p => {
        if (p.includes('-')) {
          const [a, b] = p.split('-').map(Number);
          return Array.from({ length: b - a + 1 }, (_, i) => a + i);
        }
        return [parseInt(p)];
      });
      desc += `<strong>Día de semana:</strong> ${days.map(d => dayNames[d] || d).join(', ')}<br>`;
    } else {
      desc += '<strong>Día de semana:</strong> Cada día<br>';
    }

    return desc;
  }

  function getNextRuns(fields, count) {
    const [minF, hourF, domF, monF, dowF] = fields;
    const mins = expandField(minF, 0, 59);
    const hours = expandField(hourF, 0, 23);
    const doms = expandField(domF, 1, 31);
    const mons = expandField(monF, 1, 12);
    const dows = expandField(dowF, 0, 7).map(d => d === 7 ? 0 : d);

    const runs = [];
    const now = new Date();
    const start = new Date(now);
    start.setSeconds(0);
    start.setMilliseconds(0);
    start.setMinutes(start.getMinutes() + 1);

    const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

    let cur = new Date(start);
    let safety = 0;

    while (runs.length < count && safety < 100000) {
      safety++;
      const m = cur.getMonth() + 1;
      const d = cur.getDate();
      const dow = cur.getDay();

      if (!mons.includes(m)) {
        cur.setDate(1);
        cur.setMonth(cur.getMonth() + 1);
        cur.setHours(0, 0, 0, 0);
        continue;
      }

      if (!doms.includes(d)) {
        cur.setDate(cur.getDate() + 1);
        cur.setHours(0, 0, 0, 0);
        continue;
      }

      if (!dows.includes(dow)) {
        cur.setDate(cur.getDate() + 1);
        cur.setHours(0, 0, 0, 0);
        continue;
      }

      if (hours.includes(cur.getHours()) && mins.includes(cur.getMinutes())) {
        const dateStr = `${dayNames[cur.getDay()]} ${d} ${monthNames[cur.getMonth()]} ${cur.getFullYear()} ${String(cur.getHours()).padStart(2, '0')}:${String(cur.getMinutes()).padStart(2, '0')}`;
        runs.push(dateStr);
      }

      cur.setMinutes(cur.getMinutes() + 1);
    }

    return runs;
  }

  cepParse();
}