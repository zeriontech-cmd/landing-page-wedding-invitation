# Zerion Tech Studio — Landing Page & Portfolio Undangan Digital

Landing page company profile dan etalase interaktif untuk jasa pembuatan undangan pernikahan digital **Zerion Tech Studio**.

## Struktur Folder

```
zerion-studio/
├── index.html                                  # Halaman utama (etalase portfolio 2 baris + modal simulator)
├── design.html                                 # Halaman khusus katalog lengkap & filter desain
├── assets/
│   ├── css/styles.css                          # Stylesheet utama mengimpor tokens.css
│   ├── js/
│   │   ├── catalog-data.js                     # Data terpusat 12 tema kurasi
│   │   ├── catalog-ui.js                       # Renderer kartu & modal simulasi nama tamu
│   │   ├── catalog.js                          # Filter, pencarian, dan rak halaman /design
│   │   └── main.js                             # Carousel, FAQ, dialog order, GSAP
│   └── images/                                 # Aset visual & tekstur botani
├── demos/
│   ├── vintage-navy/                           # Demo flagship Vintage Navy Luxury (self-contained)
│   ├── theme-pink/                             # Demo tema Blush Rose Botanical (self-contained)
│   ├── rustic-ivory.html                       # Demo tema Rustic Botanical Ivory (Tanpa Foto)
│   └── editorial-noir.html                     # Demo tema Editorial Noir & Gold
└── design-system/zerion-tech-studio/
    ├── MASTER.md                               # Dokumentasi design system
    ├── tokens.json                             # Token W3C DTCG 3-lapis
    └── tokens.css                              # CSS custom properties
```

## Kustomisasi Sebelum Launch

1. **Nomor WhatsApp**: Ubah nilai `WA_NUMBER` pada `assets/js/main.js` baris 6 serta fallback link pada dialog pesan dengan nomor WhatsApp CS resmi (format `628...`).
2. **Kontak & Sosial Media**: Sesuaikan email (`hello@zeriontech.studio`) dan tautan Instagram di footer.
3. **Demo Flagship**: Sudah tersimpan mandiri di dalam `demos/vintage-navy/index.html` sehingga seluruh aset langsung siap dideploy dalam satu repository.

## Menjalankan Secara Lokal

Buka via Laragon (`http://localhost/project/zerion-studio/`) atau jalankan server statis dari folder `c:\laragon\www\project`:

```powershell
python -m http.server 8080
```

Lalu buka `http://localhost:8080/zerion-studio/`.
