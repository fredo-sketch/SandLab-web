import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useDemoToast } from './DemoShell.jsx'
import { photos } from './warungData.js'

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')
const sign = { fontFamily: '"Alfa Slab One", Georgia, serif' }
const pill = (on) => `min-h-11 border-2 px-3.5 text-sm font-bold disabled:opacity-35 ${on ? 'border-[#1F4D2B] bg-[#1F4D2B] text-white' : 'border-[#1F4D2B]/30'}`

const bases = [
  { name: 'Nasi putih', price: 5000 },
  { name: 'Nasi setengah', price: 3000 },
  { name: 'Nasi dobel', price: 9000 },
]
const sambals = ['Tanpa sambal', 'Sambal sedang', 'Sambal pedas']
// Posisi lauk di atas piring.
const spots = ['left-[8%] top-[18%]', 'right-[8%] top-[18%]', 'left-[29%] bottom-[5%]']

export function RakitNasi({ menu, onAdd }) {
  const toast = useDemoToast()
  const [base, setBase] = useState(bases[0])
  const [picked, setPicked] = useState([])
  const [sambal, setSambal] = useState(sambals[1])

  const sides = menu.filter((m) => m.cat === 'Lauk')
  const chosen = sides.filter((m) => picked.includes(m.id) && m.stock !== 0)
  const price = base.price + chosen.reduce((s, m) => s + m.price, 0)
  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  const add = () => {
    onAdd({ price, desc: [base.name, ...chosen.map((m) => m.name), sambal].join(', ') })
    setPicked([])
    toast('Piringmu masuk nota.')
  }

  return (
    <section id="rakit" className="mx-auto max-w-[640px] scroll-mt-12 px-5 pt-10">
      <h2 className="text-3xl text-[#1F4D2B]" style={sign}>Rakit nasimu</h2>
      <p className="mt-1">Tunjuk aja kayak di etalase. Harganya langsung kehitung.</p>

      <div aria-hidden="true" className="relative mx-auto mt-5 aspect-square w-[min(290px,100%)] rounded-full border-[10px] border-white bg-[#FFFDF6] shadow-[0_14px_30px_rgba(32,48,31,.18)]">
        <motion.div animate={{ scale: base.name === 'Nasi dobel' ? 1.2 : base.name === 'Nasi setengah' ? 0.75 : 1 }}
          className="absolute left-[32%] top-[33%] grid aspect-square w-[36%] place-items-center rounded-full border border-[#E4DCC4] bg-white text-center text-xs font-bold shadow-inner">
          Nasi
        </motion.div>
        <AnimatePresence>
          {chosen.slice(0, 3).map((m, i) => (
            <motion.img key={m.id} src={photos[m.id].src} alt="" initial={{ scale: 0, y: -60 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0 }}
              className={`absolute aspect-square w-[38%] rounded-full bg-[#D9E2CF] object-cover shadow-md ${spots[i]}`} />
          ))}
        </AnimatePresence>
      </div>

      <h3 className="mb-2 mt-6 text-sm font-bold">1. Nasinya</h3>
      <div className="flex flex-wrap gap-2">
        {bases.map((b) => (
          <button key={b.name} aria-pressed={base.name === b.name} onClick={() => setBase(b)} className={pill(base.name === b.name)}>{b.name}</button>
        ))}
      </div>
      <h3 className="mb-2 mt-4 text-sm font-bold">2. Lauk dan sayur (maksimal 3)</h3>
      <div className="flex flex-wrap gap-2">
        {sides.map((m) => {
          const on = picked.includes(m.id) && m.stock !== 0
          return (
            <button key={m.id} aria-pressed={on} disabled={m.stock === 0 || (!on && chosen.length >= 3)} onClick={() => toggle(m.id)} className={pill(on)}>
              {m.name} {m.stock === 0 ? '(habis)' : `+${m.price / 1000}k`}
            </button>
          )
        })}
      </div>
      <h3 className="mb-2 mt-4 text-sm font-bold">3. Sambal</h3>
      <div className="flex flex-wrap gap-2">
        {sambals.map((x) => (
          <button key={x} aria-pressed={sambal === x} onClick={() => setSambal(x)} className={pill(sambal === x)}>{x}</button>
        ))}
      </div>
      <button onClick={add} className="mt-5 flex min-h-14 w-full items-center justify-between bg-[#C9361F] px-5 font-bold text-white">
        <span>Masukkan ke nota</span>
        <span>{rupiah(price)}</span>
      </button>
    </section>
  )
}

