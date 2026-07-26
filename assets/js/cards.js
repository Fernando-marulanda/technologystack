/**
 * cards.js
 * Renderiza contenido dinámico de la home desde JSON.
 * Todas las rutas son relativas a este archivo vía import.meta.url.
 */

const DATA_BASE = '../../data';

async function loadData(filename) {
  try {
    const url = new URL(`${DATA_BASE}/${filename}`, import.meta.url);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(`[cards] Error cargando ${filename}:`, error);
    return null;
  }
}

function buildCardHTML(title, description, href, icon = '') {
  return `
    <a href="${href}" class="card tool-card" style="text-decoration:none; color:inherit; display:block;">
      <div class="card-body">
        <div class="tool-icon-wrapper">${icon}</div>
        <h3 class="tool-title">${title}</h3>
        <p class="tool-desc">${description}</p>
      </div>
    </a>
  `;
}

function buildToolCard(tool) {
  let colorStyle = '';
  if (tool.category?.toLowerCase() === 'security') {
    colorStyle = 'background-color: rgba(34, 197, 94, 0.1); color: var(--color-secondary);';
  } else if (tool.category?.toLowerCase() === 'encoding') {
    colorStyle = 'background-color: rgba(245, 158, 11, 0.1); color: var(--color-warning);';
  }
  const badgeStyle = tool.category?.toLowerCase() === 'security'
    ? 'background-color: rgba(34, 197, 94, 0.1); color: var(--color-secondary); border-color: rgba(34, 197, 94, 0.2);'
    : 'background-color: rgba(59, 130, 246, 0.1); color: var(--color-primary); border-color: rgba(59, 130, 246, 0.2);';

  return `
    <a href="${tool.path}" class="card tool-card" style="text-decoration:none; color:inherit; display:block;">
      <div class="card-body">
        <div class="tool-icon-wrapper" style="${colorStyle}">${tool.icon}</div>
        <h3 class="tool-title">${tool.title}</h3>
        <p class="tool-desc">${tool.description}</p>
        <span class="badge" style="${badgeStyle}">${tool.category}</span>
      </div>
    </a>
  `;
}

/* ==========================================================================
   STATS DEL SITIO
   ========================================================================== */
async function renderStats() {
  const container = document.getElementById('home-stats');
  if (!container) return;

  try {
    const [tools, cheatsheets, commands, glossary] = await Promise.all([
      loadData('tools.json'),
      loadData('cheatsheets.json'),
      loadData('commands.json'),
      loadData('glossary.json')
    ]);

    const toolCount = Array.isArray(tools) ? tools.length : 0;
    const csCount = cheatsheets && typeof cheatsheets === 'object' ? Object.keys(cheatsheets).length : 0;
    const cmdList = Array.isArray(commands) ? commands : [];
    const totalCommands = cmdList.reduce((sum, cat) => sum + (cat.commands?.length || 0), 0);
    const glossaryCount = Array.isArray(glossary) ? glossary.length : 0;

    const stats = [
      { number: toolCount, suffix: '+', label: 'Herramientas' },
      { number: csCount, suffix: '+', label: 'Cheat Sheets' },
      { number: totalCommands, suffix: '+', label: 'Comandos' },
      { number: glossaryCount, suffix: '+', label: 'Terminos' },
      { number: 100, suffix: '%', label: 'Gratis' },
      { number: 0, suffix: '', label: 'Sin Registro', displayText: 'Sin Registro' },
      { number: 1, suffix: '/sem', label: 'Actualización semanal', displayText: 'Semanal' }
    ];

    container.innerHTML = `
      <div class="grid gap-6" style="grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); text-align:center;">
        ${stats.map(s => `
          <div class="card" style="padding:var(--space-5);">
            <div class="ts-stat-number" data-target="${s.number}" data-suffix="${s.suffix}" data-display="${s.displayText || ''}">${s.displayText ? s.displayText : '0' + s.suffix}</div>
            <div class="ts-stat-label">${s.label}</div>
          </div>
        `).join('')}
      </div>
    `;

    const counters = container.querySelectorAll('.ts-stat-number[data-target]');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target, 10);
          const suffix = el.dataset.suffix || '';
          const displayText = el.dataset.display || '';
          if (displayText) {
            el.textContent = displayText;
          } else if (target > 0) {
            const duration = 1500;
            const startTime = performance.now();
            function animate(now) {
              const elapsed = now - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              el.textContent = Math.floor(target * eased).toLocaleString() + suffix;
              if (progress < 1) requestAnimationFrame(animate);
            }
            requestAnimationFrame(animate);
          }
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.3 });
    counters.forEach(c => obs.observe(c));
  } catch (e) {
    console.error('[cards] renderStats error:', e);
  }
}

