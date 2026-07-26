/** cron-generator.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Cron Expression Generator</h1><p>Genera y explica expresiones Cron fácilmente.</p></header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="code-block-wrapper mb-6">
        <div class="code-block-header"><span class="code-block-desc">Expresión Cron</span><button class="code-block-btn-copy" onclick="navigator.clipboard.writeText(document.getElementById('cron-out').textContent)">Copiar</button></div>
        <pre class="code-block-pre"><code id="cron-out" class="code-block-code" style="font-size:1.5rem;"></code></pre>
      </div>
      <div id="cron-desc" class="text-center mb-8" style="color:var(--color-secondary);font-size:1.1rem;"></div>
      <div class="grid gap-4 sm:grid-cols-5">
        ${[['min','Minuto','0','0-59'],['hour','Hora','*','0-23'],['dom','Día del Mes','*','1-31'],['mon','Mes','*','1-12'],['dow','Día de Semana','*','0-7']].map(([id,label,def,range])=>`<div class="form-group text-center"><label class="form-label">${label}<br><small style="color:var(--color-text-muted);">${range}</small></label><input id="cron-${id}" class="form-control form-control-sans" value="${def}" oninput="buildCron()" style="font-family:var(--font-family-mono);text-align:center;"></div>`).join('')}
      </div>
      <div class="mt-6"><label class="form-label">Presets</label>
        <div class="flex flex-wrap gap-2">
          ${[['Cada minuto','* * * * *'],['Cada hora','0 * * * *'],['Diario a medianoche','0 0 * * *'],['Semanal (Lunes)','0 0 * * 1'],['Mensual','0 0 1 * *']].map(([n,c])=>`<button class="btn btn-sm btn-outline" onclick="setCron('${c}')">${n}</button>`).join('')}
        </div>
      </div>
    </div>`;
  window.buildCron = () => {
    const f = id => document.getElementById('cron-'+id).value||'*';
    const expr = `${f('min')} ${f('hour')} ${f('dom')} ${f('mon')} ${f('dow')}`;
    document.getElementById('cron-out').textContent = expr;
    document.getElementById('cron-desc').textContent = describeCron(f('min'),f('hour'),f('dom'),f('mon'),f('dow'));
  };
  window.setCron = (expr) => { const [min,hour,dom,mon,dow] = expr.split(' '); ['min','hour','dom','mon','dow'].forEach((id,i)=>document.getElementById('cron-'+id).value=[min,hour,dom,mon,dow][i]); window.buildCron(); };
  function describeCron(min,hour,dom,mon,dow) {
    if(min==='*'&&hour==='*') return 'Se ejecuta cada minuto.';
    if(min!=='*'&&hour==='*') return `Se ejecuta el minuto ${min} de cada hora.`;
    if(min!=='*'&&hour!=='*'&&dom==='*') return `Se ejecuta a las ${hour.padStart(2,'0')}:${min.padStart(2,'0')} cada día.`;
    return 'Expresión personalizada.';
  }
  window.buildCron();
}
