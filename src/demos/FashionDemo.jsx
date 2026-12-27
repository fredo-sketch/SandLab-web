import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import '@fontsource/bodoni-moda/500.css'
import '@fontsource/bodoni-moda/500-italic.css'
import DemoShell, { useDemoToast } from './DemoShell.jsx'
import { Garment } from './garments.jsx'

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')
const display = { fontFamily: '"Bodoni Moda", Georgia, serif', fontWeight: 500 }

const colors = {
  Marun: '#7A2F35', Putih: '#F4F2EE', Abu: '#9A9A98', Hijau: '#3F6B4E', Hitam: '#1F1D1C', Gading: '#EFE4CF', Zaitun: '#77794A', Nila: '#2F4368', Terakota: '#B9603D', Arang: '#3A3634',
}
const products = [
  { id: 'kemeja', slot: 'atasan', name: 'Kemeja Larasati', note: 'Katun, potongan longgar', price: 189000, colors: ['Gading', 'Nila', 'Zaitun'] },
  { id: 'blus', slot: 'atasan', name: 'Blus Kenanga', note: 'Lengan balon, tali depan', price: 175000, colors: ['Terakota', 'Gading', 'Marun'] },
  { id: 'rok', slot: 'bawahan', name: 'Rok Plisket Ayu', note: 'Jatuh, pinggang karet', price: 165000, colors: ['Marun', 'Arang', 'Zaitun'] },
  { id: 'kulot', slot: 'bawahan', name: 'Kulot Pramesti', note: 'Linen, dua saku', price: 179000, colors: ['Arang', 'Gading', 'Nila'] },
  { id: 'outer', slot: 'outer', name: 'Outer Wulan', note: 'Panjang, tanpa kancing', price: 215000, colors: ['Zaitun', 'Arang', 'Gading'] },
]
// Foto contoh dari Unsplash. Di website asli diganti foto produk butik sendiri.
const unsplash = (path) => `https://images.unsplash.com/${path}?fm=jpg&q=70&w=700&auto=format&fit=crop`
const catalog = [
  { id: 'f-putih', name: 'Kemeja Larasati', note: 'Putih, potongan santai', color: 'Putih', price: 189000, photo: unsplash('photo-1556630184-066f7ac4e15f'), by: 'Vanessa Rauer', page: 'https://unsplash.com/photos/hanging-white-shirt-WfEoXGtlQ6E' },
  { id: 'f-abu', name: 'Kemeja Pramesti', note: 'Abu, gampang dipadukan', color: 'Abu', price: 179000, photo: unsplash('photo-1564584217132-2271feaeb3c5'), by: 'Cristofer Maximilian', page: 'https://unsplash.com/photos/hanged-grey-shirt-on-white-wall-AqLIkOzWDAk' },
  { id: 'f-hijau', name: 'Gaun Sekar', note: 'Panjang, untuk kondangan', color: 'Hijau', price: 329000, photo: unsplash('flagged/photo-1585052201332-b8c0ce30972f'), by: 'MariaBeatrice Alonzi', page: 'https://unsplash.com/photos/green-sleeveless-dress-hanged-on-white-wall-VyI0GBHSsJ8' },
  { id: 'f-linen', name: 'Gaun Linen Ayu', note: 'Adem untuk harian', color: 'Hitam', price: 249000, photo: unsplash('photo-1519645506310-4ea0d66491f3'), by: 'Annie Spratt', page: 'https://unsplash.com/photos/TMZHoaUprk8' },
  { id: 'f-renda', name: 'Gaun Renda Kenanga', note: 'Renda halus, acara spesial', color: 'Putih', price: 459000, photo: unsplash('photo-1591221662157-6f62de5508eb'), by: 'Cate Bligh', page: 'https://unsplash.com/photos/white-floral-lace-sleeveless-dress-B_P6nONZk58' },
  { id: 'f-hitam', name: 'Atasan Wulan', note: 'Tanpa lengan', color: 'Hitam', price: 145000, photo: unsplash('photo-1519554318711-aaf73ece6ff9'), by: 'H&CO', page: 'https://unsplash.com/photos/black-sleeveless-top-hanging-on-wardrobe-cp-VMJ-mdKs' },
]
const byId = Object.fromEntries([...products, ...catalog].map((p) => [p.id, p]))

