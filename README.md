# Pronindo Dawisha Teknik — MVP Website Booking Servis AC

MVP landing page + sistem booking untuk CV. Pronindo Dawisha Teknik (jasa AC).
Dibuat dengan **React + Vite + Bootstrap**, tanpa backend — cocok untuk validasi
awal sebelum investasi ke sistem penuh (dashboard admin, payment gateway, dll).

## Fitur di MVP ini (fokus core saja)

- Landing page: hero, daftar layanan, cara kerja
- **Form booking** (fitur inti): pilih layanan, isi data, dapat nomor booking
- Booking disimpan sementara di `localStorage` browser (belum ke server)
- Tombol "Kirim ke WhatsApp" — detail booking otomatis terisi di chat WA admin,
  jadi konfirmasi tetap manual lewat WhatsApp seperti alur klien saat ini

## Yang sengaja belum ada (di luar scope MVP)

- Dashboard admin/teknisi, penjadwalan otomatis
- Payment gateway (Midtrans, dll)
- Login/member area
- Peta lokasi interaktif
- CMS untuk klien edit konten sendiri

Ini semua masuk fase berikutnya setelah MVP tervalidasi.

## Cara menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Build untuk produksi

```bash
npm run build
```

Hasil build ada di folder `dist/`, tinggal upload ke hosting mana saja
(Vercel, Netlify, cPanel, dll).

## Ganti data

- Nomor WhatsApp & daftar layanan: `src/data/services.js`
- Warna & font: `src/index.css` (bagian `:root`)
