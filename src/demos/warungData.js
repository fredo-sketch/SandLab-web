// Data contoh Warung Bu Ratna. Foto dari Wikimedia Commons (lisensi ada di halaman sumber tiap foto).
// Ganti dengan foto warung asli: taruh di public/ lalu isi `src` dengan path-nya.
const commons = (file, width = 600) => ({
  src: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`,
  page: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`,
})

export const photos = {
  rames: { ...commons('Nasi campur with beef rendang (8638211835).jpg', 960), by: 'Jen Arrr, CC BY 2.0' },
  nasgor: { ...commons('Nasi Goreng Kampung Telur Mata dan Teh O Ais (29 Mei 2024).jpg'), by: 'AcMY01' },
  telur: { ...commons('Nasi Telur dan Es Teh Manis.jpg'), by: 'Mallory Cessair' },
  ayam: { ...commons('Ayam Goreng Kremes.jpg'), by: 'Happywu' },
  mendoan: { ...commons('Tempe mendoan.JPG'), by: 'Sakurai Midori, CC BY-SA 2.5' },
  asem: { ...commons('Sayur asem vegetable soup.jpg'), by: 'Sakurai Midori, CC BY-SA 2.1 JP' },
  teh: { ...commons('ES TEH MANIS.jpg'), by: 'Muhammad Reyhand, CC BY-SA 4.0' },
  jeruk: { ...commons('Es jeruk peras.jpg'), by: 'Happywu' },
}

// stock: 0 = habis, angka kecil = tampil "tinggal n".
export const menu = [
  { id: 'rames', cat: 'Nasi', name: 'Nasi Rames Rendang', desc: 'Nasi, rendang, dan lauk pendamping', price: 22000 },
  { id: 'nasgor', cat: 'Nasi', name: 'Nasi Goreng Kampung', desc: 'Pakai telur mata sapi', price: 16000 },
  { id: 'telur', cat: 'Nasi', name: 'Nasi Telur Ceplok', desc: 'Sederhana, hemat, kenyang', price: 10000 },
  { id: 'ayam', cat: 'Lauk', name: 'Ayam Goreng Kremes', desc: 'Dengan lalapan', price: 14000, stock: 3 },
  { id: 'mendoan', cat: 'Lauk', name: 'Tempe Mendoan (3)', desc: 'Digoreng setengah matang', price: 6000 },
  { id: 'asem', cat: 'Lauk', name: 'Sayur Asem', desc: 'Segar, asam manis', price: 7000, stock: 0 },
  { id: 'teh', cat: 'Minum', name: 'Es Teh Manis', desc: 'Teh pekat, es batu', price: 4000 },
  { id: 'jeruk', cat: 'Minum', name: 'Es Jeruk Peras', desc: 'Jeruk asli diperas', price: 7000 },
]

export const etalase = ['ayam', 'mendoan', 'rames', 'asem']
export const categories = ['Nasi', 'Lauk', 'Minum']

// Jam dalam menit, indeks 0 = Minggu.
export const hours = [
  [480, 1200], [420, 1260], [420, 1260], [420, 1260], [420, 1260], [420, 1260], [420, 1320],
]