// Ukuran contoh, dalam cm (lingkar dada, lingkar pinggang).
const sizes = [
  { name: 'S', bust: 90, waist: 72 },
  { name: 'M', bust: 96, waist: 78 },
  { name: 'L', bust: 102, waist: 86 },
  { name: 'XL', bust: 110, waist: 94 },
]

function Swatches({ product, value, onChange }) {
  return (
    <div className="flex gap-1" role="group" aria-label={`Warna ${product.name}`}>
      {product.colors.map((c) => (
        <button key={c} onClick={() => onChange(c)} aria-label={c} aria-pressed={value === c}
          className={`grid size-11 place-items-center border ${value === c ? 'border-[#2B1D1A]' : 'border-transparent'}`}>
          <span className="size-8 border border-black/20" style={{ background: colors[c] }} />
        </button>
      ))}
    </div>
  )
}

function Studio({ color, setColor, onAdd }) {
  const [top, setTop] = useState('blus')
  const [bottom, setBottom] = useState('rok')
  const [outer, setOuter] = useState(false)
  const worn = [top, bottom, outer && 'outer'].filter(Boolean)
  const total = worn.reduce((s, id) => s + byId[id].price, 0)
  const choices = [['Atasan', 'atasan', top, setTop], ['Bawahan', 'bawahan', bottom, setBottom]]

  return (
    <section id="padu" className="scroll-mt-12 border-y border-[#2B1D1A] bg-[#E9DFCF]">
      <div className="mx-auto grid max-w-[960px] gap-6 px-5 py-10 md:grid-cols-2">
        <div>
          <h2 className="text-4xl" style={display}>Padu padan</h2>
          <p className="mt-1">Coba bentuk dan warnanya lewat sketsa sebelum beli.</p>
          <div className="mt-4 bg-[#FBF7EF] p-4">
            <svg viewBox="0 0 200 345" className="mx-auto block w-full max-w-[260px]" role="img" aria-label={`Susunan: ${worn.map((id) => byId[id].name).join(', ')}`}>
              <AnimatePresence initial={false}>
                {[bottom, top, outer && 'outer'].filter(Boolean).map((id) => (
                  <motion.g key={id} initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <Garment type={id} color={colors[color[id]]} />
                  </motion.g>
                ))}
              </AnimatePresence>
            </svg>
          </div>
        </div>
        <div className="self-center">
          {choices.map(([label, slot, value, set]) => (
            <div key={slot} className="mb-4 border-b border-[#2B1D1A]/25 pb-4">
              <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.18em]">{label}</h3>
              <div className="grid grid-cols-2 gap-2">
                {products.filter((p) => p.slot === slot).map((p) => (
                  <button key={p.id} aria-pressed={value === p.id} onClick={() => set(p.id)}
                    className={`min-h-12 border border-[#2B1D1A] px-2 text-sm ${value === p.id ? 'bg-[#2B1D1A] text-white' : ''}`}>{p.name}</button>
                ))}
              </div>
              <div className="mt-2"><Swatches product={byId[value]} value={color[value]} onChange={(c) => setColor(value, c)} /></div>
            </div>
          ))}
          <label className="flex min-h-11 items-center gap-3 font-bold">
            <input type="checkbox" checked={outer} onChange={(e) => setOuter(e.target.checked)} className="size-5 accent-[#7A2F35]" />
            Tambah {byId.outer.name}
          </label>
          {outer && <Swatches product={byId.outer} value={color.outer} onChange={(c) => setColor('outer', c)} />}
          <button onClick={() => onAdd(worn)} className="mt-4 flex min-h-14 w-full items-center justify-between bg-[#7A2F35] px-5 font-bold text-white">
            <span>Ambil satu set</span><span>{rupiah(total)}</span>
          </button>
        </div>
      </div>
    </section>
  )
}