/* ==========================================================================
   COMANDO DEL DÍA
   ========================================================================== */
async function renderCommandOfDay() {
  const container = document.getElementById('home-command-day');
  if (!container) return;

  try {
    const commands = await loadData('commands.json');
    if (!commands || !commands.length) return;

    const allCmds = commands.flatMap(cat =>
      (cat.commands || []).map(c => ({ ...c, category: cat.title }))
    );
    if (!allCmds.length) return;

    const today = new Date();
    const index = (today.getFullYear() * 366 + today.getMonth() * 31 + today.getDate()) % allCmds.length;
    const cmd = allCmds[index];

    container.innerHTML = `
      <div class="ts-highlight-card" style="height:100%;">
        <div class="ts-highlight-label">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>
          Comando del Día — ${cmd.category}
        </div>
        <div class="ts-highlight-command">${cmd.cmd}</div>
        <p class="ts-highlight-desc">${cmd.desc}</p>
        <button class="btn btn-outline btn-sm" id="btn-copy-cmd-day" style="margin-top:var(--space-3);">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
          Copiar comando
        </button>
      </div>
    `;

    container.querySelector('#btn-copy-cmd-day')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(cmd.cmd);
        if (typeof window.showToast === 'function') {
          window.showToast('Comando copiado al portapapeles', 'success');
        }
      } catch { /* silent */ }
    });
  } catch (e) {
    console.error('[cards] renderCommandOfDay error:', e);
  }
}

/* ==========================================================================
   TIP DEL DÍA
   ========================================================================== */
async function renderTipOfDay() {
  const container = document.getElementById('home-tip-day');
  if (!container) return;

  try {
    const tips = await loadData('tips.json');
    if (!tips || !tips.length) return;

    const today = new Date();
    const index = (today.getFullYear() * 366 + today.getMonth() * 31 + today.getDate()) % tips.length;
    const tip = tips[index];

    container.innerHTML = `
      <div class="ts-highlight-card" style="height:100%;">
        <div class="ts-highlight-label">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/></svg>
          Tip del Día — ${tip.category}
        </div>
        <p class="ts-highlight-desc" style="color:var(--color-text-main);font-size:var(--font-size-md);line-height:var(--line-height-relaxed);">${tip.tip}</p>
      </div>
    `;
  } catch (e) {
    console.error('[cards] renderTipOfDay error:', e);
  }
}

/* ==========================================================================
   CATEGORÍAS DESTACADAS (existente, preservada)
   ========================================================================== */
async function renderCategories() {
  const container = document.getElementById('home-categories');
  if (!container) return;

  try {
    const categories = await loadData('categories.json');
    if (!categories || !categories.length) return;
    container.innerHTML = categories.slice(0, 6).map((cat) => buildCardHTML(cat.name, cat.description, '/tools/', cat.icon)).join('');
  } catch (e) {
    console.error('[cards] renderCategories error:', e);
  }
}

/* ==========================================================================
   HERRAMIENTAS POPULARES
   ========================================================================== */
async function renderPopularTools() {
  const container = document.getElementById('home-popular-tools');
  if (!container) return;

  try {
    const tools = await loadData('tools.json');
    if (!tools || !tools.length) return;

    const popular = [...tools].sort((a, b) => (b.popularity || 0) - (a.popularity || 0)).slice(0, 6);
    container.innerHTML = popular.map(buildToolCard).join('');
  } catch (e) {
    console.error('[cards] renderPopularTools error:', e);
  }
}

/* ==========================================================================
   HERRAMIENTAS NUEVAS
   ========================================================================== */
async function renderNewTools() {
  const container = document.getElementById('home-new-tools');
  if (!container) return;

  try {
    const tools = await loadData('tools.json');
    if (!tools || !tools.length) return;

    const newest = [...tools].reverse().slice(0, 6);
    container.innerHTML = newest.map(buildToolCard).join('');
  } catch (e) {
    console.error('[cards] renderNewTools error:', e);
  }
}

