// Semua teks dan data halaman ada di sini supaya gampang diubah tanpa membuka komponen.

// Nomor WhatsApp bisnis (format internasional, tanpa +). Tidak ditampilkan sebagai teks di halaman.
export const WA_NUMBER = '62882000776650'
export const WA_MESSAGE = 'Halo SandLab, aku mau tanya soal pembuatan website.'
export const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`

export const INSTAGRAM_HANDLE = '@sandlab.studio'
export const INSTAGRAM_URL = 'https://instagram.com/sandlab.studio'

export const navLinks = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#contoh', label: 'Contoh desain' },
  { href: '#cara', label: 'Cara kerja' },
  { href: '#tim', label: 'Tim' },
]

export const philosophy = [
  { no: '01', title: 'Mentah', text: 'Datang dengan ide apa adanya.' },
  { no: '02', title: 'Dibentuk', text: 'Kami susun tampilan dan isinya.' },
  { no: '03', title: 'Tumbuh', text: 'Website jalan, fitur bisa bertambah.' },
]

export const services = [
  { no: '01', title: 'Landing page', text: 'Satu halaman, satu tujuan.' },
  { no: '02', title: 'Company profile', text: 'Wajah resmi bisnismu di internet.' },
  { no: '03', title: 'Toko online', text: 'Katalog, lalu pesan lewat WhatsApp.' },
  { no: '04', title: 'Web app & sistem', text: 'Reservasi, antrean, atau dasbor stok.' },
  { no: '05', title: 'Redesign', text: 'Merapikan situs lama yang berantakan.' },
  { no: '06', title: 'Perawatan', text: 'Update dan perbaikan rutin.' },
]

export const templateFilters = [
  { id: 'semua', label: 'Semua' },
  { id: 'kuliner', label: 'Kuliner' },
  { id: 'toko', label: 'Toko' },
  { id: 'jasa', label: 'Jasa' },
]

// Contoh desain buatan SandLab (bukan karya klien). tint = warna latar, accent = warna utama.
export const templates = [
  { id: 'kuliner', cat: 'kuliner', demo: '/contoh/warung/', name: 'Warung & Kuliner', tint: '#FBE3B8', accent: '#C8561B', text: 'Menu yang bisa dipilih, jumlahnya diatur, lalu dikirim ke WhatsApp.' },
  { id: 'fashion', cat: 'toko', demo: '/contoh/fashion/', name: 'Fashion & Butik', tint: '#EBD6D0', accent: '#7A3B3B', text: 'Padu padan baju, ganti warna, cari ukuran, lalu pesan ke admin.' },
  { id: 'laundry', cat: 'jasa', demo: '/contoh/laundry/', name: 'Laundry', tint: '#D6E6F2', accent: '#1F5C8C', text: 'Hitung biaya, cek status cucian, dan atur jadwal jemput.' },
  { id: 'salon', cat: 'jasa', name: 'Salon & Barbershop', tint: '#EBDDEA', accent: '#7D3C6E', text: 'Daftar perawatan, galeri hasil, dan booking jadwal.' },
  { id: 'kursus', cat: 'jasa', name: 'Kursus & Les', tint: '#DDE8D2', accent: '#3F6B2E', text: 'Program belajar, jadwal kelas, dan pendaftaran.' },
  { id: 'oleh', cat: 'toko', name: 'Toko Oleh-oleh', tint: '#F2E2C2', accent: '#8A5A12', text: 'Katalog oleh-oleh, paket hampers, dan pesanan jumlah besar.' },
]

export const steps = [
  { no: '01', title: 'Ngobrol', text: 'Ceritakan bisnismu lewat WhatsApp.' },
  { no: '02', title: 'Rancang', text: 'Lihat rancangan dan penawaran dulu.' },
  { no: '03', title: 'Bangun', text: 'Dikerjakan, lalu diuji di HP.' },
  { no: '04', title: 'Tayang', text: 'Online, dan kamu diajari cara pakainya.' },
]

export const pricing = {
  from: 'Mulai dari',
  price: 'Rp 500 ribu',
  note: 'Angka akhir menyesuaikan kebutuhan.',
  includesTitle: 'Di setiap proyek',
  includes: [
    'Tampil rapi di layar kecil maupun besar',
    'Tombol WhatsApp untuk pelanggan',
    'Revisi sesuai kesepakatan',
    'Perbaikan bug setelah tayang',
  ],
}

// Isi `photo` dengan path gambar (mis. '/tim/yepta.jpg' di folder public) untuk mengganti kotak foto.
export const team = [
  { name: 'Yepta', photo: null },
  { name: 'Zahra', photo: null },
  { name: 'Fakhri', photo: null },
]

export const faqs = [
  { q: 'Belum punya domain dan hosting?', a: 'Tidak masalah, kami bantu urus. Biayanya dibayar terpisah.' },
  { q: 'Boleh cuma satu halaman?', a: 'Boleh. Satu halaman yang jelas sudah cukup untuk banyak bisnis kecil.' },
  { q: 'Bisa update konten sendiri?', a: 'Bisa. Kami atur supaya mudah diganti, dan kami ajari caranya.' },
  { q: 'Bayarnya bagaimana?', a: 'Tertulis di penawaran: uang muka di awal, pelunasan saat selesai.' },
  { q: 'Berapa lama jadinya?', a: 'Perkiraannya kami tulis di penawaran setelah kita ngobrol.' },
]