function SizeFinder({ size, onPick }) {
  const [bust, setBust] = useState('')
  const [waist, setWaist] = useState('')
  const filled = Number(bust) >= 60 && Number(waist) >= 50
  const fit = filled ? sizes.find((s) => Number(bust) <= s.bust && Number(waist) <= s.waist) : null
  const field = (label, value, set) => (
    <label className="flex-1 text-sm font-bold">
      {label} (cm)
      <input type="number" inputMode="numeric" value={value} onChange={(e) => set(e.target.value)}
        className="mt-1 min-h-12 w-full border-b-2 border-[#2B1D1A] bg-transparent text-2xl font-normal" />
    </label>
  )
  return (
    <section id="ukuran" className="mx-auto max-w-[640px] scroll-mt-12 px-5 py-12">
      <h2 className="text-4xl" style={display}>Cari ukuranmu</h2>
      <p className="mt-1">Lilitkan meteran di badan, lalu isi dua angka ini.</p>
      <div className="mt-4 flex gap-5">{field('Lingkar dada', bust, setBust)}{field('Lingkar pinggang', waist, setWaist)}</div>
      <p aria-live="polite" className="mt-4 min-h-12">
        {!filled ? 'Belum diisi.' : fit ? (
          <>Ukuran yang pas: <b className="text-3xl" style={display}>{fit.name}</b>{' '}
            <button onClick={() => onPick(fit.name)} className="ml-2 min-h-11 font-bold underline">{size === fit.name ? 'Sudah dipakai di tas' : 'Pakai ukuran ini'}</button></>
        ) : 'Di atas XL. Tanyakan ke admin untuk jahit sesuai ukuran.'}
      </p>
      <table className="mt-3 w-full text-left text-sm">
        <thead><tr className="border-b border-[#2B1D1A]"><th className="py-2">Ukuran</th><th>Dada maks.</th><th>Pinggang maks.</th></tr></thead>
        <tbody>{sizes.map((s) => (
          <tr key={s.name} className={`border-b border-[#2B1D1A]/20 ${fit?.name === s.name ? 'bg-[#E9DFCF] font-bold' : ''}`}><td className="py-2">{s.name}</td><td>{s.bust} cm</td><td>{s.waist} cm</td></tr>
        ))}</tbody>
      </table>
    </section>
  )
}

function Bag({ items, size, setSize, onRemove, onClose }) {
  const toast = useDemoToast()
  const total = items.reduce((s, i) => s + byId[i.id].price, 0)
  const message = [
    'Halo Butik Sekar, saya mau pesan:',
    ...items.map((i) => `- ${byId[i.id].name}, ${i.color}, ukuran ${size} (${rupiah(byId[i.id].price)})`),
    `Total: ${rupiah(total)}`,
  ].join('\n')
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-[60] flex items-end justify-center bg-black/55">
      <motion.div role="dialog" aria-modal="true" aria-label="Tas belanja" onClick={(e) => e.stopPropagation()}
        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 260, damping: 30 }}
        className="max-h-[88vh] w-full max-w-[460px] overflow-y-auto bg-[#FBF7EF] p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl" style={display}>Tas belanja</h2>
          <button autoFocus onClick={onClose} aria-label="Tutup tas" className="size-11 text-2xl">×</button>
        </div>
        <ul>{items.map((i) => (
          <li key={i.key} className="flex items-center gap-3 border-b border-[#2B1D1A]/20 py-2">
            <span className="size-6 shrink-0 border border-black/20" style={{ background: colors[i.color] }} />
            <span className="flex-1 text-sm"><b className="block">{byId[i.id].name}</b>{i.color}, {rupiah(byId[i.id].price)}</span>
            <button onClick={() => onRemove(i.key)} className="min-h-11 text-sm underline">Hapus</button>
          </li>
        ))}</ul>
        <div className="mt-4 flex gap-2" role="group" aria-label="Ukuran">
          {sizes.map((s) => (
            <button key={s.name} aria-pressed={size === s.name} onClick={() => setSize(s.name)} className={`min-h-11 flex-1 border border-[#2B1D1A] font-bold ${size === s.name ? 'bg-[#2B1D1A] text-white' : ''}`}>{s.name}</button>
          ))}
        </div>
        {size ? (
          <>
            <div className="mt-4 whitespace-pre-wrap bg-[#D9FDD3] p-3 text-sm">{message}</div>
            <button onClick={() => toast('Di website asli, pesan ini terbuka di WhatsApp admin butik.')} className="mt-3 min-h-12 w-full bg-[#25D366] font-bold text-[#0B3B1C]">Kirim ke WhatsApp</button>
          </>
        ) : <p className="mt-4 text-sm font-bold text-[#7A2F35]">Pilih ukuran dulu untuk melihat pesannya.</p>}
      </motion.div>
    </motion.div>
  )
}

