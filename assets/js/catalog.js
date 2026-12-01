/* ============================================================
   Zerion Tech Studio — Dedicated Catalog Page Controller (design.html)
   Depends on: catalog-data.js, catalog-ui.js
   ============================================================ */

(function () {
  if (!window.ZERION_CATALOG || !window.ZERION_CATALOG_UI) return;

  const { themes, styleFilters, tierFilters, colorFilters } = window.ZERION_CATALOG;
  const { renderCardHTML, bindShelfControls, escapeHtml } = window.ZERION_CATALOG_UI;

  const browseView = document.getElementById('catalog-browse-view');
  const gridView = document.getElementById('catalog-grid-view');
  if (!browseView || !gridView) return;

  const searchInput = document.getElementById('catalog-search');
  const searchClearBtn = document.getElementById('catalog-search-clear');
  const formatButtons = document.querySelectorAll('[data-format-btn]');
  const pillStrip = document.getElementById('catalog-pill-strip');

  const gridHeading = document.getElementById('catalog-grid-heading');
  const gridCount = document.getElementById('catalog-grid-count');
  const resetAllBtn = document.getElementById('catalog-reset-btn');
  const colorStrip = document.getElementById('catalog-color-strip');
  const sortSelect = document.getElementById('catalog-sort');
  const gridContainer = document.getElementById('catalog-grid-cards');
  const emptyState = document.getElementById('catalog-empty-state');
  const loadMoreWrap = document.getElementById('catalog-loadmore-wrap');
  const loadMoreBtn = document.getElementById('catalog-loadmore-btn');
  const customBannerBtn = document.getElementById('catalog-custom-wa-btn');

  // Read initial state from URL query params
  const urlParams = new URLSearchParams(window.location.search);
  const state = {
    photoMode: urlParams.get('format') || 'semua',
    style: urlParams.get('style') || 'semua',
    tier: urlParams.get('tier') || null,
    color: urlParams.get('color') || null,
    query: urlParams.get('q') || '',
    sort: urlParams.get('sort') || 'rekomendasi',
    batchLimit: 12
  };

  if (searchInput && state.query) searchInput.value = state.query;
  if (sortSelect && state.sort) sortSelect.value = state.sort;

  const syncUrlParams = () => {
    const p = new URLSearchParams();
    if (state.photoMode !== 'semua') p.set('format', state.photoMode);
    if (state.style !== 'semua') p.set('style', state.style);
    if (state.tier) p.set('tier', state.tier);
    if (state.color) p.set('color', state.color);
    if (state.query.trim()) p.set('q', state.query.trim());
    if (state.sort !== 'rekomendasi') p.set('sort', state.sort);
    const qs = p.toString();
    const target = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState({}, '', target);
  };

  const isFiltered = () =>
    state.photoMode !== 'semua' ||
    state.style !== 'semua' ||
    Boolean(state.tier) ||
    Boolean(state.color) ||
    state.query.trim().length > 0;

  const matchesBaseCriteria = (theme, ignoreColor = false) => {
    if (state.photoMode !== 'semua' && theme.photoMode !== state.photoMode) return false;
    if (state.style !== 'semua' && !theme.categories.includes(state.style)) return false;
    if (state.tier && theme.tier !== state.tier) return false;
    if (!ignoreColor && state.color && !theme.colors.includes(state.color)) return false;

    const q = state.query.trim().toLowerCase();
    if (q) {
      const haystack = [
        theme.name,
        theme.couple,
        theme.photoLabel,
        theme.tier,
        theme.badge,
        theme.description,
        ...theme.categoryLabels,
        ...theme.colors,
        ...theme.variants.map((v) => v.name)
      ]
        .join(' ')
        .toLowerCase();
      const tokens = q.split(/\s+/).filter(Boolean);
      if (!tokens.every((tok) => haystack.includes(tok))) return false;
    }
    return true;
  };

  const sortThemes = (list) => {
    const copy = [...list];
    if (state.sort === 'populer') {
      return copy.sort((a, b) => b.popularity - a.popularity);
    }
    if (state.sort === 'terbaru') {
      return copy.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.popularity - a.popularity);
    }
    if (state.sort === 'termurah') {
      return copy.sort((a, b) => a.priceNumber - b.priceNumber || b.popularity - a.popularity);
    }
    // Rekomendasi: ranked items first, then new, then popularity
    return copy.sort((a, b) => {
      const rankA = a.topRank || 99;
      const rankB = b.topRank || 99;
      if (rankA !== rankB) return rankA - rankB;
      return Number(b.isNew) - Number(a.isNew) || b.popularity - a.popularity;
    });
  };

  // Render Top Filter Pill Bar (Style pills | Tier pills)
  const renderPillStrip = () => {
    if (!pillStrip) return;
    const styleBtns = styleFilters
      .map((f) => {
        const pressed = state.style === f.key && !state.tier;
        return `<button type="button" class="filter-pill" data-style-pill="${escapeHtml(f.key)}" aria-pressed="${pressed}">
          ${escapeHtml(f.label)}
        </button>`;
      })
      .join('');

    const tierBtns = tierFilters
      .map((t) => {
        const pressed = state.tier === t.key;
        return `<button type="button" class="filter-pill" data-tier-pill="${escapeHtml(t.key)}" aria-pressed="${pressed}">
          ${escapeHtml(t.label)}
        </button>`;
      })
      .join('');

    pillStrip.innerHTML = `
      ${styleBtns}
      <span class="h-6 w-px bg-[#D9D2C5] mx-1 shrink-0" aria-hidden="true"></span>
      ${tierBtns}
    `;

    pillStrip.querySelectorAll('[data-style-pill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.stylePill;
        if (key === 'semua') {
          state.style = 'semua';
          state.tier = null;
          state.color = null;
        } else {
          state.style = state.style === key ? 'semua' : key;
          state.tier = null;
        }
        state.batchLimit = 12;
        updateCatalogUI();
      });
    });

    pillStrip.querySelectorAll('[data-tier-pill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.tierPill;
        state.tier = state.tier === key ? null : key;
        state.batchLimit = 12;
        updateCatalogUI();
      });
    });
  };

  const renderFormatToggle = () => {
    formatButtons.forEach((btn) => {
      const active = btn.dataset.formatBtn === state.photoMode;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('bg-[#17283C]', active);
      btn.classList.toggle('text-[#FDFBF7]', active);
      btn.classList.toggle('shadow-sm', active);
      btn.classList.toggle('text-[#4A3828]', !active);
    });
  };

  // Render Browse Mode (Curated Shelves)
  const renderBrowseShelves = () => {
    const shelves = [
      {
        id: 'shelf-top-studio',
        title: 'Top Pilihan Studio',
        subtitle: 'Desain favorit yang paling sering dipilih calon pengantin',
        showRank: true,
        items: themes
          .filter((t) => typeof t.topRank === 'number')
          .sort((a, b) => a.topRank - b.topRank)
          .slice(0, 5)
      },
      {
        id: 'shelf-new-release',
        title: 'Koleksi Terbaru',
        subtitle: 'Nuansa segar untuk resepsi modern, floral, hingga adat',
        showRank: false,
        items: themes.filter((t) => t.isNew).sort((a, b) => b.popularity - a.popularity)
      },
      {
        id: 'shelf-tanpa-foto',
        title: 'Edisi Tanpa Foto (Syar’i Friendly)',
        subtitle: 'Tetap anggun dan berkarakter tanpa menampilkan foto mempelai',
        showRank: false,
        quickAction: { label: 'Lihat semua Tanpa Foto', type: 'format', value: 'tanpa-foto' },
        items: themes.filter((t) => t.photoMode === 'tanpa-foto')
      },
      {
        id: 'shelf-adat',
        title: 'Adat & Tradisi Nusantara',
        subtitle: 'Ornamen Jawa, Sunda, dan Minang yang sakral dan berwibawa',
        showRank: false,
        quickAction: { label: 'Lihat semua Adat', type: 'style', value: 'adat' },
        items: themes.filter((t) => t.categories.includes('adat'))
      },
      {
        id: 'shelf-minimalis-editorial',
        title: 'Minimalis & Modern Editorial',
        subtitle: 'Tipografi bersih dan komposisi majalah kontemporer',
        showRank: false,
        quickAction: { label: 'Lihat semua Minimalis', type: 'style', value: 'minimalis' },
        items: themes.filter((t) => t.categories.includes('minimalis') || t.categories.includes('editorial'))
      }
    ];

    browseView.innerHTML = shelves
      .map(
        (shelf) => `
        <section class="space-y-4">
          <div class="flex items-end justify-between gap-4">
            <div>
              <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 class="font-serif text-2xl sm:text-3xl font-bold text-[#17283C]">${escapeHtml(shelf.title)}</h2>
                ${
                  shelf.quickAction
                    ? `<button type="button" data-shelf-filter="${escapeHtml(shelf.quickAction.type)}" data-shelf-val="${escapeHtml(shelf.quickAction.value)}"
                        class="inline-flex items-center gap-1 font-ui text-xs font-semibold text-[#8B600A] hover:underline underline-offset-4 cursor-pointer">
                        ${escapeHtml(shelf.quickAction.label)}
                        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
                      </button>`
                    : ''
                }
              </div>
              <p class="font-ui text-xs text-[#4A3828] mt-1">${escapeHtml(shelf.subtitle)}</p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <button type="button" data-shelf-prev="${escapeHtml(shelf.id)}" aria-label="Geser ${escapeHtml(shelf.title)} ke kiri"
                class="w-9 h-9 rounded-full border border-[#D9D2C5] bg-white text-[#17283C] hover:border-[#17283C] flex items-center justify-center cursor-pointer transition">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
              </button>
              <button type="button" data-shelf-next="${escapeHtml(shelf.id)}" aria-label="Geser ${escapeHtml(shelf.title)} ke kanan"
                class="w-9 h-9 rounded-full border border-[#D9D2C5] bg-white text-[#17283C] hover:border-[#17283C] flex items-center justify-center cursor-pointer transition">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
              </button>
            </div>
          </div>

          <div id="${escapeHtml(shelf.id)}" class="design-shelf-track" role="region" aria-label="${escapeHtml(shelf.title)}">
            ${shelf.items.map((t) => renderCardHTML(t, { showRank: shelf.showRank })).join('')}
          </div>
        </section>
      `
      )
      .join('');

    bindShelfControls(browseView);

    browseView.querySelectorAll('[data-shelf-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.shelfFilter;
        const val = btn.dataset.shelfVal;
        if (type === 'format') state.photoMode = val;
        if (type === 'style') state.style = val;
        state.batchLimit = 12;
        updateCatalogUI();
        window.scrollTo({ top: document.getElementById('katalog-controls')?.offsetTop - 90 || 0, behavior: 'smooth' });
      });
    });
  };

  const renderColorStrip = (baseMatchedThemes) => {
    if (!colorStrip) return;
    const availableColors = new Set(baseMatchedThemes.flatMap((t) => t.colors));
    // Reset chosen color if no longer valid
    if (state.color && !availableColors.has(state.color)) {
      state.color = null;
    }

    const allDot = `
      <button type="button" data-color-key="" aria-pressed="${!state.color}" aria-label="Semua warna"
        class="px-2.5 h-6 rounded-full border font-ui text-[11px] font-medium cursor-pointer transition ${
          !state.color ? 'bg-[#17283C] text-[#FDFBF7] border-[#17283C]' : 'bg-white text-[#4A3828] border-[#D9D2C5] hover:border-[#17283C]'
        }">
        Semua
      </button>`;

    const dots = colorFilters
      .map((c) => {
        const enabled = availableColors.has(c.key);
        const active = state.color === c.key;
        return `<button type="button" class="color-dot-btn" data-color-key="${escapeHtml(c.key)}"
          aria-label="Filter warna ${escapeHtml(c.label)}" aria-pressed="${active}"
          title="${escapeHtml(c.label)}" ${enabled ? '' : 'disabled'}
          style="background-color:${escapeHtml(c.hex)}; border:1px solid ${escapeHtml(c.border)};"></button>`;
      })
      .join('');

    colorStrip.innerHTML = `<span class="font-ui text-[11px] uppercase tracking-wider font-semibold text-[#4A3828] mr-1">Warna:</span>${allDot}${dots}`;

    colorStrip.querySelectorAll('[data-color-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.colorKey || null;
        state.color = state.color === k ? null : k;
        updateCatalogUI();
      });
    });
  };

  const buildHeadingText = () => {
    const parts = [];
    if (state.query.trim()) parts.push(`Hasil "${state.query.trim()}"`);
    if (state.style !== 'semua') {
      const st = styleFilters.find((s) => s.key === state.style);
      if (st) parts.push(st.label);
    }
    if (state.photoMode === 'dengan-foto') parts.push('Dengan Foto');
    if (state.photoMode === 'tanpa-foto') parts.push('Tanpa Foto (Syar’i)');
    if (state.tier) parts.push(`Paket ${state.tier}`);
    if (state.color) {
      const col = colorFilters.find((c) => c.key === state.color);
      if (col) parts.push(`Warna ${col.label}`);
    }
    return parts.length ? parts.join(' · ') : 'Semua Desain';
  };

  const renderGridMode = () => {
    const baseMatches = themes.filter((t) => matchesBaseCriteria(t, true));
    renderColorStrip(baseMatches);

    const finalMatches = sortThemes(baseMatches.filter((t) => matchesBaseCriteria(t, false)));

    if (gridHeading) gridHeading.textContent = buildHeadingText();
    if (gridCount) gridCount.textContent = `${finalMatches.length} desain tersedia`;

    if (!finalMatches.length) {
      gridContainer.innerHTML = '';
      emptyState.classList.remove('hidden');
      loadMoreWrap.classList.add('hidden');
      return;
    }

    emptyState.classList.add('hidden');
    const visible = finalMatches.slice(0, state.batchLimit);
    gridContainer.innerHTML = visible.map((t) => renderCardHTML(t, { isGrid: true })).join('');

    const remaining = finalMatches.length - visible.length;
    if (remaining > 0) {
      loadMoreWrap.classList.remove('hidden');
      loadMoreBtn.textContent = `Muat ${remaining} Desain Lainnya`;
    } else {
      loadMoreWrap.classList.add('hidden');
    }
  };

  const updateCustomBannerContext = () => {
    if (!customBannerBtn) return;
    const contextHint = [
      state.photoMode !== 'semua' ? state.photoMode : '',
      state.style !== 'semua' ? state.style : '',
      state.query.trim()
    ]
      .filter(Boolean)
      .join(', ');
    customBannerBtn.dataset.orderTheme = contextHint ? `Custom Desain (Referensi: ${contextHint})` : 'Custom Desain';
  };

  const updateCatalogUI = () => {
    syncUrlParams();
    renderFormatToggle();
    renderPillStrip();
    updateCustomBannerContext();

    if (searchClearBtn) {
      searchClearBtn.classList.toggle('hidden', state.query.trim().length === 0);
    }

    if (isFiltered()) {
      browseView.classList.add('hidden');
      gridView.classList.remove('hidden');
      renderGridMode();
    } else {
      gridView.classList.add('hidden');
      browseView.classList.remove('hidden');
    }
  };

  // Event listeners
  formatButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.photoMode = btn.dataset.formatBtn || 'semua';
      state.batchLimit = 12;
      updateCatalogUI();
    });
  });

  let searchTimer;
  searchInput?.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = searchInput.value;
      state.batchLimit = 12;
      updateCatalogUI();
    }, 180);
  });

  searchClearBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    state.query = '';
    updateCatalogUI();
    searchInput?.focus();
  });

  sortSelect?.addEventListener('change', () => {
    state.sort = sortSelect.value;
    updateCatalogUI();
  });

  const resetAllFilters = () => {
    state.photoMode = 'semua';
    state.style = 'semua';
    state.tier = null;
    state.color = null;
    state.query = '';
    state.sort = 'rekomendasi';
    state.batchLimit = 12;
    if (searchInput) searchInput.value = '';
    if (sortSelect) sortSelect.value = 'rekomendasi';
    updateCatalogUI();
  };

  resetAllBtn?.addEventListener('click', resetAllFilters);

  document.querySelectorAll('[data-reset-catalog]').forEach((btn) => {
    btn.addEventListener('click', resetAllFilters);
  });

  document.querySelectorAll('[data-suggest-query]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.suggestQuery || '';
      state.photoMode = 'semua';
      state.style = 'semua';
      state.tier = null;
      state.color = null;
      state.query = q;
      if (searchInput) searchInput.value = q;
      updateCatalogUI();
    });
  });

  loadMoreBtn?.addEventListener('click', () => {
    state.batchLimit += 12;
    renderGridMode();
  });

  // Initial Render
  renderBrowseShelves();
  updateCatalogUI();
})();
