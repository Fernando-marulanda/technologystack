/**
 * sidebar-component.js
 * Componente reutilizable del sidebar (aside) para todas las páginas.
 */

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>' },
  { href: '/tools/', label: 'Herramientas', icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9l6 6M15 9l-6 6"/>' },
  { href: '/tutorials/', label: 'Tutoriales', icon: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>' },
  { href: '/cheatsheets/', label: 'Cheat Sheets', icon: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>' },
  { href: '/glossary/', label: 'Glosario', icon: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>' },
  { href: '/comparisons/', label: 'Comparativas', icon: '<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>' },
  { href: '/playgrounds/', label: 'Playgrounds', icon: '<polygon points="5 3 19 12 5 21 5 3"/>' },
];

const CATEGORIES = [
  { href: '/tools/?cat=json', label: 'JSON' },
  { href: '/tools/?cat=encoding', label: 'Encoding' },
  { href: '/tools/?cat=security', label: 'Security' },
  { href: '/tools/?cat=css', label: 'CSS' },
  { href: '/tools/?cat=git', label: 'Git' },
  { href: '/tools/?cat=devops', label: 'DevOps' },
  { href: '/tools/?cat=utilities', label: 'Utilidades' },
  { href: '/tools/?cat=conversion', label: 'Conversion' },
];

const CHEATSHEETS = [
  { href: '/cheatsheets/linux/', label: 'Linux' },
  { href: '/cheatsheets/kubernetes/', label: 'Kubernetes' },
  { href: '/cheatsheets/git/', label: 'Git' },
  { href: '/cheatsheets/docker/', label: 'Docker' },
  { href: '/cheatsheets/nmap/', label: 'Nmap' },
  { href: '/cheatsheets/gobuster/', label: 'Gobuster' },
  { href: '/cheatsheets/hydra/', label: 'Hydra' },
  { href: '/cheatsheets/sqlmap/', label: 'SQLMap' },
  { href: '/cheatsheets/metasploit/', label: 'Metasploit' },
  { href: '/cheatsheets/john/', label: 'John' },
  { href: '/cheatsheets/hashcat/', label: 'Hashcat' },
  { href: '/cheatsheets/netcat/', label: 'Netcat' },
  { href: '/cheatsheets/python/', label: 'Python' },
  { href: '/cheatsheets/bash/', label: 'Bash' },
  { href: '/cheatsheets/powershell/', label: 'PowerShell' },
  { href: '/cheatsheets/openssl/', label: 'OpenSSL' },
];

function isActive(href, pathname) {
  if (href === '/') return pathname === '/' || pathname === '/index.html';
  const clean = pathname.replace(/\/$/, '');
  return clean === href.replace(/\/$/, '');
}

function buildNavList(items, pathname) {
  return items.map(item => {
    const active = isActive(item.href, pathname) ? ' active' : '';
    return `<li><a href="${item.href}" class="sidebar-nav-link${active}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${item.icon}</svg>
      ${item.label}</a>
    </li>`;
  }).join('');
}

function buildLinkList(items) {
  return items.map(item =>
    `<li><a href="${item.href}" class="sidebar-nav-link">${item.label}</a></li>`
  ).join('');
}

/**
 * Renderiza el sidebar en el contenedor dado.
 * @param {HTMLElement} container - El elemento <aside> donde renderizar.
 * @param {object} options - Opciones opcionales.
 * @param {boolean} options.showCategories - Mostrar sección de categorías.
 * @param {boolean} options.showCheatsheets - Mostrar sección de cheat sheets.
 */
export function renderSidebar(container, options = {}) {
  const pathname = window.location.pathname;
  const showCategories = options.showCategories !== false;
  const showCheatsheets = options.showCheatsheets !== false;

  let html = `<div class="sidebar-nav-group">
    <h4 class="sidebar-nav-title">Navegacion</h4>
    <ul class="sidebar-nav-list">
      ${buildNavList(NAV_ITEMS, pathname)}
    </ul>
  </div>`;

  if (showCategories) {
    html += `<div class="sidebar-nav-group mt-6">
      <h4 class="sidebar-nav-title">Categorias</h4>
      <ul class="sidebar-nav-list" style="max-height: 30vh; overflow-y: auto; padding-right: 5px;">
        ${buildLinkList(CATEGORIES)}
      </ul>
    </div>`;
  }

  if (showCheatsheets) {
    html += `<div class="sidebar-nav-group mt-6">
      <h4 class="sidebar-nav-title">Cheat Sheets</h4>
      <ul class="sidebar-nav-list" style="max-height: 40vh; overflow-y: auto; padding-right: 5px;">
        ${buildLinkList(CHEATSHEETS)}
      </ul>
    </div>`;
  }

  container.innerHTML = html;
}