function Page() {
  const toast = useDemoToast()
  const [color, setColors] = useState(() => Object.fromEntries(products.map((p) => [p.id, p.colors[0]])))
  const [items, setItems] = useState([])
  const [size, setSize] = useState('')
  const [open, setOpen] = useState(false)
  const setColor = (id, c) => setColors((v) => ({ ...v, [id]: c }))
  const add = (ids) => {
    setItems((list) => [...list, ...ids.map((id, n) => ({ id, color: byId[id].color ?? color[id], key: `${Date.now()}-${n}` }))])
    toast(ids.length > 1 ? 'Satu set masuk tas.' : 'Masuk tas.')
  }

  return (
    <div className="min-h-screen bg-[#FBF7EF] pb-24 text-[#2B1D1A]">
      <header className="mx-auto max-w-[960px] px-5">
        <nav aria-label="Bagian halaman" className="flex items-center justify-between border-b border-[#2B1D1A] text-sm">
          <a href="#koleksi" className="py-3">Koleksi</a>
          <a href="#padu" className="py-3">Padu padan</a>
          <a href="#ukuran" className="py-3">Ukuran</a>
          <a href="#toko" className="py-3">Toko</a>
        </nav>
        <div className="grid grid-cols-[1.3fr_1fr] items-end gap-3 pt-8">
          <div className="pb-8">
            <h1 className="text-[clamp(3.6rem,17vw,8rem)] leading-[0.92]" style={display}>Butik<br /><i>Sekar</i></h1>
            <p className="mt-4 max-w-[320px]">Baju jahitan rapi untuk hari kerja dan hari kondangan.</p>
            <a href="#padu" className="mt-4 inline-flex min-h-12 items-center border border-[#2B1D1A] px-5 font-bold">Coba padu padan</a>
          </div>
          <img src={byId['f-hijau'].photo} alt="Gaun hijau digantung di dinding putih" className="aspect-[3/5] w-full border border-b-0 border-[#2B1D1A] bg-[#E9DFCF] object-cover" />
        </div>
      </header>

      <section id="koleksi" className="mx-auto max-w-[960px] scroll-mt-12 border-t border-[#2B1D1A] px-5 py-10">
        <h2 className="text-4xl" style={display}>Koleksi</h2>
        <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
          {catalog.map((p) => (
            <article key={p.id} className="flex flex-col">
              <img src={p.photo} alt={p.name} loading="lazy" className="aspect-[3/4] w-full bg-[#E9DFCF] object-cover" />
              <h3 className="mt-2 text-lg leading-tight" style={display}>{p.name}</h3>
              <p className="text-xs">{p.note}</p>
              <div className="font-bold">{rupiah(p.price)}</div>
              <button onClick={() => add([p.id])} aria-label={`Masukkan ${p.name} ke tas`} className="mt-auto min-h-11 w-full border border-[#2B1D1A] text-sm font-bold">Masukkan tas</button>
            </article>
          ))}
        </div>
      </section>

      <Studio color={color} setColor={setColor} onAdd={add} />
      <SizeFinder size={size} onPick={setSize} />

      <section id="toko" className="mx-auto max-w-[640px] scroll-mt-12 border-t border-[#2B1D1A] px-5 py-10">
        <h2 className="text-4xl" style={display}>Mampir ke toko</h2>
        <p className="mt-2">Jl. Contoh Raya No. 24, Semarang</p>
        <p>Senin sampai Sabtu, 09.00 - 19.00</p>
        <p className="mt-3 text-sm">Boleh coba dulu di kamar pas. Ukuran kurang pas bisa ditukar dalam 3 hari, asal label masih ada.</p>
        <details className="mt-6 text-xs">
          <summary className="min-h-11 cursor-pointer">Sumber foto (Unsplash)</summary>
          <ul>{catalog.map((p) => <li key={p.id}><a href={p.page} target="_blank" rel="noreferrer" className="underline">{p.name}</a>: {p.by}</li>)}</ul>
        </details>
      </section>

      <AnimatePresence>
        {items.length > 0 && !open && (
          <motion.button initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} onClick={() => setOpen(true)}
            className="fixed inset-x-4 bottom-4 z-40 mx-auto flex min-h-14 max-w-[480px] items-center justify-between bg-[#2B1D1A] px-5 font-bold text-white shadow-2xl">
            <span>Lihat tas, {items.length} barang</span><span>{rupiah(items.reduce((s, i) => s + byId[i.id].price, 0))}</span>
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {open && items.length > 0 && <Bag items={items} size={size} setSize={setSize} onClose={() => setOpen(false)} onRemove={(k) => setItems((l) => l.filter((i) => i.key !== k))} />}
      </AnimatePresence>
    </div>
  )
}

export default function FashionDemo() {
  return (
    <DemoShell>
      <Page />
    </DemoShell>
  )
}
