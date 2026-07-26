/**
 * date-calculator.js
 * Calcula diferencias entre fechas y suma/resta días.
 */
export function init() {
  const today = new Date().toISOString().slice(0, 10);

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Date Calculator</h1><p>Calcula diferencias entre fechas y suma/resta días.</p></header>
    <div class="grid gap-6 lg:grid-cols-2 max-w-4xl mx-auto">
      <div class="glass-panel p-6">
        <h2 class="form-label mb-4">Diferencia entre Fechas</h2>
        <div class="form-group mb-4">
          <label class="form-label">Fecha Inicio</label>
          <input type="date" id="dc-from" class="form-control" value="${today}" oninput="dcDiff()">
        </div>
        <div class="form-group mb-4">
          <label class="form-label">Fecha Fin</label>
          <input type="date" id="dc-to" class="form-control" value="${today}" oninput="dcDiff()">
        </div>
        <div id="dc-diff-results"></div>
      </div>
      <div class="glass-panel p-6">
        <h2 class="form-label mb-4">Sumar / Restar Días</h2>
        <div class="form-group mb-4">
          <label class="form-label">Fecha Base</label>
          <input type="date" id="dc-base" class="form-control" value="${today}" oninput="dcCalc()">
        </div>
        <div class="grid gap-4 grid-cols-3 mb-4">
          <div class="form-group">
            <label class="form-label">Días</label>
            <input type="number" id="dc-days" class="form-control" value="0" oninput="dcCalc()">
          </div>
          <div class="form-group">
            <label class="form-label">Semanas</label>
            <input type="number" id="dc-weeks" class="form-control" value="0" oninput="dcCalc()">
          </div>
          <div class="form-group">
            <label class="form-label">Meses</label>
            <input type="number" id="dc-months" class="form-control" value="0" oninput="dcCalc()">
          </div>
        </div>
        <div class="flex gap-2 mb-4">
          <button class="btn btn-sm btn-primary" onclick="dcAdd()">Sumar</button>
          <button class="btn btn-sm btn-outline" onclick="dcSubtract()">Restar</button>
          <button class="btn btn-sm btn-secondary" onclick="dcResetCalc()">Limpiar</button>
        </div>
        <div id="dc-calc-results"></div>
      </div>
      <div class="glass-panel p-6 lg:col-span-2">
        <h2 class="form-label mb-4">Calculadora de Días Hábiles</h2>
        <div class="grid gap-4 sm:grid-cols-3 mb-4">
          <div class="form-group">
            <label class="form-label">Fecha Inicio</label>
            <input type="date" id="dc-biz-from" class="form-control" value="${today}">
          </div>
          <div class="form-group">
            <label class="form-label">Fecha Fin</label>
            <input type="date" id="dc-biz-to" class="form-control" value="${today}">
          </div>
          <div class="form-group">
            <label class="form-label">&nbsp;</label>
            <button class="btn btn-primary" style="width:100%;" onclick="dcBusinessDays()">Calcular Días Hábiles</button>
          </div>
        </div>
        <div id="dc-biz-results"></div>
      </div>
    </div>`;

  console.log('Date Calculator initialized');

  function parseDate(str) {
    return new Date(str + 'T00:00:00');
  }

  function diffDays(a, b) {
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  }

  function addMonths(date, months) {
    const d = new Date(date);
    d.setMonth(d.getMonth() + months);
    return d;
  }

  function businessDaysBetween(from, to) {
    let count = 0;
    const start = new Date(Math.min(from.getTime(), to.getTime()));
    const end = new Date(Math.max(from.getTime(), to.getTime()));
    const cur = new Date(start);
    while (cur <= end) {
      const day = cur.getDay();
      if (day !== 0 && day !== 6) count++;
      cur.setDate(cur.getDate() + 1);
    }
    return count;
  }

  window.dcDiff = function() {
    const fromVal = document.getElementById('dc-from').value;
    const toVal = document.getElementById('dc-to').value;
    if (!fromVal || !toVal) return;

    const from = parseDate(fromVal);
    const to = parseDate(toVal);
    const days = diffDays(from, to);
    const weeks = Math.floor(Math.abs(days) / 7);
    const remainingDays = Math.abs(days) % 7;

    const months = Math.abs((to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth()));
    const years = Math.floor(months / 12);
    const remMonths = months % 12;

    const absDays = Math.abs(days);
    const bizDays = businessDaysBetween(from, to);

    document.getElementById('dc-diff-results').innerHTML = `
      <div class="grid gap-3 grid-cols-2">
        <div class="glass-panel p-3 text-center">
          <div style="font-size:1.5rem;font-weight:bold;font-family:var(--font-family-mono);">${absDays}</div>
          <div style="font-size:0.85rem;color:var(--color-text-muted);">Días</div>
        </div>
        <div class="glass-panel p-3 text-center">
          <div style="font-size:1.5rem;font-weight:bold;font-family:var(--font-family-mono);">${weeks} sem ${remainingDays}d</div>
          <div style="font-size:0.85rem;color:var(--color-text-muted);">Semanas y días</div>
        </div>
        <div class="glass-panel p-3 text-center">
          <div style="font-size:1.5rem;font-weight:bold;font-family:var(--font-family-mono);">${years}a ${remMonths}m</div>
          <div style="font-size:0.85rem;color:var(--color-text-muted);">Años y meses</div>
        </div>
        <div class="glass-panel p-3 text-center">
          <div style="font-size:1.5rem;font-weight:bold;font-family:var(--font-family-mono);">${bizDays}</div>
          <div style="font-size:0.85rem;color:var(--color-text-muted);">Días hábiles</div>
        </div>
      </div>
      <div style="font-size:0.85rem;color:var(--color-text-muted);text-align:center;margin-top:0.5rem;">
        ${days > 0 ? `El segundo día es ${days} días después del primero` : days < 0 ? `El segundo día es ${Math.abs(days)} días antes del primero` : 'Ambas fechas son iguales'}
      </div>`;
  };

  window.dcCalc = function() {
    const baseVal = document.getElementById('dc-base').value;
    if (!baseVal) return;

    const days = parseInt(document.getElementById('dc-days').value) || 0;
    const weeks = parseInt(document.getElementById('dc-weeks').value) || 0;
    const months = parseInt(document.getElementById('dc-months').value) || 0;

    const base = parseDate(baseVal);
    const totalDays = days + weeks * 7;
    const result = new Date(base);
    result.setDate(result.getDate() + totalDays);
    const resultMonth = addMonths(result, months);

    document.getElementById('dc-calc-results').innerHTML = `
      <div class="glass-panel p-3 text-center">
        <div style="font-size:1.2rem;font-weight:bold;font-family:var(--font-family-mono);">${resultMonth.toLocaleDateString('es')}</div>
        <div style="font-size:0.85rem;color:var(--color-text-muted);">Fecha resultante</div>
      </div>`;
  };

  window.dcAdd = function() {
    const baseVal = document.getElementById('dc-base').value;
    if (!baseVal) return;
    const days = parseInt(document.getElementById('dc-days').value) || 0;
    const weeks = parseInt(document.getElementById('dc-weeks').value) || 0;
    const months = parseInt(document.getElementById('dc-months').value) || 0;
    const base = parseDate(baseVal);
    const totalDays = days + weeks * 7;
    const result = new Date(base);
    result.setDate(result.getDate() + totalDays);
    const resultMonth = addMonths(result, months);
    document.getElementById('dc-base').value = resultMonth.toISOString().slice(0, 10);
    dcCalc();
  };

  window.dcSubtract = function() {
    const baseVal = document.getElementById('dc-base').value;
    if (!baseVal) return;
    const days = parseInt(document.getElementById('dc-days').value) || 0;
    const weeks = parseInt(document.getElementById('dc-weeks').value) || 0;
    const months = parseInt(document.getElementById('dc-months').value) || 0;
    const base = parseDate(baseVal);
    const totalDays = days + weeks * 7;
    const result = new Date(base);
    result.setDate(result.getDate() - totalDays);
    const resultMonth = addMonths(result, -months);
    document.getElementById('dc-base').value = resultMonth.toISOString().slice(0, 10);
    dcCalc();
  };

  window.dcResetCalc = function() {
    document.getElementById('dc-days').value = 0;
    document.getElementById('dc-weeks').value = 0;
    document.getElementById('dc-months').value = 0;
    document.getElementById('dc-base').value = today;
    document.getElementById('dc-calc-results').innerHTML = '';
  };

  window.dcBusinessDays = function() {
    const fromVal = document.getElementById('dc-biz-from').value;
    const toVal = document.getElementById('dc-biz-to').value;
    if (!fromVal || !toVal) return;

    const from = parseDate(fromVal);
    const to = parseDate(toVal);
    const bizDays = businessDaysBetween(from, to);
    const totalDays = diffDays(from, to);
    const weekendDays = Math.abs(totalDays) - bizDays;

    document.getElementById('dc-biz-results').innerHTML = `
      <div class="grid gap-3 grid-cols-3">
        <div class="glass-panel p-3 text-center">
          <div style="font-size:1.5rem;font-weight:bold;font-family:var(--font-family-mono);">${bizDays}</div>
          <div style="font-size:0.85rem;color:var(--color-text-muted);">Días Hábiles</div>
        </div>
        <div class="glass-panel p-3 text-center">
          <div style="font-size:1.5rem;font-weight:bold;font-family:var(--font-family-mono);">${Math.max(0, weekendDays)}</div>
          <div style="font-size:0.85rem;color:var(--color-text-muted);">Fines de Semana</div>
        </div>
        <div class="glass-panel p-3 text-center">
          <div style="font-size:1.5rem;font-weight:bold;font-family:var(--font-family-mono);">${Math.abs(totalDays)}</div>
          <div style="font-size:0.85rem;color:var(--color-text-muted);">Total Días</div>
        </div>
      </div>`;
  };

  dcDiff();
  dcCalc();
}