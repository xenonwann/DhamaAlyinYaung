/* ==========================================================================
   Dhamma Alin Yaung — Core Interactions
   Adaptive header, accessible dark-glass drawer, gallery filter,
   keyboard-enabled lightbox & accordions
   ========================================================================== */

document.documentElement.classList.add('js-ready');

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Adaptive Frosted Sticky Header
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  if (header) {
    let ticking = false;
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 56);
      ticking = false;
    };
    syncHeader();
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(syncHeader);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     2. Active Navigation Link Highlighting
     ------------------------------------------------------------------------ */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav__link, .nav-drawer__link').forEach((link) => {
    const href = (link.getAttribute('href') || '').split('#')[0] || 'index.html';
    const isMatch = href === path || (path === '' && href === 'index.html');
    link.classList.toggle('is-active', isMatch);
    if (isMatch) link.setAttribute('aria-current', 'page');
  });

  /* ------------------------------------------------------------------------
     3. Dark-Glass Slide-Out Navigation Drawer (with Focus Return & Esc)
     ------------------------------------------------------------------------ */
  const drawer = document.querySelector('.nav-drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  const openBtns = document.querySelectorAll('[data-drawer-open]');
  const closeBtn = document.querySelector('[data-drawer-close]');
  let lastFocused = null;

  const setDrawer = (open) => {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('is-locked', open);
    openBtns.forEach((btn) => btn.setAttribute('aria-expanded', String(open)));

    if (open) {
      lastFocused = document.activeElement;
      setTimeout(() => closeBtn && closeBtn.focus(), 60);
    } else if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  openBtns.forEach((btn) => btn.addEventListener('click', () => setDrawer(true)));
  if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
  if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));
  if (drawer) {
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));
  }

  /* ------------------------------------------------------------------------
     4. Accessible Photo Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lbImg = lightbox && lightbox.querySelector('.lightbox__img');
  const lbCap = lightbox && lightbox.querySelector('.lightbox__caption');
  const lbCount = lightbox && lightbox.querySelector('.lightbox__counter');
  const lbClose = lightbox && lightbox.querySelector('.lightbox__close');
  const lbPrev = lightbox && lightbox.querySelector('.lightbox__nav--prev');
  const lbNext = lightbox && lightbox.querySelector('.lightbox__nav--next');

  let lbItems = [];
  let lbIndex = 0;

  const getActiveItems = (trigger) => {
    const group = trigger.getAttribute('data-lb-group') || 'default';
    return Array.from(document.querySelectorAll(`[data-lightbox][data-lb-group="${group}"]`)).filter(
      (el) => !el.classList.contains('is-hidden')
    );
  };

  const getCaptionForItem = (el) => {
    const key = el.getAttribute('data-caption-key');
    if (key && window.t) return window.t(key);
    return el.getAttribute('data-caption') || '';
  };

  const renderLightbox = () => {
    if (!lbItems.length || !lbImg) return;
    const item = lbItems[lbIndex];
    const src = item.getAttribute('data-lightbox') || (item.querySelector('img') && item.querySelector('img').src);
    const alt = (item.querySelector('img') && item.querySelector('img').alt) || '';
    lbImg.src = src;
    lbImg.alt = alt;
    if (lbCap) lbCap.textContent = getCaptionForItem(item);
    if (lbCount) lbCount.textContent = `${lbIndex + 1} / ${lbItems.length}`;
    if (lbPrev) lbPrev.style.display = lbItems.length > 1 ? 'flex' : 'none';
    if (lbNext) lbNext.style.display = lbItems.length > 1 ? 'flex' : 'none';
  };

  const openLightbox = (trigger) => {
    if (!lightbox) return;
    lbItems = getActiveItems(trigger);
    lbIndex = Math.max(0, lbItems.indexOf(trigger));
    renderLightbox();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    lastFocused = trigger;
    if (lbClose) lbClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  };

  const stepLightbox = (dir) => {
    if (lbItems.length < 2) return;
    lbIndex = (lbIndex + dir + lbItems.length) % lbItems.length;
    renderLightbox();
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-lightbox]');
    if (trigger) {
      e.preventDefault();
      openLightbox(trigger);
    }
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
  if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Global keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('is-open')) closeLightbox();
      else if (drawer && drawer.classList.contains('is-open')) setDrawer(false);
    } else if (lightbox && lightbox.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    }
  });

  // Update open lightbox caption when language changes
  document.addEventListener('langchange', () => {
    if (lightbox && lightbox.classList.contains('is-open')) renderLightbox();
  });

  /* ------------------------------------------------------------------------
     5. Gallery Category Filter (About Page)
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('[data-filter]');
  const galleryItems = document.querySelectorAll('.gallery-item[data-category]');

  if (filterBtns.length && galleryItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        galleryItems.forEach((item) => {
          const cats = (item.getAttribute('data-category') || '').split(/\s+/);
          const show = target === 'all' || cats.includes(target);
          item.classList.toggle('is-hidden', !show);
          if (show) {
            item.classList.remove('is-fading-in');
            void item.offsetWidth;
            item.classList.add('is-fading-in');
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Accordion (Sanctuaries Residence Guidelines)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.accordion__trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion__item');
      if (!item) return;
      const isOpen = item.classList.contains('is-open');
      // Close siblings cleanly for calm reading
      item.parentElement.querySelectorAll('.accordion__item.is-open').forEach((openItem) => {
        openItem.classList.remove('is-open');
        const btn = openItem.querySelector('.accordion__trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Inline PDF Handbook Preview Toggle (Visitor Guide)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-pdf-toggle]').forEach((btn) => {
    const targetId = btn.getAttribute('aria-controls');
    const panel = targetId ? document.getElementById(targetId) : null;
    if (!panel) return;
    const card = btn.closest('.doc-card');
    const iframe = panel.querySelector('iframe[data-src]');

    const syncLabel = (open) => {
      const key = open ? 'doc.hide' : 'doc.preview';
      const fallback = open ? 'Hide Preview' : 'Preview Handbook';
      btn.setAttribute('data-i18n', key);
      btn.textContent = window.t ? window.t(key) : fallback;
    };

    btn.addEventListener('click', () => {
      const isOpen = !panel.hidden;
      const nextOpen = !isOpen;
      panel.hidden = !nextOpen;
      btn.setAttribute('aria-expanded', String(nextOpen));
      if (card) card.classList.toggle('is-open', nextOpen);
      if (nextOpen && iframe && !iframe.getAttribute('src')) {
        iframe.setAttribute('src', iframe.getAttribute('data-src'));
      }
      syncLabel(nextOpen);
    });
  });
});
