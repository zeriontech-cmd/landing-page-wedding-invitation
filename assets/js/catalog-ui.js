/* ============================================================
   Zerion Tech Studio — Shared Catalog Card & Interactive Modal UI
   Depends on: assets/js/catalog-data.js
   ============================================================ */

(function () {
  if (!window.ZERION_CATALOG) return;
  const { themes, getById } = window.ZERION_CATALOG;

  const encodeBase64Url = (str) => {
    try {
      return btoa(unescape(encodeURIComponent(str)))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
    } catch {
      return '';
    }
  };

  const buildDemoUrl = (theme, mode, guestName) => {
    if (!theme || !theme.url) return '';
    const params = new URLSearchParams();
    const cleaned = (guestName || '').trim();
    if (cleaned) params.set('v', encodeBase64Url(cleaned));
    if (mode === 'open') params.set('open', '1');
    const qs = params.toString();
    return qs ? `${theme.url}?${qs}` : theme.url;
  };

  const escapeHtml = (str) =>
    String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  // Build crisp 4-phone fanned preview composition inside Matboard
  const renderMiniFanMarkup = (theme, variantIdx = 0) => {
    const v = theme.variants[variantIdx] || theme.variants[0];
    const initials = theme.couple
      .split('&')
      .map((s) => s.trim().charAt(0))
      .join('&');
    const isNoPhoto = theme.photoMode === 'tanpa-foto';

    const coverBgStyle = isNoPhoto
      ? `background: ${v.bg}; color: ${v.text};`
      : `background: linear-gradient(180deg, rgba(15,27,41,0.35), ${v.bg}ee), url('${theme.coverImage}') center/cover no-repeat; color: #FDFBF7;`;

    const phone2Content = isNoPhoto
      ? `<div class="w-8 h-8 rounded-full border mx-auto flex items-center justify-center text-[7px] font-serif font-bold" style="border-color:${v.accent}; color:${v.innerText};">${escapeHtml(initials)}</div>
         <div class="space-y-1 mt-1.5 px-1">
           <div class="h-1 w-8 mx-auto rounded-full opacity-70" style="background:${v.innerText};"></div>
           <div class="h-0.5 w-10 mx-auto rounded-full opacity-35" style="background:${v.innerText};"></div>
         </div>`
      : `<div class="w-full h-11 rounded-md overflow-hidden border" style="border-color:${v.accent}55;">
           <img src="${escapeHtml(theme.galleryImage)}" alt="" class="w-full h-full object-cover" loading="lazy">
         </div>
         <div class="mt-1.5 space-y-0.5 text-center">
           <div class="text-[6.5px] font-serif font-bold truncate" style="color:${v.innerText};">${escapeHtml(theme.couple)}</div>
           <div class="h-0.5 w-7 mx-auto rounded-full opacity-40" style="background:${v.innerText};"></div>
         </div>`;

    const phone3Content = isNoPhoto
      ? `<div class="rounded-md p-1.5 border text-center" style="border-color:${v.accent}55; background:${v.bg};">
           <div class="text-[5.5px] uppercase tracking-wider font-ui font-bold" style="color:${v.innerText};">Akad</div>
           <div class="h-0.5 w-6 mx-auto my-1 opacity-40" style="background:${v.innerText};"></div>
           <div class="text-[5px] opacity-75" style="color:${v.innerText};">08.00 WIB</div>
         </div>
         <div class="rounded-full py-0.5 px-1 text-[5px] font-ui font-bold text-center mt-1" style="background:${v.accent}; color:#fff;">Maps</div>`
      : `<div class="w-full h-10 rounded-t-full overflow-hidden border" style="border-color:${v.accent}66;">
           <img src="${escapeHtml(theme.detailImage)}" alt="" class="w-full h-full object-cover" loading="lazy">
         </div>
         <div class="mt-1 px-0.5 space-y-1">
           <div class="h-1 w-full rounded opacity-25" style="background:${v.innerText};"></div>
           <div class="h-2 w-full rounded-sm flex items-center justify-center text-[4.5px] font-bold" style="background:${v.accent}; color:#fff;">Simpan Tanggal</div>
         </div>`;

    const phone4Content = `
      <div class="space-y-1 text-center px-0.5">
        <div class="text-[5.5px] font-ui uppercase tracking-wider font-bold" style="color:${v.innerText};">RSVP</div>
        <div class="h-2.5 w-full rounded border opacity-40" style="border-color:${v.innerText};"></div>
        <div class="h-2.5 w-full rounded border opacity-40" style="border-color:${v.innerText};"></div>
        <div class="h-2.5 w-full rounded-full mt-1" style="background:${v.accent};"></div>
      </div>`;

    return `
      <div class="mini-fan" aria-hidden="true">
        <!-- Screen 1: Cover Gate -->
        <div class="mini-phone mini-phone--lead p-1.5 text-center" style="${coverBgStyle}">
          <div class="text-[4.5px] uppercase tracking-[0.2em] opacity-85 pt-0.5">Undangan</div>
          <div class="my-auto">
            <div class="font-script text-[11px] leading-tight" style="color:${isNoPhoto ? v.accent : '#F0D080'};">${escapeHtml(theme.couple)}</div>
            <div class="text-[4.5px] opacity-80 mt-0.5">Kepada Tamu</div>
          </div>
          <div class="rounded-full py-0.5 px-1 text-[4.5px] font-ui font-bold uppercase tracking-wider" style="background:${v.accent}; color:#FFFFFF;">Buka</div>
        </div>
        <!-- Screen 2: Profile -->
        <div class="mini-phone mini-phone--stack p-1.5" style="background:${v.surface}; color:${v.innerText};">
          <div class="text-[4.5px] uppercase tracking-widest opacity-60 text-center">Mempelai</div>
          <div class="my-auto">${phone2Content}</div>
          <div class="h-0.5 w-5 mx-auto rounded-full opacity-20" style="background:${v.innerText};"></div>
        </div>
        <!-- Screen 3: Event -->
        <div class="mini-phone mini-phone--stack p-1.5" style="background:${v.surface}; color:${v.innerText};">
          <div class="text-[4.5px] uppercase tracking-widest opacity-60 text-center">Acara</div>
          <div class="my-auto">${phone3Content}</div>
          <div class="h-0.5 w-5 mx-auto rounded-full opacity-20" style="background:${v.innerText};"></div>
        </div>
        <!-- Screen 4: RSVP -->
        <div class="mini-phone mini-phone--stack p-1.5" style="background:${v.surface}; color:${v.innerText};">
          <div class="text-[4.5px] uppercase tracking-widest opacity-60 text-center">Kehadiran</div>
          <div class="my-auto">${phone4Content}</div>
          <div class="h-0.5 w-5 mx-auto rounded-full opacity-20" style="background:${v.innerText};"></div>
        </div>
      </div>
    `;
  };

  // Render a single catalog card (for horizontal shelves or responsive grid)
  const renderCardHTML = (theme, options = {}) => {
    const showRank = Boolean(options.showRank && theme.topRank);
    const rankHtml = showRank
      ? `<span class="rank-outline-num" aria-hidden="true">${theme.topRank}</span>`
      : '';
    const wrapperClass = options.isGrid
      ? 'min-w-0'
      : `shelf-item ${showRank ? 'shelf-item-ranked' : ''}`;

    const cornerBadge = theme.photoMode === 'tanpa-foto'
      ? `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 border border-[#DCD5C7] font-ui text-[10px] font-semibold text-[#17283C] shadow-sm">Tanpa Foto</span>`
      : theme.url
        ? `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#17283C]/90 font-ui text-[10px] font-semibold text-[#F0D080] shadow-sm">Live Demo</span>`
        : '';

    const statusSpan = theme.statusTag
      ? `<span class="font-ui text-[11px] font-bold ${theme.statusTag === 'Baru' ? 'text-[#8B600A]' : 'text-[#17283C]'}">${escapeHtml(theme.statusTag)}</span><span class="text-[#C8BFA9]" aria-hidden="true">·</span>`
      : '';

    const maxSwatches = 3;
    const shownVariants = theme.variants.slice(0, maxSwatches);
    const extraCount = theme.variants.length - maxSwatches;

    const swatchesHtml = theme.variants.length > 1
      ? `<div class="flex items-center gap-1.5 ml-auto shrink-0" role="group" aria-label="Pilihan warna ${escapeHtml(theme.name)}">
          ${shownVariants
            .map(
              (v, idx) =>
                `<button type="button" class="swatch-mini-btn" data-card-swatch data-theme-id="${escapeHtml(theme.id)}" data-variant-index="${idx}"
                  aria-label="Warna ${escapeHtml(v.name)}" aria-pressed="${idx === 0 ? 'true' : 'false'}"
                  style="background-color: ${escapeHtml(v.hex)};"></button>`
            )
            .join('')}
          ${extraCount > 0 ? `<span class="font-ui text-[10px] text-[#4A3828]">+${extraCount}</span>` : ''}
        </div>`
      : '';

    return `
      <article class="${wrapperClass}" data-card-container data-theme-id="${escapeHtml(theme.id)}">
        <div class="matboard-stage">
          ${rankHtml}
          <button type="button" class="design-card group focus-visible:outline-none" data-open-design="${escapeHtml(theme.id)}"
            aria-label="Lihat detail dan coba desain ${escapeHtml(theme.name)} (${escapeHtml(theme.photoLabel)}, ${escapeHtml(theme.tier)})">
            <div class="design-matboard">
              <div data-fan-slot class="w-full h-full">
                ${renderMiniFanMarkup(theme, 0)}
              </div>
              ${cornerBadge ? `<div class="absolute top-2.5 right-2.5 z-10">${cornerBadge}</div>` : ''}
              <div class="design-card-hover-cta hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#17283C] text-[#FDFBF7] font-ui text-[10px] font-semibold tracking-wider uppercase shadow-md">
                <svg class="w-3 h-3 text-[#F0D080]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Lihat Preview
              </div>
            </div>
          </button>
        </div>
        <div class="pt-2.5 px-0.5">
          <button type="button" data-open-design="${escapeHtml(theme.id)}"
            class="block w-full text-left font-serif text-[1rem] sm:text-[1.125rem] font-bold text-[#17283C] leading-snug line-clamp-2 hover:text-[#8B600A] transition-colors cursor-pointer">
            ${escapeHtml(theme.name)}
          </button>
          <div class="flex items-center gap-1.5 mt-1 min-h-[20px]">
            ${statusSpan}
            <span class="font-ui text-[11px] text-[#4A3828] truncate">Paket ${escapeHtml(theme.tier)}</span>
            ${swatchesHtml}
          </div>
        </div>
      </article>
    `;
  };

  // Interactive swatch switching inside cards (delegated)
  document.addEventListener('click', (e) => {
    const swatchBtn = e.target.closest('[data-card-swatch]');
    if (swatchBtn) {
      e.stopPropagation();
      e.preventDefault();
      const themeId = swatchBtn.dataset.themeId;
      const variantIdx = Number(swatchBtn.dataset.variantIndex || 0);
      const card = swatchBtn.closest('[data-card-container]');
      const theme = getById(themeId);
      if (!card || !theme) return;

      const fanSlot = card.querySelector('[data-fan-slot]');
      if (fanSlot) {
        fanSlot.innerHTML = renderMiniFanMarkup(theme, variantIdx);
      }
      card.querySelectorAll('[data-card-swatch]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(Number(btn.dataset.variantIndex) === variantIdx));
      });
      card.dataset.selectedVariant = String(variantIdx);
      return;
    }

    const cardTrigger = e.target.closest('[data-open-design]');
    if (cardTrigger) {
      const themeId = cardTrigger.dataset.openDesign;
      const container = cardTrigger.closest('[data-card-container]');
      const variantIdx = container ? Number(container.dataset.selectedVariant || 0) : 0;
      openDesignModal(themeId, variantIdx);
    }
  });

  // ----------------------------------------------------------
  // SHARED PREVIEW MODAL (#design-preview-modal)
  // ----------------------------------------------------------
  let modalTheme = null;
  let modalVariantIdx = 0;
  let modalMode = 'cover'; // 'cover' | 'open'
  let modalSlideIdx = 0; // 0..3 for concept simulator

  const previewDialog = document.getElementById('design-preview-modal');
  const modalCloseBtn = document.getElementById('modal-preview-close');
  const modalIframe = document.getElementById('modal-demo-iframe');
  const modalLoader = document.getElementById('modal-demo-loader');
  const modalConceptStage = document.getElementById('modal-concept-stage');
  const modalGuestInput = document.getElementById('modal-guest-input');
  const modalCoverBtn = document.getElementById('modal-mode-cover');
  const modalOpenBtn = document.getElementById('modal-mode-open');
  const modalPhotoBadge = document.getElementById('modal-photo-badge');
  const modalTierBadge = document.getElementById('modal-tier-badge');
  const modalTitle = document.getElementById('modal-design-title');
  const modalCouple = document.getElementById('modal-design-couple');
  const modalDesc = document.getElementById('modal-design-desc');
  const modalHighlights = document.getElementById('modal-design-highlights');
  const modalVariantsWrap = document.getElementById('modal-variants-wrap');
  const modalMetaFormat = document.getElementById('modal-meta-format');
  const modalMetaStyle = document.getElementById('modal-meta-style');
  const modalMetaTier = document.getElementById('modal-meta-tier');
  const modalOrderBtn = document.getElementById('modal-order-btn');
  const modalFullLink = document.getElementById('modal-full-link');
  const modalConceptNote = document.getElementById('modal-concept-note');
  const modalRelatedGrid = document.getElementById('modal-related-grid');

  const renderConceptSimulator = () => {
    if (!modalConceptStage || !modalTheme) return;
    const v = modalTheme.variants[modalVariantIdx] || modalTheme.variants[0];
    const guestName = (modalGuestInput?.value || '').trim() || 'Bapak Andi & Keluarga';
    const isNoPhoto = modalTheme.photoMode === 'tanpa-foto';
    const initials = modalTheme.couple
      .split('&')
      .map((s) => s.trim().charAt(0))
      .join(' & ');

    const slideLabels = ['Sampul Tamu', 'Profil Mempelai', 'Jadwal Acara', 'RSVP & Amplop'];
    const slideBodies = [
      // Slide 0: Cover Gate
      `<div class="h-full flex flex-col justify-between p-6 text-center relative" style="${
        isNoPhoto
          ? `background:${v.bg}; color:${v.text};`
          : `background:linear-gradient(180deg, rgba(15,27,41,0.45), ${v.bg}f2), url('${escapeHtml(modalTheme.coverImage)}') center/cover no-repeat; color:#FDFBF7;`
      }">
        <div class="pt-5">
          <p class="font-ui text-[10px] uppercase tracking-[0.26em] opacity-85">Undangan Pernikahan</p>
        </div>
        <div class="my-auto py-4 px-3 rounded-[99px_99px_20px_20px] border" style="border-color:${v.accent}88; background:${
          isNoPhoto ? `${v.surface}ee` : 'rgba(15,27,41,0.52)'
        }; color:${isNoPhoto ? v.innerText : '#FDFBF7'};">
          <p class="font-script text-3xl leading-tight" style="color:${isNoPhoto ? v.accent : '#F0D080'};">${escapeHtml(modalTheme.couple)}</p>
          <div class="w-16 h-px mx-auto my-3 opacity-45" style="background:${v.accent};"></div>
          <p class="font-ui text-[10px] uppercase tracking-widest opacity-80">Kepada Yth.</p>
          <p id="concept-live-guest" class="font-serif text-lg font-bold mt-1 leading-snug break-words">${escapeHtml(guestName)}</p>
        </div>
        <button type="button" data-concept-next class="w-full py-2.5 rounded-full font-ui text-[11px] font-bold uppercase tracking-widest shadow-lg cursor-pointer" style="background:${v.accent}; color:#FFFFFF;">
          Buka Undangan
        </button>
      </div>`,

      // Slide 1: Couple Profile
      `<div class="h-full flex flex-col justify-center p-5 text-center space-y-4" style="background:${v.surface}; color:${v.innerText};">
        <p class="font-ui text-[10px] uppercase tracking-[0.22em] opacity-75">Bismillahirrahmanirrahim</p>
        ${
          isNoPhoto
            ? `<div class="w-20 h-20 rounded-full border-2 mx-auto flex items-center justify-center font-serif text-2xl font-bold" style="border-color:${v.accent}; color:${v.accent};">${escapeHtml(initials)}</div>`
            : `<div class="w-36 h-40 mx-auto rounded-[80px_80px_18px_18px] overflow-hidden border-2 shadow-md" style="border-color:${v.accent};">
                 <img src="${escapeHtml(modalTheme.galleryImage)}" alt="" class="w-full h-full object-cover">
               </div>`
        }
        <div>
          <h4 class="font-script text-3xl" style="color:${v.accent};">${escapeHtml(modalTheme.couple)}</h4>
          <p class="font-serif text-sm mt-2 opacity-85 leading-relaxed">Putra-putri tercinta yang memohon doa restu untuk melangkah menuju pernikahan yang sakinah, mawaddah, warahmah.</p>
        </div>
      </div>`,

      // Slide 2: Event Details
      `<div class="h-full flex flex-col justify-center p-5 space-y-3" style="background:${v.surface}; color:${v.innerText};">
        <div class="text-center">
          <p class="font-ui text-[10px] uppercase tracking-[0.22em] opacity-70">Rangkaian Acara</p>
          <h4 class="font-serif text-2xl font-bold mt-1">Akad &amp; Resepsi</h4>
        </div>
        <div class="rounded-2xl p-3.5 border text-center space-y-1" style="border-color:${v.accent}55; background:${v.bg}; color:${v.text};">
          <p class="font-ui text-[10px] uppercase tracking-widest font-bold" style="color:${v.accent};">Akad Nikah</p>
          <p class="font-serif text-base font-bold">Sabtu, 14 November 2026</p>
          <p class="font-ui text-[11px] opacity-80">08.00 – 10.00 WIB · Masjid Agung</p>
        </div>
        <div class="rounded-2xl p-3.5 border text-center space-y-1" style="border-color:${v.accent}55;">
          <p class="font-ui text-[10px] uppercase tracking-widest font-bold" style="color:${v.accent};">Resepsi Pernikahan</p>
          <p class="font-serif text-base font-bold">11.00 – 14.00 WIB</p>
          <p class="font-ui text-[11px] opacity-80">Gedung Pendopo &amp; Taman Kota</p>
        </div>
        <div class="text-center pt-1">
          <span class="inline-block px-4 py-1.5 rounded-full font-ui text-[10px] font-bold uppercase tracking-wider text-white" style="background:${v.accent};">Buka Petunjuk Arah Maps</span>
        </div>
      </div>`,

      // Slide 3: RSVP & Digital Envelope
      `<div class="h-full flex flex-col justify-center p-5 space-y-3" style="background:${v.surface}; color:${v.innerText};">
        <div class="text-center">
          <p class="font-ui text-[10px] uppercase tracking-[0.22em] opacity-70">Konfirmasi &amp; Doa</p>
          <h4 class="font-serif text-2xl font-bold mt-0.5">Kirim Ucapan</h4>
        </div>
        <div class="space-y-2 font-ui text-[11px]">
          <div class="rounded-xl px-3 py-2 border bg-white/80 text-[#1E1C1A]" style="border-color:${v.accent}44;">Nama: ${escapeHtml(guestName)}</div>
          <div class="rounded-xl px-3 py-2 border bg-white/80 text-[#1E1C1A]" style="border-color:${v.accent}44;">Status: InsyaAllah Hadir</div>
          <div class="rounded-xl px-3 py-2 border bg-white/80 text-[#4A3828] italic" style="border-color:${v.accent}44;">"Selamat menempuh hidup baru..."</div>
        </div>
        <div class="rounded-xl p-3 border text-center" style="border-color:${v.accent}66; background:${v.bg}; color:${v.text};">
          <p class="font-ui text-[9px] uppercase tracking-widest opacity-80">Amplop Digital · Salin Instan</p>
          <p class="font-serif text-sm font-bold mt-0.5">BCA · 1234 5678 90</p>
        </div>
      </div>`
    ];

    modalConceptStage.innerHTML = `
      <div class="relative w-full h-full flex flex-col">
        <div class="flex-1 overflow-hidden">${slideBodies[modalSlideIdx]}</div>
        <div class="bg-[#0F1B29]/95 text-[#FDFBF7] px-3 py-2 flex items-center justify-between gap-2 border-t border-white/10">
          <button type="button" data-concept-prev aria-label="Layar sebelumnya" class="w-7 h-7 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/15 cursor-pointer">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <span class="font-ui text-[10px] tracking-wider uppercase text-[#F0D080]">${slideLabels[modalSlideIdx]} (${modalSlideIdx + 1}/4)</span>
          <button type="button" data-concept-next aria-label="Layar berikutnya" class="w-7 h-7 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/15 cursor-pointer">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    `;

    modalConceptStage.querySelectorAll('[data-concept-prev]').forEach((b) =>
      b.addEventListener('click', () => {
        modalSlideIdx = (modalSlideIdx + 3) % 4;
        modalMode = modalSlideIdx === 0 ? 'cover' : 'open';
        syncModalModeButtons();
        renderConceptSimulator();
      })
    );
    modalConceptStage.querySelectorAll('[data-concept-next]').forEach((b) =>
      b.addEventListener('click', () => {
        modalSlideIdx = (modalSlideIdx + 1) % 4;
        modalMode = modalSlideIdx === 0 ? 'cover' : 'open';
        syncModalModeButtons();
        renderConceptSimulator();
      })
    );
  };

  const syncModalModeButtons = () => {
    if (!modalCoverBtn || !modalOpenBtn) return;
    const isCover = modalMode === 'cover';
    modalCoverBtn.setAttribute('aria-pressed', String(isCover));
    modalOpenBtn.setAttribute('aria-pressed', String(!isCover));
    modalCoverBtn.classList.toggle('bg-[#17283C]', isCover);
    modalCoverBtn.classList.toggle('text-[#FDFBF7]', isCover);
    modalCoverBtn.classList.toggle('text-[#1E1C1A]', !isCover);
    modalOpenBtn.classList.toggle('bg-[#17283C]', !isCover);
    modalOpenBtn.classList.toggle('text-[#FDFBF7]', !isCover);
    modalOpenBtn.classList.toggle('text-[#1E1C1A]', isCover);
  };

  const renderModalPreview = () => {
    if (!modalTheme) return;
    const guestName = modalGuestInput ? modalGuestInput.value : 'Bapak Andi & Keluarga';
    syncModalModeButtons();

    if (modalTheme.url && modalIframe) {
      modalConceptStage?.classList.add('hidden');
      if (modalConceptStage) modalConceptStage.hidden = true;
      modalIframe.hidden = false;
      modalIframe.classList.remove('hidden');
      modalLoader?.classList.remove('hidden');
      modalIframe.src = buildDemoUrl(modalTheme, modalMode, guestName);
      if (modalFullLink) {
        modalFullLink.href = buildDemoUrl(modalTheme, modalMode, guestName);
        modalFullLink.classList.remove('hidden');
      }
      modalConceptNote?.classList.add('hidden');
    } else if (modalConceptStage) {
      if (modalIframe) {
        modalIframe.hidden = true;
        modalIframe.classList.add('hidden');
        modalIframe.removeAttribute('src');
      }
      modalLoader?.classList.add('hidden');
      modalConceptStage.hidden = false;
      modalConceptStage.classList.remove('hidden');
      modalSlideIdx = modalMode === 'cover' ? 0 : Math.max(1, modalSlideIdx);
      renderConceptSimulator();
      modalFullLink?.classList.add('hidden');
      modalConceptNote?.classList.remove('hidden');
    }
  };

  const populateModalDetails = () => {
    if (!modalTheme) return;
    const activeVariant = modalTheme.variants[modalVariantIdx] || modalTheme.variants[0];

    if (modalPhotoBadge) modalPhotoBadge.textContent = modalTheme.photoLabel;
    if (modalTierBadge) modalTierBadge.textContent = `Paket ${modalTheme.tier} · ${modalTheme.priceLabel}`;
    if (modalTitle) modalTitle.textContent = modalTheme.name;
    if (modalCouple) modalCouple.textContent = `Contoh Mempelai: ${modalTheme.couple}`;
    if (modalDesc) modalDesc.textContent = modalTheme.description;

    if (modalHighlights) {
      modalHighlights.innerHTML = modalTheme.highlights
        .map(
          (item) =>
            `<li class="flex items-start gap-2.5 text-sm text-[#1E1C1A]">
              <svg class="w-4 h-4 text-[#8B600A] shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span>${escapeHtml(item)}</span>
            </li>`
        )
        .join('');
    }

    if (modalVariantsWrap) {
      if (modalTheme.variants.length > 1) {
        modalVariantsWrap.classList.remove('hidden');
        const list = modalVariantsWrap.querySelector('[data-variant-list]');
        if (list) {
          list.innerHTML = modalTheme.variants
            .map(
              (v, idx) =>
                `<button type="button" data-modal-variant="${idx}" aria-pressed="${idx === modalVariantIdx}"
                  class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border font-ui text-xs cursor-pointer transition ${
                    idx === modalVariantIdx
                      ? 'border-[#17283C] bg-[#17283C] text-[#FDFBF7] font-semibold'
                      : 'border-[#D9D2C5] bg-white text-[#1E1C1A] hover:border-[#17283C]'
                  }">
                  <span class="w-3 h-3 rounded-full border border-white/60" style="background-color:${escapeHtml(v.hex)};"></span>
                  <span>${escapeHtml(v.name)}</span>
                </button>`
            )
            .join('');

          list.querySelectorAll('[data-modal-variant]').forEach((btn) => {
            btn.addEventListener('click', () => {
              modalVariantIdx = Number(btn.dataset.modalVariant || 0);
              populateModalDetails();
              if (!modalTheme.url) renderConceptSimulator();
            });
          });
        }
      } else {
        modalVariantsWrap.classList.add('hidden');
      }
    }

    if (modalMetaFormat) modalMetaFormat.textContent = modalTheme.photoLabel;
    if (modalMetaStyle) modalMetaStyle.textContent = modalTheme.categoryLabels.join(' · ');
    if (modalMetaTier) modalMetaTier.textContent = `${modalTheme.tier} (${activeVariant.name})`;

    if (modalOrderBtn) {
      modalOrderBtn.dataset.orderPackage = modalTheme.orderPackage;
      modalOrderBtn.dataset.orderTheme = modalTheme.name;
    }

    if (modalRelatedGrid) {
      const related = themes
        .filter((t) => t.id !== modalTheme.id)
        .sort((a, b) => {
          const scoreA =
            (a.photoMode === modalTheme.photoMode ? 2 : 0) +
            (a.categories.some((c) => modalTheme.categories.includes(c)) ? 2 : 0);
          const scoreB =
            (b.photoMode === modalTheme.photoMode ? 2 : 0) +
            (b.categories.some((c) => modalTheme.categories.includes(c)) ? 2 : 0);
          return scoreB - scoreA;
        })
        .slice(0, 3);

      modalRelatedGrid.innerHTML = related.map((t) => renderCardHTML(t, { isGrid: true })).join('');
    }
  };

  const openDesignModal = (themeId, variantIdx = 0) => {
    if (!previewDialog) return;
    modalTheme = getById(themeId);
    modalVariantIdx = variantIdx;
    modalMode = 'cover';
    modalSlideIdx = 0;

    populateModalDetails();
    renderModalPreview();

    if (!previewDialog.open && typeof previewDialog.showModal === 'function') {
      previewDialog.showModal();
    }
    previewDialog.scrollTop = 0;
  };

  modalIframe?.addEventListener('load', () => {
    modalLoader?.classList.add('hidden');
  });

  modalCoverBtn?.addEventListener('click', () => {
    modalMode = 'cover';
    modalSlideIdx = 0;
    renderModalPreview();
  });

  modalOpenBtn?.addEventListener('click', () => {
    modalMode = 'open';
    modalSlideIdx = 1;
    renderModalPreview();
  });

  let modalGuestTimer;
  modalGuestInput?.addEventListener('input', () => {
    if (!modalTheme) return;
    if (!modalTheme.url) {
      const liveEl = document.getElementById('concept-live-guest');
      if (liveEl) {
        liveEl.textContent = modalGuestInput.value.trim() || 'Bapak Andi & Keluarga';
      } else {
        modalSlideIdx = 0;
        modalMode = 'cover';
        renderModalPreview();
      }
      return;
    }
    clearTimeout(modalGuestTimer);
    modalGuestTimer = setTimeout(renderModalPreview, 320);
  });

  modalCloseBtn?.addEventListener('click', () => {
    previewDialog?.close();
    if (modalIframe) modalIframe.removeAttribute('src');
  });

  previewDialog?.addEventListener('click', (e) => {
    if (e.target === previewDialog) {
      previewDialog.close();
      if (modalIframe) modalIframe.removeAttribute('src');
    }
  });

  modalOrderBtn?.addEventListener('click', () => {
    if (previewDialog?.open) previewDialog.close();
  });

  // Sync #order-theme select options with all 12 catalog themes
  const populateOrderThemes = () => {
    const orderThemeSelect = document.getElementById('order-theme');
    if (!orderThemeSelect) return;
    const currentVal = orderThemeSelect.value;
    orderThemeSelect.innerHTML = [
      ...themes.map(
        (t) => `<option value="${escapeHtml(t.name)}">${escapeHtml(t.name)} (${escapeHtml(t.photoLabel)})</option>`
      ),
      '<option value="Custom Desain">Request Desain Custom</option>'
    ].join('');
    if (currentVal) orderThemeSelect.value = currentVal;
  };

  // Horizontal Shelf Arrow Navigation Helper
  const bindShelfControls = (root = document) => {
    root.querySelectorAll('[data-shelf-prev], [data-shelf-next]').forEach((btn) => {
      if (btn.dataset.bound === '1') return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.shelfPrev || btn.dataset.shelfNext;
        const track = document.getElementById(targetId);
        if (!track) return;
        const direction = btn.hasAttribute('data-shelf-next') ? 1 : -1;
        const step = Math.max(260, track.clientWidth * 0.72);
        track.scrollBy({ left: direction * step, behavior: 'smooth' });
      });
    });
  };

  populateOrderThemes();
  bindShelfControls();

  window.ZERION_CATALOG_UI = {
    renderCardHTML,
    openDesignModal,
    bindShelfControls,
    escapeHtml
  };
})();