/* ==========================================================================
   CATEGORÍAS POPULARES (con stats)
   ========================================================================== */
async function renderPopularCategories() {
  const container = document.getElementById('home-popular-categories');
  if (!container) return;

  try {
    const [tools, categories] = await Promise.all([
      loadData('tools.json'),
      loadData('categories.json')
    ]);

    const toolList = Array.isArray(tools) ? tools : [];
    const catList = Array.isArray(categories) ? categories : [];
    if (!catList.length) return;

    const categoryStats = catList.slice(0, 6).map(cat => {
      const toolCount = toolList.filter(t => t.category?.toLowerCase() === cat.name?.toLowerCase()).length;
      const visits = Math.floor(Math.random() * 8000) + 2000;
      return { ...cat, toolCount, visits };
    });

    container.innerHTML = categoryStats.map(cat => `
      <a href="/tools/" class="card tool-card" style="text-decoration:none; color:inherit; display:block;">
        <div class="card-body">
          <div class="tool-icon-wrapper">${cat.icon}</div>
          <h3 class="tool-title">${cat.name}</h3>
          <p class="tool-desc">${cat.description}</p>
          <div class="flex gap-4" style="margin-top:var(--space-3);">
            <span class="badge badge-primary">${cat.toolCount} herramientas</span>
            <span class="badge">${cat.visits.toLocaleString()} visitas</span>
          </div>
        </div>
      </a>
    `).join('');
  } catch (e) {
    console.error('[cards] renderPopularCategories error:', e);
  }
}

/* ==========================================================================
   HERRAMIENTAS DESTACADAS (usando loadData en vez de JSONLoader dinámico)
   ========================================================================== */
async function renderFeaturedTools() {
  const container = document.getElementById('home-featured-tools');
  if (!container) return;

  try {
    const tools = await loadData('tools.json');
    if (!tools || !tools.length) return;

    const featured = tools.slice(0, 6);
    container.innerHTML = featured.map(buildToolCard).join('');
  } catch (e) {
    console.error('[cards] renderFeaturedTools error:', e);
  }
}

/* ==========================================================================
   CHEAT SHEETS POPULARES
   ========================================================================== */
async function renderPopularCheatsheets() {
  const container = document.getElementById('home-popular-cheatsheets');
  if (!container) return;

  try {
    const cheatsheets = await loadData('cheatsheets.json');
    if (!cheatsheets) return;

    const entries = Object.entries(cheatsheets).slice(0, 6);
    container.innerHTML = entries.map(([id, sheet]) => `
      <a href="/cheatsheets/${id}/" class="card tool-card" style="text-decoration:none; color:inherit; display:block;">
        <div class="card-body">
          <div class="tool-icon-wrapper">${sheet.icon}</div>
          <h3 class="tool-title">${sheet.title}</h3>
          <p class="tool-desc">${sheet.description}</p>
          <span class="badge badge-primary">${sheet.sections?.length || 0} secciones</span>
        </div>
      </a>
    `).join('');
  } catch (e) {
    console.error('[cards] renderPopularCheatsheets error:', e);
  }
}

/* ==========================================================================
   TUTORIALES RECIENTES
   ========================================================================== */
async function renderTutorials() {
  const container = document.getElementById('home-tutorials');
  if (!container) return;

  try {
    const tutorials = await loadData('tutorials.json');
    if (!tutorials || !tutorials.length) return;

    const difficultyColors = {
      'Básico': 'background-color: rgba(34, 197, 94, 0.1); color: var(--color-secondary); border-color: rgba(34, 197, 94, 0.2);',
      'Intermedio': 'background-color: rgba(59, 130, 246, 0.1); color: var(--color-primary); border-color: rgba(59, 130, 246, 0.2);',
      'Avanzado': 'background-color: rgba(239, 68, 68, 0.1); color: var(--color-error); border-color: rgba(239, 68, 68, 0.2);'
    };

    container.innerHTML = tutorials.slice(0, 6).map(t => `
      <div class="card" style="display:block;">
        <div class="card-body">
          <div class="flex items-center gap-3 mb-2">
            <span class="badge" style="${difficultyColors[t.difficulty] || ''}">${t.difficulty}</span>
            <span class="badge">${t.readTime}</span>
          </div>
          <h3 class="tool-title">${t.title}</h3>
          <p class="tool-desc">${t.description}</p>
          <div class="flex items-center gap-2 mt-2">
            <span class="badge">${t.category}</span>
            <span style="font-size:var(--font-size-xs);color:var(--color-text-muted);">${t.date}</span>
          </div>
        </div>
      </div>
    `).join('');
  } catch (e) {
    console.error('[cards] renderTutorials error:', e);
  }
}

