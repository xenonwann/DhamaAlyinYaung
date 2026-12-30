/* ==========================================================================
   Dhamma Alin Yaung — Motion Choreography
   Scroll reveals, gentle parallax, Spotlight carousel & Vertical rail spy
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Once-Only Scroll Reveals (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     2. Gentle Desktop Parallax for Full-Bleed Banners (±22px max)
     ------------------------------------------------------------------------ */
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (parallaxEls.length && !prefersReduced) {
    let ticking = false;
    const updateParallax = () => {
      if (window.innerWidth >= 960) {
        const vh = window.innerHeight;
        parallaxEls.forEach((el) => {
          const parent = el.parentElement;
          const rect = parent.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > vh) return;
          const progress = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
          const offset = Math.max(-24, Math.min(24, progress * -22));
          el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
        });
      } else {
        parallaxEls.forEach((el) => {
          el.style.transform = '';
        });
      }
      ticking = false;
    };

    updateParallax();
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     3. Asymmetrical "In The Spotlight" Horizontal Carousel (Home)
     ------------------------------------------------------------------------ */
  const track = document.querySelector('[data-carousel-track]');
  const prevBtn = document.querySelector('[data-carousel-prev]');
  const nextBtn = document.querySelector('[data-carousel-next]');
  const segs = document.querySelectorAll('.spotlight__seg');

  if (track) {
    const cards = Array.from(track.querySelectorAll('.spotlight-card'));

    const updateCarouselUI = () => {
      const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
      const ratio = Math.min(1, Math.max(0, track.scrollLeft / maxScroll));
      const activeIdx = Math.min(
        segs.length - 1,
        Math.round(ratio * (segs.length - 1))
      );

      segs.forEach((seg, idx) => {
        seg.classList.toggle('is-active', idx <= activeIdx);
      });

      if (prevBtn) prevBtn.disabled = track.scrollLeft <= 6;
      if (nextBtn) nextBtn.disabled = track.scrollLeft >= maxScroll - 6;
    };

    const scrollByCard = (dir) => {
      const cardWidth = cards[0] ? cards[0].getBoundingClientRect().width + 24 : 340;
      track.scrollBy({
        left: dir * cardWidth,
        behavior: prefersReduced ? 'auto' : 'smooth'
      });
    };

    if (prevBtn) prevBtn.addEventListener('click', () => scrollByCard(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => scrollByCard(1));

    let scrollTimer;
    track.addEventListener(
      'scroll',
      () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(updateCarouselUI, 40);
      },
      { passive: true }
    );

    // Pointer drag support for desktop mice
    let isDown = false;
    let startX = 0;
    let startScroll = 0;
    let moved = false;

    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return;
      isDown = true;
      moved = false;
      startX = e.clientX;
      startScroll = track.scrollLeft;
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) moved = true;
      if (moved) track.scrollLeft = startScroll - dx;
    });

    window.addEventListener('pointerup', () => {
      isDown = false;
    });

    // Prevent accidental lightbox open right after dragging
    track.addEventListener(
      'click',
      (e) => {
        if (moved) {
          e.stopPropagation();
          e.preventDefault();
          moved = false;
        }
      },
      true
    );

    window.addEventListener('resize', updateCarouselUI);
    updateCarouselUI();
  }

  /* ------------------------------------------------------------------------
     4. Vertical Segmented Progress Rail Scroll-Spy (Meditation Page)
     ------------------------------------------------------------------------ */
  const railBtns = document.querySelectorAll('.journey-rail__btn');
  const stages = document.querySelectorAll('.practice-stage');

  if (railBtns.length && stages.length) {
    const setActiveStage = (id) => {
      railBtns.forEach((btn) => {
        const active = btn.getAttribute('data-stage-target') === id;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-current', active ? 'true' : 'false');
      });
    };

    railBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-stage-target');
        const el = targetId && document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
          setActiveStage(targetId);
        }
      });
    });

    if ('IntersectionObserver' in window) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveStage(entry.target.id);
            }
          });
        },
        { rootMargin: '-28% 0px -58% 0px', threshold: 0.05 }
      );
      stages.forEach((stage) => spy.observe(stage));
    }
  }
});
