/**
 * relations-loader.js
 * Componente reutilizable para renderizar contenido relacionado entre modulos.
 * Usado en vistas de detalle: glossary, tutorials, comparisons, playgrounds, cheatsheets.
 */

let searchIndex = null;

async function loadSearchIndex() {
  if (searchIndex) return searchIndex;
  try {
    const res = await fetch('/data/search-index.json');
    if (res.ok) searchIndex = await res.json();
  } catch {}
  return searchIndex;
}

function findRelated(ids, type, index) {
  if (!ids || !ids.length || !index) return [];
  return index.filter(item => {
    if (item.type !== type) return false;
    if (ids.some(id => {
      const pathMatch = item.path.includes('/' + id) || item.path.endsWith('/' + id);
      const titleMatch = item.title?.toLowerCase().includes(id.toLowerCase());
      return pathMatch || titleMatch;
    })) return true;
    return false;
  }).slice(0, 6);
}

function renderRelatedSection(title, items) {
  if (!items.length) return '';
  const typeColors = {
    tool: 'rgba(59, 130, 246, 0.1)',
    cheatsheet: 'rgba(245, 158, 11, 0.1)',
    tutorial: 'rgba(34, 197, 94, 0.1)',
    glossary: 'rgba(139, 92, 246, 0.1)',
    comparison: 'rgba(236, 72, 153, 0.1)',
    playground: 'rgba(6, 182, 212, 0.1)'
  };
  const typeLabels = {
    tool: 'Herramienta', cheatsheet: 'Cheat Sheet', tutorial: 'Tutorial',
    glossary: 'Glosario', comparison: 'Comparativa', playground: 'Playground'
  };

  return `
    <div class="glossary-section">
      <h3>${title}</h3>
      <div style="display:flex;flex-direction:column;gap:var(--space-2);">
        ${items.map(item => `
          <a href="${item.path}" class="card tool-card" style="text-decoration:none;color:inherit;display:block;padding:var(--space-3) var(--space-4);">
            <div style="display:flex;align-items:center;gap:var(--space-3);">
              <span style="font-size:10px;padding:2px 8px;border-radius:4px;background:${typeColors[item.type] || 'rgba(59,130,246,0.1)'};white-space:nowrap;">${typeLabels[item.type] || item.type}</span>
              <span style="font-size:var(--font-size-sm);font-weight:var(--font-weight-medium);">${item.title}</span>
              ${item.category ? `<span style="font-size:var(--font-size-xs);color:var(--color-text-muted);margin-left:auto;">${item.category}</span>` : ''}
            </div>
          </a>
        `).join('')}
      </div>
    </div>
  `;
}

export async function renderRelated(relations) {
  const index = await loadSearchIndex();
  if (!index) return '';

  let html = '';
  const sections = [
    { ids: relations.relatedTools, type: 'tool', title: 'Herramientas Relacionadas' },
    { ids: relations.relatedTutorials, type: 'tutorial', title: 'Tutoriales Relacionados' },
    { ids: relations.relatedCheatsheets, type: 'cheatsheet', title: 'Cheat Sheets Relacionadas' },
    { ids: relations.relatedGlossary, type: 'glossary', title: 'Conceptos Relacionados' },
    { ids: relations.relatedComparisons, type: 'comparison', title: 'Comparativas Relacionadas' },
    { ids: relations.relatedPlaygrounds, type: 'playground', title: 'Playgrounds Relacionados' }
  ];

  for (const section of sections) {
    if (section.ids && section.ids.length) {
      const related = findRelated(section.ids, section.type, index);
      html += renderRelatedSection(section.title, related);
    }
  }

  return html ? `<div class="tutorial-related">${html}</div>` : '';
}

export async function renderRelatedInline(relations) {
  const index = await loadSearchIndex();
  if (!index) return '';

  const allRelated = [];
  const mapping = {
    relatedTools: 'tool', relatedTutorials: 'tutorial', relatedCheatsheets: 'cheatsheet',
    relatedGlossary: 'glossary', relatedComparisons: 'comparison', relatedPlaygrounds: 'playground'
  };

  for (const [key, type] of Object.entries(mapping)) {
    if (relations[key] && relations[key].length) {
      const found = findRelated(relations[key], type, index);
      allRelated.push(...found);
    }
  }

  if (!allRelated.length) return '';

  const typeColors = {
    tool: 'rgba(59, 130, 246, 0.1)', cheatsheet: 'rgba(245, 158, 11, 0.1)',
    tutorial: 'rgba(34, 197, 94, 0.1)', glossary: 'rgba(139, 92, 246, 0.1)',
    comparison: 'rgba(236, 72, 153, 0.1)', playground: 'rgba(6, 182, 212, 0.1)'
  };

  return `
    <div class="glossary-section mt-6">
      <h3>Contenido Relacionado</h3>
      <div style="display:flex;flex-wrap:wrap;gap:var(--space-2);">
        ${allRelated.slice(0, 8).map(item => `
          <a href="${item.path}" class="badge" style="background:${typeColors[item.type] || 'rgba(59,130,246,0.1)'};text-decoration:none;">${item.title}</a>
        `).join('')}
      </div>
    </div>
  `;
}