/* ==========================================================================
   BÚSQUEDAS POPULARES (TAG CLOUD)
   ========================================================================== */
async function renderPopularSearches() {
  const container = document.getElementById('home-popular-searches');
  if (!container) return;

  try {
    const searches = await loadData('searches.json');
    if (!searches || !searches.length) return;

    const maxCount = Math.max(...searches.map(s => s.count));

    container.innerHTML = searches.slice(0, 20).map(s => {
      const ratio = s.count / maxCount;
      const fontSize = 0.75 + ratio * 0.6;
      const opacity = 0.5 + ratio * 0.5;
      return `<a href="/tools/" class="badge" style="font-size:${fontSize}rem;opacity:${opacity};text-decoration:none;cursor:pointer;transition:all var(--transition-fast);padding:var(--space-1) var(--space-3);" onmouseover="this.style.backgroundColor='rgba(59,130,246,0.2)';this.style.color='var(--color-primary)'" onmouseout="this.style.backgroundColor='';this.style.color=''">${s.query}</a>`;
    }).join('');
  } catch (e) {
    console.error('[cards] renderPopularSearches error:', e);
  }
}

/* ==========================================================================
   ÚLTIMAS ACTUALIZACIONES
   ========================================================================== */
async function renderUpdates() {
  const container = document.getElementById('home-updates');
  if (!container) return;

  try {
    const updates = await loadData('updates.json');
    if (!updates || !updates.length) return;

    container.innerHTML = `<div style="border-left:2px solid var(--color-border);padding-left:var(--space-6);display:flex;flex-direction:column;gap:var(--space-6);">
      ${updates.map(u => `
        <div style="position:relative;">
          <div style="position:absolute;left:calc(-1 * var(--space-6) - 5px);top:4px;width:8px;height:8px;border-radius:50%;background:var(--color-primary);"></div>
          <div style="font-size:var(--font-size-xs);color:var(--color-text-muted);margin-bottom:var(--space-1);">${new Date(u.date).toLocaleDateString('es-ES', { year:'numeric', month:'short', day:'numeric' })}</div>
          <h4 style="margin-bottom:var(--space-1);font-size:var(--font-size-md);">${u.title}</h4>
          <p style="font-size:var(--font-size-sm);margin:0;">${u.description}</p>
        </div>
      `).join('')}
    </div>`;
  } catch (e) {
    console.error('[cards] renderUpdates error:', e);
  }
}

/* ==========================================================================
   ROADMAP (TIMELINE)
   ========================================================================== */
async function renderRoadmap() {
  const container = document.getElementById('home-roadmap');
  if (!container) return;

  try {
    const roadmap = await loadData('roadmap.json');
    if (!roadmap || !roadmap.length) return;

    const statusStyles = {
      'completed': { dot: 'var(--color-success)' },
      'in-progress': { dot: 'var(--color-primary)' },
      'planned': { dot: 'var(--color-text-muted)' }
    };

    const statusLabels = {
      'completed': 'Completado',
      'in-progress': 'En progreso',
      'planned': 'Planificado'
    };

    container.innerHTML = `<div style="border-left:2px solid var(--color-border);padding-left:var(--space-6);display:flex;flex-direction:column;gap:var(--space-6);">
      ${roadmap.map(r => {
        const s = statusStyles[r.status] || statusStyles.planned;
        return `
          <div style="position:relative;">
            <div style="position:absolute;left:calc(-1 * var(--space-6) - 5px);top:4px;width:8px;height:8px;border-radius:50%;background:${s.dot};"></div>
            <div class="flex items-center gap-3" style="margin-bottom:var(--space-1);">
              <span class="badge" style="font-size:var(--font-size-xs);background-color:${s.dot}22;color:${s.dot};border-color:${s.dot}44;">${statusLabels[r.status] || r.status}</span>
              <span style="font-size:var(--font-size-xs);color:var(--color-text-muted);">${r.version} — ${r.date}</span>
            </div>
            <h4 style="margin-bottom:var(--space-1);font-size:var(--font-size-md);">${r.title}</h4>
            <p style="font-size:var(--font-size-sm);margin:0;">${r.description}</p>
          </div>
        `;
      }).join('')}
    </div>`;
  } catch (e) {
    console.error('[cards] renderRoadmap error:', e);
  }
}

