/* ============================================================
   Zerion Tech Studio — Centralized Catalog Data (12 Curated Themes)
   Shared by index.html (2-row showcase) and design.html (full catalog)
   ============================================================ */

(function () {
  const CATALOG_THEMES = [
    {
      id: 'vintage',
      slug: 'vintage-navy-luxury',
      name: 'Vintage Navy Luxury',
      couple: 'Rohman & Hanipah',
      badge: 'Edisi Dengan Foto · Flagship',
      photoMode: 'dengan-foto',
      photoLabel: 'Dengan Foto',
      categories: ['klasik', 'elegan'],
      categoryLabels: ['Klasik & Vintage', 'Elegan'],
      tier: 'Mahkota',
      priceNumber: 199000,
      priceLabel: 'Mulai Rp 199.000',
      orderPackage: 'Paket Mahkota (Rp 199.000)',
      colors: ['navy', 'emas', 'ivory'],
      statusTag: 'Favorit',
      topRank: 1,
      isNew: false,
      popularity: 99,
      url: 'demos/vintage-navy/index.html',
      supportsGuestParam: true,
      description:
        'Tampilan dua sisi yang anggun di layar laptop dan ponsel dengan bingkai lengkung klasik, musik latar, hitung mundur, catatan RSVP di Google Sheets, dan amplop digital kartu bank.',
      highlights: [
        'Tampilan serasi di layar ponsel maupun laptop',
        'Amplop digital kartu bank dengan tombol salin instan',
        'Transisi halus dengan taburan kelopak bunga keemasan'
      ],
      variants: [
        { name: 'Navy & Emas', hex: '#17283C', bg: '#17283C', surface: '#FDFBF7', accent: '#D4AF37', text: '#FDFBF7', innerText: '#17283C' },
        { name: 'Burgundy & Emas', hex: '#5A1B2A', bg: '#5A1B2A', surface: '#FDFBF7', accent: '#E5C366', text: '#FDFBF7', innerText: '#5A1B2A' },
        { name: 'Emerald & Emas', hex: '#183A32', bg: '#183A32', surface: '#FDFBF7', accent: '#D4AF37', text: '#FDFBF7', innerText: '#183A32' }
      ],
      styleMood: 'arch',
      coverImage: 'assets/images/left_showcase_11zon.jpg',
      galleryImage: 'assets/images/couple_banner.jpg',
      detailImage: 'assets/images/cover_decor.jpg'
    },
    {
      id: 'rustic',
      slug: 'rustic-botanical-ivory',
      name: 'Rustic Botanical Ivory',
      couple: 'Raka & Sekar',
      badge: 'Edisi Tanpa Foto · Syar’i Friendly',
      photoMode: 'tanpa-foto',
      photoLabel: 'Tanpa Foto',
      categories: ['floral', 'minimalis'],
      categoryLabels: ['Floral & Botani', 'Minimalis'],
      tier: 'Sakura',
      priceNumber: 99000,
      priceLabel: 'Mulai Rp 99.000',
      orderPackage: 'Paket Sakura (Rp 99.000)',
      colors: ['ivory', 'sage', 'emas'],
      statusTag: 'Favorit',
      topRank: 2,
      isNew: false,
      popularity: 96,
      url: 'demos/rustic-ivory.html',
      supportsGuestParam: true,
      description:
        'Dirancang khusus untuk pasangan yang menginginkan undangan tanpa foto namun tetap terasa hangat lewat tekstur kertas perkamen dan ilustrasi botani sage.',
      highlights: [
        '100% anggun tanpa menampilkan foto mempelai',
        'Monogram inisial bergaya klasik di bingkai lengkung',
        'Form konfirmasi kehadiran & penunjuk arah Maps'
      ],
      variants: [
        { name: 'Sage Ivory', hex: '#4B5E4A', bg: '#FAF7F0', surface: '#FFFDF8', accent: '#4B5E4A', text: '#27231F', innerText: '#4B5E4A' },
        { name: 'Warm Parchment', hex: '#8B600A', bg: '#F4EDE0', surface: '#FDFBF7', accent: '#8B600A', text: '#27231F', innerText: '#8B600A' }
      ],
      styleMood: 'botanical',
      coverImage: 'assets/images/bg_parchment.jpg',
      galleryImage: 'assets/images/bg_arch_frame.jpg',
      detailImage: 'assets/images/bg_parchment.jpg'
    },
    {
      id: 'editorial',
      slug: 'editorial-noir-gold',
      name: 'Editorial Noir & Gold',
      couple: 'Dimas & Nadia',
      badge: 'Edisi Dengan Foto · Modern Majalah',
      photoMode: 'dengan-foto',
      photoLabel: 'Dengan Foto',
      categories: ['editorial', 'elegan'],
      categoryLabels: ['Modern Editorial', 'Elegan'],
      tier: 'Mahkota',
      priceNumber: 199000,
      priceLabel: 'Mulai Rp 199.000',
      orderPackage: 'Paket Mahkota (Rp 199.000)',
      colors: ['hitam', 'emas'],
      statusTag: 'Baru',
      topRank: 3,
      isNew: true,
      popularity: 93,
      url: 'demos/editorial-noir.html',
      supportsGuestParam: true,
      description:
        'Estetika majalah monokrom kontras tinggi dengan tipografi editorial tegas, tata letak galeri foto bersih, dan aksen emas hangat.',
      highlights: [
        'Nuansa gelap editorial yang berkarakter & eksklusif',
        'Komposisi foto ala lookbook pernikahan modern',
        'Konfirmasi kehadiran & amplop digital terintegrasi'
      ],
      variants: [
        { name: 'Noir & Emas', hex: '#141414', bg: '#121212', surface: '#1E1D1B', accent: '#D4AF37', text: '#FAF8F4', innerText: '#F0D080' },
        { name: 'Espresso Dark', hex: '#2B211C', bg: '#231A16', surface: '#2F241F', accent: '#E5C366', text: '#FAF8F4', innerText: '#F0D080' }
      ],
      styleMood: 'editorial',
      coverImage: 'assets/images/couple_quote.jpg',
      galleryImage: 'assets/images/gallery_1.jpg',
      detailImage: 'assets/images/gallery_3.jpg'
    },
    {
      id: 'blush-rose',
      slug: 'blush-rose-botanical',
      name: 'Blush Rose Botanical',
      couple: 'Raka & Sekar',
      badge: 'Edisi Dengan Foto · Floral Romantis',
      photoMode: 'dengan-foto',
      photoLabel: 'Dengan Foto',
      categories: ['floral', 'klasik'],
      categoryLabels: ['Floral & Botani', 'Klasik & Vintage'],
      tier: 'Mahkota',
      priceNumber: 199000,
      priceLabel: 'Mulai Rp 199.000',
      orderPackage: 'Paket Mahkota (Rp 199.000)',
      colors: ['rose', 'burgundy', 'ivory', 'emas'],
      statusTag: 'Baru',
      topRank: null,
      isNew: true,
      popularity: 92,
      url: 'demos/theme-pink/index.html',
      supportsGuestParam: true,
      description:
        'Nuansa dusty rose dan blush floral dengan tirai tangkai bunga yang menyibak lembut saat undangan dibuka, lengkap dengan musik latar dan amplop digital.',
      highlights: [
        'Tirai tangkai bunga animasi halus saat sampul dibuka',
        'Palet dusty rose & sage yang romantis dan hangat',
        'Amplop digital & konfirmasi kehadiran terintegrasi'
      ],
      variants: [
        { name: 'Dusty Rose & Burgundy', hex: '#9E6374', bg: '#6D3B4C', surface: '#FDF8F9', accent: '#9E6374', text: '#FDF8F9', innerText: '#6D3B4C' },
        { name: 'Blush Cream', hex: '#D48A9B', bg: '#7A394A', surface: '#FDF8F9', accent: '#D4AF37', text: '#FDF8F9', innerText: '#7A394A' }
      ],
      styleMood: 'botanical',
      coverImage: 'demos/theme-pink/assets/images/cover_pink.jpg',
      galleryImage: 'demos/theme-pink/assets/images/left_showcase_pink.jpg',
      detailImage: 'demos/theme-pink/assets/images/gallery_1.jpg'
    },
    {
      id: 'keraton-heritage',
      slug: 'keraton-jogja-heritage',
      name: 'Keraton Jogja Heritage',
      couple: 'Bagas & Larasati',
      badge: 'Adat Nusantara · Dengan Foto',
      photoMode: 'dengan-foto',
      photoLabel: 'Dengan Foto',
      categories: ['adat', 'elegan'],
      categoryLabels: ['Adat & Tradisi', 'Elegan'],
      tier: 'Berlian',
      priceNumber: 399000,
      priceLabel: 'Mulai Rp 399.000',
      orderPackage: 'Paket Berlian (Rp 399.000)',
      colors: ['cokelat', 'emas', 'ivory'],
      statusTag: 'Favorit',
      topRank: 4,
      isNew: false,
      popularity: 91,
      url: null,
      supportsGuestParam: true,
      description:
        'Nuansa sogan cokelat keraton dengan ornamen gunungan halus, serasi untuk prosesi akad adat Jawa, panggih, hingga resepsi keluarga besar.',
      highlights: [
        'Ornamen Jawa klasik yang halus dan tidak berlebihan',
        'Bisa disesuaikan untuk foto busana adat atau kebaya',
        'Dukungan susunan acara multi-sesi (Midodareni, Akad, Resepsi)'
      ],
      variants: [
        { name: 'Sogan Keraton', hex: '#4A3122', bg: '#3B2619', surface: '#F9F3E9', accent: '#D4AF37', text: '#FDFBF7', innerText: '#4A3122' },
        { name: 'Maroon Jawa', hex: '#5D1E26', bg: '#4E171F', surface: '#FAF4EE', accent: '#D4AF37', text: '#FDFBF7', innerText: '#5D1E26' },
        { name: 'Navy Batik', hex: '#1B2D42', bg: '#17283C', surface: '#F7F4EC', accent: '#D4AF37', text: '#FDFBF7', innerText: '#17283C' }
      ],
      styleMood: 'adat',
      coverImage: 'assets/images/gallery_2.jpg',
      galleryImage: 'assets/images/couple_banner.jpg',
      detailImage: 'assets/images/bg_vintage_floral.jpg'
    },
    {
      id: 'sage-linen',
      slug: 'sage-linen-tanpa-foto',
      name: 'Sage Linen Tanpa Foto',
      couple: 'Fajar & Aulia',
      badge: 'Minimalis · Tanpa Foto',
      photoMode: 'tanpa-foto',
      photoLabel: 'Tanpa Foto',
      categories: ['minimalis', 'islami'],
      categoryLabels: ['Minimalis', 'Islami'],
      tier: 'Sakura',
      priceNumber: 99000,
      priceLabel: 'Mulai Rp 99.000',
      orderPackage: 'Paket Sakura (Rp 99.000)',
      colors: ['sage', 'ivory'],
      statusTag: null,
      topRank: 5,
      isNew: false,
      popularity: 88,
      url: null,
      supportsGuestParam: true,
      description:
        'Undangan tenang bernuansa linen hijau zaitun dan krem pucat tanpa foto mempelai. Nyaman dibaca keluarga dari berbagai usia dengan tipografi jernih.',
      highlights: [
        'Tampilan ringan, bersih, dan fokus pada informasi acara',
        'Monogram kaligrafi halus pengganti foto mempelai',
        'Tombol simpan jadwal langsung ke kalender ponsel'
      ],
      variants: [
        { name: 'Sage Linen', hex: '#5E715C', bg: '#F3F5F0', surface: '#FFFFFF', accent: '#4A5D48', text: '#243023', innerText: '#4A5D48' },
        { name: 'Sand Cream', hex: '#A58E72', bg: '#F7F3EC', surface: '#FFFFFF', accent: '#8B600A', text: '#2B241E', innerText: '#8B600A' }
      ],
      styleMood: 'minimalis',
      coverImage: 'assets/images/bg_parchment.jpg',
      galleryImage: 'assets/images/bg_arch_frame.jpg',
      detailImage: 'assets/images/bg_parchment.jpg'
    },
    {
      id: 'burgundy-velvet',
      slug: 'burgundy-velvet-classic',
      name: 'Burgundy Velvet Classic',
      couple: 'Kevin & Clarissa',
      badge: 'Klasik · Dengan Foto',
      photoMode: 'dengan-foto',
      photoLabel: 'Dengan Foto',
      categories: ['klasik', 'floral'],
      categoryLabels: ['Klasik & Vintage', 'Floral & Botani'],
      tier: 'Mahkota',
      priceNumber: 199000,
      priceLabel: 'Mulai Rp 199.000',
      orderPackage: 'Paket Mahkota (Rp 199.000)',
      colors: ['burgundy', 'emas', 'ivory'],
      statusTag: 'Baru',
      topRank: 6,
      isNew: true,
      popularity: 86,
      url: null,
      supportsGuestParam: true,
      description:
        'Perpaduan warna anggur merah tua yang romantis dengan kertas gading dan bingkai garis tipis keemasan untuk resepsi malam yang intim.',
      highlights: [
        'Kontras elegan antara merah marun tua dan kertas krem',
        'Galeri foto cerita cinta lengkap dengan keterangan momen',
        'Amplop digital dan titip kado fisik ke alamat rumah'
      ],
      variants: [
        { name: 'Burgundy Velvet', hex: '#631D2D', bg: '#571827', surface: '#FDF9F5', accent: '#D4AF37', text: '#FDFBF7', innerText: '#631D2D' },
        { name: 'Rosewood', hex: '#883847', bg: '#732D3B', surface: '#FDF9F5', accent: '#E2B86B', text: '#FDFBF7', innerText: '#732D3B' }
      ],
      styleMood: 'arch',
      coverImage: 'assets/images/gallery_4.jpg',
      galleryImage: 'assets/images/couple_quote.jpg',
      detailImage: 'assets/images/cover_decor.jpg'
    },
    {
      id: 'sunda-siger',
      slug: 'sunda-siger-ivory',
      name: 'Sunda Siger Ivory',
      couple: 'Ilham & Neng Mira',
      badge: 'Adat Sunda · Tanpa Foto',
      photoMode: 'tanpa-foto',
      photoLabel: 'Tanpa Foto',
      categories: ['adat', 'islami'],
      categoryLabels: ['Adat & Tradisi', 'Islami'],
      tier: 'Mahkota',
      priceNumber: 199000,
      priceLabel: 'Mulai Rp 199.000',
      orderPackage: 'Paket Mahkota (Rp 199.000)',
      colors: ['ivory', 'emas'],
      statusTag: 'Baru',
      topRank: null,
      isNew: true,
      popularity: 84,
      url: null,
      supportsGuestParam: true,
      description:
        'Terinspirasi keanggunan Siger Sunda dalam balutan warna putih gading dan perak keemasan. Tetap sakral dan anggun tanpa foto mempelai.',
      highlights: [
        'Ilustrasi mahkota Siger halus bernuansa garis klasik',
        'Ruang doa walimatul ursy dan profil keluarga besar',
        'Peta lokasi interaktif & konfirmasi kehadiran tamu'
      ],
      variants: [
        { name: 'Ivory Perak Emas', hex: '#C2A362', bg: '#FAF7F1', surface: '#FFFFFF', accent: '#8B600A', text: '#24201A', innerText: '#8B600A' },
        { name: 'Tosca Lembut', hex: '#3D6E70', bg: '#F1F6F6', surface: '#FFFFFF', accent: '#3D6E70', text: '#1C2B2C', innerText: '#3D6E70' }
      ],
      styleMood: 'adat',
      coverImage: 'assets/images/bg_arch_frame.jpg',
      galleryImage: 'assets/images/bg_parchment.jpg',
      detailImage: 'assets/images/bg_arch_frame.jpg'
    },
    {
      id: 'champagne-silk',
      slug: 'champagne-silk-editorial',
      name: 'Champagne Silk Editorial',
      couple: 'Arif & Marsha',
      badge: 'Minimalis · Dengan Foto',
      photoMode: 'dengan-foto',
      photoLabel: 'Dengan Foto',
      categories: ['minimalis', 'editorial'],
      categoryLabels: ['Minimalis', 'Modern Editorial'],
      tier: 'Mahkota',
      priceNumber: 199000,
      priceLabel: 'Mulai Rp 199.000',
      orderPackage: 'Paket Mahkota (Rp 199.000)',
      colors: ['ivory', 'emas', 'cokelat'],
      statusTag: 'Baru',
      topRank: null,
      isNew: true,
      popularity: 82,
      url: null,
      supportsGuestParam: true,
      description:
        'Ruang putih yang lega dengan palet champagne lembut, cocok bagi pasangan yang menyukai foto pre-wedding berjarak rapi seperti album cetak mewah.',
      highlights: [
        'Komposisi tipografi bersih agar foto menjadi sorotan utama',
        'Bagian dresscode tamu lengkap dengan palet warna',
        'Buku ucapan tamu & hitung mundur hari bahagia'
      ],
      variants: [
        { name: 'Champagne Silk', hex: '#D6C5A9', bg: '#FAF6EE', surface: '#FFFFFF', accent: '#8B600A', text: '#26211B', innerText: '#7D633A' },
        { name: 'Warm Pearl', hex: '#B9B1A6', bg: '#F7F5F2', surface: '#FFFFFF', accent: '#4A3828', text: '#1E1C1A', innerText: '#4A3828' }
      ],
      styleMood: 'minimalis',
      coverImage: 'assets/images/bride_sekar.jpg',
      galleryImage: 'assets/images/groom_raka.jpg',
      detailImage: 'assets/images/gallery_1.jpg'
    },
    {
      id: 'andalusia-islami',
      slug: 'andalusia-islami-cream',
      name: 'Andalusia Islami Cream',
      couple: 'Zayd & Khadijah',
      badge: 'Islami · Tanpa Foto',
      photoMode: 'tanpa-foto',
      photoLabel: 'Tanpa Foto',
      categories: ['islami', 'klasik'],
      categoryLabels: ['Islami', 'Klasik & Vintage'],
      tier: 'Sakura',
      priceNumber: 99000,
      priceLabel: 'Mulai Rp 99.000',
      orderPackage: 'Paket Sakura (Rp 99.000)',
      colors: ['ivory', 'emas', 'navy'],
      statusTag: null,
      topRank: null,
      isNew: false,
      popularity: 80,
      url: null,
      supportsGuestParam: true,
      description:
        'Lengkungan geometris halus khas Andalusia dengan kutipan ayat suci Al-Qur’an, tata letak tenang, dan bebas foto untuk menjaga kesakralan.',
      highlights: [
        'Kubah lengkung simetris dengan garis tipis keemasan',
        'Kutipan QS. Ar-Rum ayat 21 & adab menghadiri walimah',
        'Ringan diakses seluruh kerabat dari berbagai daerah'
      ],
      variants: [
        { name: 'Cream Andalusia', hex: '#B89242', bg: '#FBF7EE', surface: '#FFFFFF', accent: '#8B600A', text: '#1E2530', innerText: '#8B600A' },
        { name: 'Midnight Mosque', hex: '#1F3A52', bg: '#16293B', surface: '#FBF7EE', accent: '#D4AF37', text: '#FDFBF7', innerText: '#16293B' }
      ],
      styleMood: 'islami',
      coverImage: 'assets/images/bg_arch_frame.jpg',
      galleryImage: 'assets/images/bg_parchment.jpg',
      detailImage: 'assets/images/bg_vintage_floral.jpg'
    },
    {
      id: 'botanical-rose',
      slug: 'botanical-watercolor-rose',
      name: 'Botanical Watercolor Rose',
      couple: 'Damar & Citra',
      badge: 'Floral · Dengan Foto',
      photoMode: 'dengan-foto',
      photoLabel: 'Dengan Foto',
      categories: ['floral', 'minimalis'],
      categoryLabels: ['Floral & Botani', 'Minimalis'],
      tier: 'Sakura',
      priceNumber: 99000,
      priceLabel: 'Mulai Rp 99.000',
      orderPackage: 'Paket Sakura (Rp 99.000)',
      colors: ['rose', 'ivory', 'sage'],
      statusTag: 'Baru',
      topRank: null,
      isNew: true,
      popularity: 79,
      url: null,
      supportsGuestParam: true,
      description:
        'Sentuhan cat air bunga lembut dengan warna dusty rose hangat dan daun eucalyptus, memberikan kesan taman sore yang ceria dan penuh kasih.',
      highlights: [
        'Nuansa floral pastel yang lembut di mata',
        'Cocok untuk resepsi garden party maupun gedung siang',
        'Lengkap dengan musik latar romantis dan tombol RSVP'
      ],
      variants: [
        { name: 'Dusty Rose', hex: '#B46C78', bg: '#FDF6F7', surface: '#FFFFFF', accent: '#96515D', text: '#2E1E21', innerText: '#96515D' },
        { name: 'Sage Blossom', hex: '#5D7A67', bg: '#F4F8F5', surface: '#FFFFFF', accent: '#486351', text: '#1F2B23', innerText: '#486351' }
      ],
      styleMood: 'botanical',
      coverImage: 'assets/images/gallery_3.jpg',
      galleryImage: 'assets/images/gallery_2.jpg',
      detailImage: 'assets/images/couple_banner.jpg'
    },
    {
      id: 'minang-marawa',
      slug: 'minang-marawa-gold',
      name: 'Minang Marawa Gold',
      couple: 'Farhan & Putri',
      badge: 'Adat Minang · Dengan Foto',
      photoMode: 'dengan-foto',
      photoLabel: 'Dengan Foto',
      categories: ['adat', 'elegan'],
      categoryLabels: ['Adat & Tradisi', 'Elegan'],
      tier: 'Berlian',
      priceNumber: 399000,
      priceLabel: 'Mulai Rp 399.000',
      orderPackage: 'Paket Berlian (Rp 399.000)',
      colors: ['burgundy', 'emas', 'hitam'],
      statusTag: null,
      topRank: null,
      isNew: false,
      popularity: 77,
      url: null,
      supportsGuestParam: true,
      description:
        'Menghadirkan kemegahan ukiran Minangkabau dengan aksen merah marawa dan emas sunting yang gagah, diracik khusus untuk baralek gadang.',
      highlights: [
        'Detil ornamen Rumah Gadang & sulaman emas elegan',
        'Dapat mencantumkan gelar adat serta susunan ninik mamak',
        'Galeri foto beresolusi jernih dan jadwal live streaming'
      ],
      variants: [
        { name: 'Marawa Emas', hex: '#7A1C1C', bg: '#4E1212', surface: '#FBF6EC', accent: '#D4AF37', text: '#FDFBF7', innerText: '#7A1C1C' },
        { name: 'Suntiang Hitam', hex: '#1F1B18', bg: '#1A1715', surface: '#FBF6EC', accent: '#D4AF37', text: '#FDFBF7', innerText: '#1F1B18' }
      ],
      styleMood: 'adat',
      coverImage: 'assets/images/couple_banner.jpg',
      galleryImage: 'assets/images/gallery_4.jpg',
      detailImage: 'assets/images/cover_decor.jpg'
    },
    {
      id: 'monochrome-lookbook',
      slug: 'monochrome-lookbook',
      name: 'Monochrome Lookbook',
      couple: 'Galih & Tara',
      badge: 'Modern · Dengan Foto',
      photoMode: 'dengan-foto',
      photoLabel: 'Dengan Foto',
      categories: ['editorial', 'minimalis'],
      categoryLabels: ['Modern Editorial', 'Minimalis'],
      tier: 'Mahkota',
      priceNumber: 199000,
      priceLabel: 'Mulai Rp 199.000',
      orderPackage: 'Paket Mahkota (Rp 199.000)',
      colors: ['hitam', 'ivory', 'tosca'],
      statusTag: null,
      topRank: null,
      isNew: false,
      popularity: 75,
      url: null,
      supportsGuestParam: true,
      description:
        'Tata letak modern seperti katalog galeri seni: dominasi hitam-putih bersih dengan sentuhan warna aksen pilihan Anda di tombol konfirmasi.',
      highlights: [
        'Tampilan timeless yang cocok untuk foto hitam-putih',
        'Navigasi super cepat langsung ke informasi tanggal & peta',
        'Kartu ucapan digital rapi dengan moderasi kata-kata'
      ],
      variants: [
        { name: 'Hitam & Gading', hex: '#1E1C1A', bg: '#F7F5F2', surface: '#FFFFFF', accent: '#1E1C1A', text: '#1E1C1A', innerText: '#1E1C1A' },
        { name: 'Slate Tosca', hex: '#2F5C61', bg: '#F2F6F6', surface: '#FFFFFF', accent: '#2F5C61', text: '#17283C', innerText: '#2F5C61' }
      ],
      styleMood: 'editorial',
      coverImage: 'assets/images/gallery_1.jpg',
      galleryImage: 'assets/images/bride_sekar.jpg',
      detailImage: 'assets/images/groom_raka.jpg'
    }
  ];

  const STYLE_FILTERS = [
    { key: 'semua', label: 'Semua' },
    { key: 'klasik', label: 'Klasik & Vintage' },
    { key: 'minimalis', label: 'Minimalis' },
    { key: 'floral', label: 'Floral & Botani' },
    { key: 'adat', label: 'Adat & Tradisi' },
    { key: 'editorial', label: 'Modern Editorial' },
    { key: 'islami', label: 'Islami' }
  ];

  const TIER_FILTERS = [
    { key: 'Sakura', label: 'Paket Sakura' },
    { key: 'Mahkota', label: 'Paket Mahkota' },
    { key: 'Berlian', label: 'Paket Berlian' }
  ];

  const COLOR_FILTERS = [
    { key: 'ivory', label: 'Ivory & Putih', hex: '#F3EFE6', border: '#C9C0B0' },
    { key: 'navy', label: 'Navy & Biru', hex: '#17283C', border: '#17283C' },
    { key: 'emas', label: 'Emas & Champagne', hex: '#C79B2E', border: '#A87F1E' },
    { key: 'sage', label: 'Hijau Sage', hex: '#5E715C', border: '#4A5D48' },
    { key: 'burgundy', label: 'Burgundy & Marun', hex: '#6B1D2F', border: '#541422' },
    { key: 'rose', label: 'Dusty Rose', hex: '#B97883', border: '#9B5B66' },
    { key: 'cokelat', label: 'Cokelat Sogan', hex: '#5D3D2A', border: '#472D1E' },
    { key: 'tosca', label: 'Tosca Lembut', hex: '#3D6E70', border: '#2D5557' },
    { key: 'hitam', label: 'Hitam & Noir', hex: '#1B1B1B', border: '#1B1B1B' }
  ];

  window.ZERION_CATALOG = {
    themes: CATALOG_THEMES,
    styleFilters: STYLE_FILTERS,
    tierFilters: TIER_FILTERS,
    colorFilters: COLOR_FILTERS,
    getById(id) {
      return CATALOG_THEMES.find((t) => t.id === id) || CATALOG_THEMES[0];
    }
  };
})();
