/**
 * sidebar.js
 * Controlador del menú lateral: colapsable en desktop, drawer en móvil.
 */

const STORAGE_KEY = 'technology_stack_sidebar_collapsed';

export function initSidebar() {
  const sidebar = document.querySelector('.sidebar');
  if (!sidebar) return;

  // --- Desktop collapse toggle ---
  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'sidebar-toggle';
  toggleBtn.setAttribute('aria-label', 'Colapsar menú');
  toggleBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>';
  sidebar.parentNode.insertBefore(toggleBtn, sidebar.nextSibling);

  // Restore saved state
  const savedCollapsed = localStorage.getItem(STORAGE_KEY);
  if (savedCollapsed === 'true') {
    sidebar.classList.add('is-collapsed');
    toggleBtn.querySelector('svg').style.transform = 'rotate(180deg)';
  }

  function toggleCollapse() {
    const isCollapsed = sidebar.classList.toggle('is-collapsed');
    toggleBtn.querySelector('svg').style.transform = isCollapsed ? 'rotate(180deg)' : '';
    localStorage.setItem(STORAGE_KEY, isCollapsed);
  }

  toggleBtn.addEventListener('click', toggleCollapse);

  // --- Mobile drawer ---
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.style.zIndex = '35';
  document.body.appendChild(overlay);

  window.toggleSidebar = () => {
    const isOpen = sidebar.classList.contains('open');
    if (isOpen) {
      closeSidebar();
    } else {
      openSidebar();
    }
  };

  function openSidebar() {
    sidebar.classList.add('is-drawer', 'open');
    overlay.style.opacity = '1';
    overlay.style.pointerEvents = 'auto';
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.style.opacity = '0';
    overlay.style.pointerEvents = 'none';
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!sidebar.classList.contains('open')) {
        sidebar.classList.remove('is-drawer');
      }
    }, 300);
  }

  overlay.addEventListener('click', closeSidebar);

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024 && sidebar.classList.contains('open')) {
      closeSidebar();
    }
  });
}