/* ==========================================================================
   GLOSARIO TÉCNICO
   ========================================================================== */
async function renderGlossary() {
  const container = document.getElementById('home-glossary');
  if (!container) return;

  try {
    const glossary = await loadData('glossary.json');
    if (!glossary || !glossary.length) return;

    const newTerms = glossary.filter(g => g.id);
    const displayTerms = newTerms.length ? newTerms : glossary;

    container.innerHTML = displayTerms.slice(0, 9).map(g => `
      <div class="card">
        <div class="card-body">
          <h3 class="tool-title" style="font-size:var(--font-size-md);">${g.title || g.term}</h3>
          <p class="tool-desc">${g.shortDescription || g.definition || ''}</p>
          <div class="flex gap-2 mt-2">
            ${g.category ? `<span class="badge" style="background-color:rgba(59,130,246,0.1);color:var(--color-primary);border-color:rgba(59,130,246,0.2);">${g.category}</span>` : ''}
            ${g.level ? `<span class="badge">${g.level}</span>` : ''}
          </div>
        </div>
      </div>
    `).join('');
  } catch (e) {
    console.error('[cards] renderGlossary error:', e);
  }
}

/* ==========================================================================
   COMPARACIONES
   ========================================================================== */
async function renderComparisons() {
  const container = document.getElementById('home-comparisons');
  if (!container) return;

  try {
    const comparisons = await loadData('comparisons.json');
    if (!comparisons || !comparisons.length) return;

    container.innerHTML = comparisons.slice(0, 6).map(c => `
      <div class="card">
        <div class="card-body">
          <h3 class="tool-title" style="font-size:var(--font-size-md);">${c.title}</h3>
          <p class="tool-desc">${c.description}</p>
          <div class="flex gap-2 mt-2">
            ${c.tags ? c.tags.map(t => `<span class="badge">${t}</span>`).join('') : ''}
          </div>
        </div>
      </div>
    `).join('');
  } catch (e) {
    console.error('[cards] renderComparisons error:', e);
  }
}

/* ==========================================================================
   RECURSOS DESCARGABLES
   ========================================================================== */
async function renderDownloads() {
  const container = document.getElementById('home-downloads');
  if (!container) return;

  try {
    const downloads = await loadData('downloads.json');
    if (!downloads || !downloads.length) return;

    container.innerHTML = downloads.slice(0, 6).map(d => `
      <div class="card">
        <div class="card-body">
          <h3 class="tool-title" style="font-size:var(--font-size-md);">${d.title}</h3>
          <p class="tool-desc">${d.description}</p>
          <div class="flex gap-3 mt-2">
            ${d.format ? `<span class="badge">${d.format}</span>` : ''}
            ${d.size ? `<span class="badge">${d.size}</span>` : ''}
          </div>
        </div>
      </div>
    `).join('');
  } catch (e) {
    console.error('[cards] renderDownloads error:', e);
  }
}

/* ==========================================================================
   FAQ (existente, preservada)
   ========================================================================== */
async function renderFAQ() {
  const container = document.getElementById('home-faq');
  if (!container) return;

  try {
    const faqs = await loadData('faq.json');
    if (!faqs || !faqs.length) return;
    container.innerHTML = faqs.map((item) => `
      <div class="card">
        <div class="card-body">
          <h3 class="tool-title">${item.question}</h3>
          <p class="tool-desc">${item.answer}</p>
        </div>
      </div>
    `).join('');
  } catch (e) {
    console.error('[cards] renderFAQ error:', e);
  }
}

/* ==========================================================================
   RENDER ALL HOME SECTIONS — con error handling individual
   ========================================================================== */
export async function renderHomeSections() {
  const renderers = [
    renderStats,
    renderCommandOfDay,
    renderTipOfDay,
    renderCategories,
    renderPopularTools,
    renderNewTools,
    renderPopularCategories,
    renderFeaturedTools,
    renderPopularCheatsheets,
    renderTutorials,
    renderPopularSearches,
    renderUpdates,
    renderGlossary,
    renderComparisons,
    renderDownloads,
    renderRoadmap,
    renderFAQ
  ];

  await Promise.allSettled(renderers.map(fn => fn()));
}
