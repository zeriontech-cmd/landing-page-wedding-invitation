// ============================================================
// Zerion Tech Studio — Landing Page Interactions & Motion
// ============================================================

(() => {
  const WA_NUMBER = '6281234567890'; // Ganti dengan nomor WhatsApp CS resmi Zerion Tech Studio
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReducedMotion = () => reducedMotionQuery.matches;

  // ----------------------------------------------------------
  // 1. STICKY HEADER & MOBILE MENU DRAWER
  // ----------------------------------------------------------
  const header = document.getElementById('site-header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  const syncHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });
  syncHeaderScroll();

  if (mobileMenuBtn && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    };

    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenu.classList.toggle('hidden', isOpen);
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileMenu.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        mobileMenuBtn.focus();
      }
    });
  }

  // ----------------------------------------------------------
  // 2. HERO AMBIENT PETALS (Subtle, Non-Distracting)
  // ----------------------------------------------------------
  const petalLayer = document.getElementById('hero-petals');
  if (petalLayer && !prefersReducedMotion()) {
    const colors = ['#D4AF37', '#FAF6EF', '#8FAFC5'];
    for (let i = 0; i < 10; i++) {
      const p = document.createElement('span');
      p.className = 'hero-petal';
      const size = 6 + (i % 4) * 2;
      p.style.left = `${8 + i * 9}%`;
      p.style.top = '-20px';
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.backgroundColor = colors[i % colors.length];
      p.style.animationDuration = `${11 + (i % 5) * 2.5}s`;
      p.style.animationDelay = `${(i % 6) * 1.4}s`;
      petalLayer.appendChild(p);
    }
  }

  // ----------------------------------------------------------
  // 3. INDEX.HTML 2-ROW CATALOG SHOWCASE RENDERER
  // ----------------------------------------------------------
  const indexTopShelf = document.getElementById('index-shelf-top');
  const indexNewShelf = document.getElementById('index-shelf-new');

  if ((indexTopShelf || indexNewShelf) && window.ZERION_CATALOG && window.ZERION_CATALOG_UI) {
    const { themes } = window.ZERION_CATALOG;
    const { renderCardHTML, bindShelfControls } = window.ZERION_CATALOG_UI;

    if (indexTopShelf) {
      const topRanked = themes
        .filter((t) => typeof t.topRank === 'number')
        .sort((a, b) => a.topRank - b.topRank)
        .slice(0, 5);
      indexTopShelf.innerHTML = topRanked.map((t) => renderCardHTML(t, { showRank: true })).join('');
    }

    if (indexNewShelf) {
      // Diverse curated mix across styles (New releases + Tanpa Foto + Adat + Minimalis + Islami)
      const secondRow = themes
        .filter((t) => t.isNew || t.photoMode === 'tanpa-foto' || t.categories.includes('adat'))
        .sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.popularity - a.popularity)
        .slice(0, 6);
      indexNewShelf.innerHTML = secondRow.map((t) => renderCardHTML(t, { showRank: false })).join('');
    }

    bindShelfControls(document.getElementById('portfolio') || document);
  }

  // ----------------------------------------------------------
  // 4. PRICING COMPARISON TOGGLE
  // ----------------------------------------------------------
  const compareToggle = document.getElementById('compare-toggle');
  const compareTable = document.getElementById('compare-table-wrap');
  compareToggle?.addEventListener('click', () => {
    if (!compareTable) return;
    const expanded = compareToggle.getAttribute('aria-expanded') === 'true';
    compareTable.classList.toggle('hidden', expanded);
    compareToggle.setAttribute('aria-expanded', String(!expanded));
    const label = compareToggle.querySelector('[data-label]');
    if (label) {
      label.textContent = expanded ? 'Lihat Perbandingan Fitur Lengkap' : 'Tutup Perbandingan Fitur';
    }
  });

  // ----------------------------------------------------------
  // 5. ACCESSIBLE TESTIMONIALS CAROUSEL & STAT COUNTERS
  // ----------------------------------------------------------
  const carousel = document.getElementById('testimonial-carousel');
  const slides = Array.from(document.querySelectorAll('[data-testimonial-slide]'));
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  const pauseBtn = document.getElementById('testimonial-pause');
  const statusEl = document.getElementById('testimonial-status');
  const dotButtons = Array.from(document.querySelectorAll('[data-testimonial-dot]'));

  let currentSlide = 0;
  let autoRotate = !prefersReducedMotion();
  let isHoveredOrFocused = false;
  let rotateInterval = null;

  const updateCarousel = (index) => {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === currentSlide;
      slide.classList.toggle('hidden', !active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dotButtons.forEach((dot, i) => {
      const active = i === currentSlide;
      dot.setAttribute('aria-current', active ? 'true' : 'false');
      dot.classList.toggle('bg-[#D4AF37]', active);
      dot.classList.toggle('w-8', active);
      dot.classList.toggle('bg-[#CBD5E1]', !active);
      dot.classList.toggle('w-2.5', !active);
    });
    if (statusEl) {
      statusEl.textContent = `Testimoni ${currentSlide + 1} dari ${slides.length}`;
    }
  };

  const stopAutoRotate = () => {
    if (rotateInterval) {
      clearInterval(rotateInterval);
      rotateInterval = null;
    }
  };

  const startAutoRotate = () => {
    stopAutoRotate();
    if (!autoRotate || isHoveredOrFocused || prefersReducedMotion() || slides.length < 2) return;
    rotateInterval = setInterval(() => {
      updateCarousel(currentSlide + 1);
    }, 6000);
  };

  prevBtn?.addEventListener('click', () => {
    updateCarousel(currentSlide - 1);
    startAutoRotate();
  });

  nextBtn?.addEventListener('click', () => {
    updateCarousel(currentSlide + 1);
    startAutoRotate();
  });

  dotButtons.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      updateCarousel(idx);
      startAutoRotate();
    });
  });

  pauseBtn?.addEventListener('click', () => {
    autoRotate = !autoRotate;
    pauseBtn.setAttribute('aria-pressed', String(!autoRotate));
    pauseBtn.textContent = autoRotate ? 'Jeda Putar Otomatis' : 'Lanjut Putar Otomatis';
    if (autoRotate) {
      startAutoRotate();
    } else {
      stopAutoRotate();
    }
  });

  carousel?.addEventListener('mouseenter', () => {
    isHoveredOrFocused = true;
    stopAutoRotate();
  });
  carousel?.addEventListener('mouseleave', () => {
    isHoveredOrFocused = false;
    startAutoRotate();
  });
  carousel?.addEventListener('focusin', () => {
    isHoveredOrFocused = true;
    stopAutoRotate();
  });
  carousel?.addEventListener('focusout', () => {
    isHoveredOrFocused = false;
    startAutoRotate();
  });
  carousel?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      updateCarousel(currentSlide - 1);
    } else if (e.key === 'ArrowRight') {
      updateCarousel(currentSlide + 1);
    }
  });

  updateCarousel(0);
  startAutoRotate();

  // Animated Stat Counters
  const counters = document.querySelectorAll('[data-count-target]');
  if (counters.length) {
    const animateCounter = (el) => {
      const target = Number(el.dataset.countTarget);
      const suffix = el.dataset.countSuffix || '';
      const decimals = Number(el.dataset.countDecimals || 0);
      if (prefersReducedMotion()) {
        el.textContent = `${target.toFixed(decimals)}${suffix}`;
        return;
      }
      const duration = 1100;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = decimals
          ? `${value.toFixed(decimals)}${suffix}`
          : `${Math.round(value).toLocaleString('id-ID')}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach((c) => obs.observe(c));
    } else {
      counters.forEach(animateCounter);
    }
  }

  // ----------------------------------------------------------
  // 6. ACCESSIBLE FAQ ACCORDION
  // ----------------------------------------------------------
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.getAttribute('data-open') === 'true';

      // Close sibling items for clean editorial rhythm
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.setAttribute('data-open', 'false');
        other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      });

      item.setAttribute('data-open', String(!isOpen));
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // ----------------------------------------------------------
  // 7. FRICTIONLESS WHATSAPP QUICK-ORDER DIALOG
  // ----------------------------------------------------------
  const orderDialog = document.getElementById('order-dialog');
  const orderCloseBtn = document.getElementById('order-close');
  const orderForm = document.getElementById('order-form');
  const orderPkgSelect = document.getElementById('order-package');
  const orderThemeSelect = document.getElementById('order-theme');
  const orderCoupleInput = document.getElementById('order-couple');
  const orderDateInput = document.getElementById('order-date');
  const directWaLink = document.getElementById('order-direct-wa');

  const buildWaUrl = (pkg, theme, couple, date) => {
    const parts = [
      'Halo Zerion Tech Studio, saya ingin konsultasi/pesan undangan digital.',
      pkg ? `Paket: ${pkg}` : '',
      theme ? `Tema pilihan: ${theme}` : '',
      couple ? `Nama mempelai: ${couple}` : '',
      date ? `Rencana tanggal: ${date}` : ''
    ].filter(Boolean);
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(parts.join('\n'))}`;
  };

  const syncDirectLink = () => {
    if (!directWaLink) return;
    directWaLink.href = buildWaUrl(
      orderPkgSelect?.value || '',
      orderThemeSelect?.value || '',
      orderCoupleInput?.value.trim() || '',
      orderDateInput?.value || ''
    );
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-order]');
    if (!trigger) return;
    if (!orderDialog) return;
    const pkg = trigger.dataset.orderPackage || 'Paket Mahkota (Rp 199.000)';
    const theme = trigger.dataset.orderTheme || 'Vintage Navy Luxury';
    if (orderPkgSelect) {
      const hasPkg = Array.from(orderPkgSelect.options).some((o) => o.value === pkg);
      orderPkgSelect.value = hasPkg ? pkg : 'Konsultasi Awal';
    }
    if (orderThemeSelect) {
      let hasTheme = Array.from(orderThemeSelect.options).some((o) => o.value === theme);
      if (!hasTheme && theme.startsWith('Custom Desain')) {
        const opt = document.createElement('option');
        opt.value = theme;
        opt.textContent = theme;
        orderThemeSelect.appendChild(opt);
        hasTheme = true;
      }
      orderThemeSelect.value = hasTheme ? theme : 'Custom Desain';
    }
    syncDirectLink();
    if (typeof orderDialog.showModal === 'function') {
      orderDialog.showModal();
    } else {
      window.open(buildWaUrl(pkg, theme, '', ''), '_blank', 'noopener,noreferrer');
    }
  });

  orderCloseBtn?.addEventListener('click', () => orderDialog?.close());
  orderDialog?.addEventListener('click', (e) => {
    if (e.target === orderDialog) orderDialog.close();
  });

  [orderPkgSelect, orderThemeSelect, orderCoupleInput, orderDateInput].forEach((input) => {
    input?.addEventListener('input', syncDirectLink);
    input?.addEventListener('change', syncDirectLink);
  });

  orderForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const url = buildWaUrl(
      orderPkgSelect?.value || '',
      orderThemeSelect?.value || '',
      orderCoupleInput?.value.trim() || '',
      orderDateInput?.value || ''
    );
    window.open(url, '_blank', 'noopener,noreferrer');
    orderDialog?.close();
  });

  // ----------------------------------------------------------
  // 8. GSAP SCROLL REVEALS (With Reduced Motion & Fallback)
  // ----------------------------------------------------------
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-stagger', {
        opacity: 0,
        y: 22,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });

      document.querySelectorAll('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 24,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true
          }
        });
      });

      if (document.querySelectorAll('.usp-card').length) {
        gsap.from('.usp-card', {
          opacity: 0,
          y: 20,
          duration: 0.5,
          stagger: { each: 0.08, from: 'start', grid: 'auto' },
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#keunggulan',
            start: 'top 85%',
            once: true
          }
        });
      }
    });
  }
})();
