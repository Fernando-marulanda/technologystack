/**
 * utils.js
 * Utilidades globales: scroll, debounce, throttle, IntersectionObserver.
 */

/* ==========================================================================
   SCROLL PROGRESS BAR
   ========================================================================== */
export function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'ts-scroll-progress';
  bar.style.width = '0%';
  document.body.prepend(bar);

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(progress, 100)}%`;
  };

  window.addEventListener('scroll', throttle(update, 16), { passive: true });
  update();
}

/* ==========================================================================
   BACK TO TOP BUTTON
   ========================================================================== */
export function initBackToTop() {
  const btn = document.createElement('button');
  btn.className = 'ts-back-to-top';
  btn.setAttribute('aria-label', 'Volver arriba');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>';
  document.body.appendChild(btn);

  const toggle = () => {
    if (window.scrollY > 400) {
      btn.classList.add('ts-visible');
    } else {
      btn.classList.remove('ts-visible');
    }
  };

  window.addEventListener('scroll', throttle(toggle, 100), { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  toggle();
}

/* ==========================================================================
   INTERSECTION OBSERVER - Lazy Load Sections
   ========================================================================== */
export function initLazySections() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('ts-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.ts-lazy-section').forEach((section) => {
    observer.observe(section);
  });
}

/* ==========================================================================
   COUNTER ANIMATION
   ========================================================================== */
export function animateCounter(element, target, suffix = '', duration = 1500) {
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(target * eased);

    element.textContent = `${current.toLocaleString()}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

/* ==========================================================================
   DEBOUNCE
   ========================================================================== */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/* ==========================================================================
   THROTTLE
   ========================================================================== */
export function throttle(func, limit) {
  let inThrottle = false;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => { inThrottle = false; }, limit);
    }
  };
}

/* ==========================================================================
   COPY TO CLIPBOARD
   ========================================================================== */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    if (typeof window.showToast === 'function') {
      window.showToast('Copiado al portapapeles', 'success');
    }
    return true;
  } catch {
    return false;
  }
}

/* ==========================================================================
   FORMAT DATE
   ========================================================================== */
export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('es-ES', { year: 'numeric', month: 'short', day: 'numeric' });
}

/* ==========================================================================
   GENERATE SKELETON LOADING CARDS
   ========================================================================== */
export function generateSkeletonCards(count = 6) {
  return Array(count).fill('').map(() => `
    <div class="ts-skeleton-card">
      <div class="ts-skeleton-icon"></div>
      <div class="ts-skeleton-title"></div>
      <div class="ts-skeleton-text"></div>
      <div class="ts-skeleton-text"></div>
    </div>
  `).join('');
}

/* ==========================================================================
   TOOLTIP HELPER
   ========================================================================== */
export function addTooltip(element, text) {
  element.classList.add('ts-tooltip');
  element.setAttribute('data-tooltip', text);
}

/* ==========================================================================
   FORMAT FILE SIZE
   ========================================================================== */
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/* ==========================================================================
   VALIDATE JSON
   ========================================================================== */
export function isValidJSON(str) {
  try {
    JSON.parse(str);
    return true;
  } catch {
    return false;
  }
}

/* ==========================================================================
   TRUNCATE TEXT
   ========================================================================== */
export function truncate(str, maxLength = 100) {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + '...';
}
