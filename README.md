# SandLab Web

Landing page SandLab, jasa pembuatan website untuk UMKM. Vite + React + Tailwind CSS v4.

## Menjalankan

```bash
npm install
npm run dev      # pengembangan
npm run build    # hasil produksi ke folder dist/
```

## Mengubah isi

Semua teks ada di `src/content.js`:

- Nomor WhatsApp: `WA_NUMBER` (format 62..., tanpa 0 di depan). Nomor tidak pernah tampil sebagai teks, hanya jadi tautan tombol.
- Harga: `pricing`. Daftar "Di setiap proyek" juga di sana, sesuaikan dengan yang benar-benar kamu berikan.
- Contoh desain: `templates`. Ini desain contoh, bukan karya klien.
- Foto tim: isi `photo` pada `team` dengan path gambar (taruh file di `public/team/`, mis. `/team/yepta.jpg`).

## Deploy

Hubungkan repo ke Vercel atau Netlify. Build command `npm run build`, output `dist`.
