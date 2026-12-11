# Review-V1 — QR Maps Review Customizer

Aplikasi web berbasis **Vite + React + TypeScript + Tailwind CSS** untuk membuat desain kartu dan stiker **QR Code Ulasan Google Maps** siap cetak secara instan dengan *Live Preview* real-time dan ekspor **PNG HD**.

## Fitur Utama
- **Workspace Editor & Live Render**: Panel kontrol di kiri dan pratinjau kartu real-time di kanan yang mengikuti saat halaman di-scroll.
- **Sumber QR Fleksibel**:
  - **Auto QR (Place ID)**: Validasi Place ID & ekstraksi otomatis dari URL Google Maps menuju tautan ulasan `https://search.google.com/local/writereview?placeid=<PLACE_ID>`.
  - **Upload Gambar QR**: Unggah gambar QR manual (`PNG`, `JPG`, `SVG`, `WEBP`).
- **Kustomisasi Lengkap**: 12 pilihan *Layout Structure*, 12 *Color Palette* + warna manual, 20 *Google Fonts*, bentuk sudut, gaya bingkai/garis potong, rasio cetak, dan aksen visual (*5 Bintang*, *Badge Google*, *Label SCAN HERE*).
- **Ekspor PNG HD**: Unduh hasil kartu beresolusi tinggi (`2x`, `3x`, `4x`) siap cetak.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Build Produksi (Hosting Statis)

```bash
npm run build
```

Hasil build tersedia di folder `dist/` dan siap di-deploy ke **Cloudflare Pages**, **Vercel**, **Netlify**, atau **GitHub Pages**.