const packs = [
  { name: 'Hemat', price: 17000, isi: 'Nasi, ayam, tempe, sambal' },
  { name: 'Lengkap', price: 23000, isi: 'Nasi, ayam, telur, sayur, sambal, kerupuk' },
  { name: 'Spesial', price: 30000, isi: 'Nasi, rendang, ayam, sayur, sambal, buah' },
]

export function NasiKotak() {
  const toast = useDemoToast()
  const [pack, setPack] = useState(packs[1])
  const [qty, setQty] = useState(30)
  const [date, setDate] = useState('')
  // Paling cepat H+2 menurut tanggal WIB.
  const min = new Date(Date.now() + (48 + 7) * 3600 * 1000).toISOString().slice(0, 10)
  const ready = date >= min
  const total = pack.price * qty

  return (
    <section id="kotak" className="mt-14 scroll-mt-12 bg-[#1F4D2B] px-5 py-10 text-[#F7F3E6]">
      <div className="mx-auto max-w-[600px]">
        <h2 className="text-3xl" style={sign}>Nasi kotak</h2>
        <p className="mt-1">Buat arisan, rapat, atau syukuran. Minimal 20 kotak, pesan dua hari sebelumnya.</p>
        <div className="mt-5">
          {packs.map((p) => (
            <button key={p.name} aria-pressed={pack.name === p.name} onClick={() => setPack(p)}
              className={`flex w-full items-center justify-between gap-3 border-b border-white/25 px-3 py-3 text-left ${pack.name === p.name ? 'bg-[#F7F3E6] text-[#20301F]' : ''}`}>
              <span><b className="block">{p.name}</b><span className="text-sm">{p.isi}</span></span>
              <b className="shrink-0">{p.price / 1000}k</b>
            </button>
          ))}
        </div>
        <label className="mt-5 block font-bold">
          Jumlah: {qty} kotak
          <input type="range" min="20" max="200" step="5" value={qty} onChange={(e) => setQty(Number(e.target.value))} className="mt-2 h-11 w-full accent-[#F2C94C]" />
        </label>
        <label className="mt-2 block font-bold">
          Untuk tanggal
          <input type="date" min={min} value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 min-h-12 w-full bg-white px-3 text-base text-[#20301F]" />
        </label>
        <div className="mt-5 flex items-baseline justify-between border-t-2 border-dashed border-white/40 pt-3">
          <span>Perkiraan total</span><span className="text-2xl" style={sign}>{rupiah(total)}</span>
        </div>
        <button disabled={!ready} onClick={() => toast(`Di website asli, WhatsApp warung terbuka berisi: ${qty} kotak paket ${pack.name}, tanggal ${date.split('-').reverse().join('-')}.`)}
          className="mt-4 min-h-12 w-full bg-[#F2C94C] font-bold text-[#20301F] disabled:opacity-50">
          {ready ? 'Tanya lewat WhatsApp' : 'Pilih tanggal dulu'}
        </button>
      </div>
    </section>
  )
}

export function OwnerMode({ menu, onUpdate }) {
  const [open, setOpen] = useState(false)
  return (
    <section className="mx-auto mt-14 max-w-[640px] px-5">
      <div className="border-2 border-dashed border-[#1F4D2B] p-4">
        <h2 className="font-bold">Coba jadi Bu Ratna</h2>
        <p className="mt-1 text-sm">Tandai lauk habis atau ganti harga, lalu lihat menunya ikut berubah. Ini simulasi, hilang kalau halaman dimuat ulang.</p>
        <button aria-expanded={open} onClick={() => setOpen(!open)} className="mt-3 min-h-11 bg-[#1F4D2B] px-5 text-sm font-bold text-white">
          {open ? 'Tutup mode pemilik' : 'Buka mode pemilik'}
        </button>
        {open && (
          <ul className="mt-3">
            {menu.map((m) => (
              <li key={m.id} className="flex items-center gap-2 border-t border-[#1F4D2B]/20 py-2 text-sm">
                <span className="min-w-0 flex-1 font-bold">{m.name}</span>
                <input type="number" min="0" step="500" inputMode="numeric" aria-label={`Harga ${m.name}`} value={m.price}
                  onChange={(e) => onUpdate(m.id, { price: Math.max(0, Number(e.target.value)) })} className="min-h-11 w-24 bg-white px-2 text-base" />
                <button aria-pressed={m.stock === 0} onClick={() => onUpdate(m.id, { stock: m.stock === 0 ? undefined : 0 })}
                  className={`min-h-11 w-20 font-bold ${m.stock === 0 ? 'bg-[#C9361F] text-white' : 'bg-[#EDE7D6]'}`}>
                  {m.stock === 0 ? 'Habis' : 'Ada'}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
