import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import '@fontsource/alfa-slab-one'
import DemoShell, { useDemoToast } from './DemoShell.jsx'
import { categories, hours, menu as baseMenu, photos } from './warungData.js'
import { NasiKotak, OwnerMode, RakitNasi } from './warungFitur.jsx'

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')
const sign = { fontFamily: '"Alfa Slab One", Georgia, serif' }
const clock = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}.${String(m % 60).padStart(2, '0')}`

// Status buka dihitung dari jam WIB, bukan jam perangkat pengunjung.
function openStatus(now = new Date()) {
  const wib = new Date(now.getTime() + 7 * 3600 * 1000)
  const day = wib.getUTCDay()
  const min = wib.getUTCHours() * 60 + wib.getUTCMinutes()
  const [from, to] = hours[day]
  if (min >= from && min < to) return { open: true, text: `Buka, sampai ${clock(to)}` }
  const next = min < from ? from : hours[(day + 1) % 7][0]
  return { open: false, text: `Tutup, buka ${min < from ? 'hari ini' : 'besok'} ${clock(next)}` }
}

function Photo({ id, alt, className }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div role="img" aria-label={alt} className={`bg-[#D9E2CF] ${className}`} />
  return <img src={photos[id].src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />
}

function Stepper({ item, qty, onChange }) {
  if (item.stock === 0) return <span className="text-sm font-bold text-[#8B8578]">Habis</span>
  const max = item.stock ?? 99
  if (!qty)
    return (
      <motion.button whileTap={{ scale: 0.92 }} onClick={() => onChange(item.id, 1)} aria-label={`Tambah ${item.name}`}
        className="min-h-11 rounded-full border-2 border-[#C9361F] px-5 text-sm font-bold text-[#C9361F]">
        Tambah
      </motion.button>
    )
  return (
    <div className="flex items-center gap-1">
      <button onClick={() => onChange(item.id, -1)} aria-label={`Kurangi ${item.name}`} className="size-11 rounded-full bg-[#EDE7D6] text-xl">−</button>
      <span className="w-7 text-center font-bold">{qty}</span>
      <button onClick={() => onChange(item.id, 1)} disabled={qty >= max} aria-label={`Tambah ${item.name}`} className="size-11 rounded-full bg-[#C9361F] text-xl text-white disabled:opacity-40">+</button>
    </div>
  )
}

function Choice({ label, options, value, onChange }) {
  return (
    <fieldset className="mt-4">
      <legend className="mb-2 text-sm font-bold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)}
            className={`min-h-11 rounded-full px-4 text-sm font-bold ${value === o ? 'bg-[#1F4D2B] text-white' : 'bg-[#EDE7D6]'}`}>
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

// Nota pesanan: daftar, pilihan, lalu pratinjau chat WhatsApp.
function Nota({ lines, total, onChange, onClose }) {
  const toast = useDemoToast()
  const [sambal, setSambal] = useState('Sedang')
  const [where, setWhere] = useState('Bungkus')
  const [note, setNote] = useState('')
  const [preview, setPreview] = useState(false)
  const needSambal = lines.some((l) => l.cat !== 'Minum' && !l.custom)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const message = [
    'Halo Bu Ratna, saya mau pesan:',
    ...lines.map((l) => `• ${l.qty}x ${l.name}${l.custom ? `: ${l.desc}` : ''} (${rupiah(l.qty * l.price)})`),
    `Total: ${rupiah(total)}`,
    needSambal && `Sambal: ${sambal}`,
    `${where}.`,
    note.trim() && `Catatan: ${note.trim()}`,
  ].filter(Boolean).join('\n')

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/55">
      <motion.div role="dialog" aria-modal="true" aria-label="Nota pesanan" onClick={(e) => e.stopPropagation()}
        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 260, damping: 30 }}
        className="max-h-[88vh] w-full max-w-[460px] overflow-y-auto rounded-t-2xl bg-[#FFFDF6] p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl text-[#1F4D2B]" style={sign}>{preview ? 'Pratinjau chat' : 'Nota pesanan'}</h2>
          <button onClick={onClose} aria-label="Tutup nota" className="size-11 rounded-full bg-[#EDE7D6] text-xl">×</button>
        </div>

        {preview ? (
          <>
            <div className="mt-4 rounded-2xl bg-[#E5DDD3] p-4">
              <div className="ml-auto max-w-[88%] whitespace-pre-wrap rounded-2xl rounded-tr-sm bg-[#D9FDD3] p-3 text-sm shadow-sm">{message}</div>
            </div>
            <button onClick={() => toast('Di website asli, pesan ini langsung terbuka di WhatsApp warung.')}
              className="mt-4 min-h-12 w-full rounded-full bg-[#25D366] font-bold text-[#0B3B1C]">Kirim ke WhatsApp</button>
            <button onClick={() => setPreview(false)} className="mt-2 min-h-11 w-full text-sm font-bold underline">Ubah pesanan</button>
          </>
        ) : (
          <>
            <ul className="mt-3 font-mono text-sm">
              <AnimatePresence initial>
                {lines.map((l, i) => (
                  <motion.li key={l.id} layout initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.06 }} className="flex items-center justify-between gap-2 border-b border-dashed border-[#B9B09A] py-2">
                    <div>
                      <div className="font-bold">{l.name}</div>
                      {l.custom && <div className="text-xs">{l.desc}</div>}
                      <div>{l.qty} × {rupiah(l.price)}</div>
                    </div>
                    <Stepper item={l} qty={l.qty} onChange={onChange} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="flex justify-between py-3 font-mono text-lg font-bold"><span>TOTAL</span><span>{rupiah(total)}</span></div>
            {needSambal && <Choice label="Sambal" options={['Tanpa', 'Sedang', 'Pedas']} value={sambal} onChange={setSambal} />}
            <Choice label="Makannya gimana?" options={['Bungkus', 'Makan di sini']} value={where} onChange={setWhere} />
            <label className="mt-4 block text-sm font-bold">
              Catatan
              <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Contoh: tanpa timun"
                className="mt-1 min-h-12 w-full rounded-xl border border-[#B9B09A] bg-white px-3 text-base font-normal" />
            </label>
            <button onClick={() => setPreview(true)} className="mt-5 min-h-12 w-full rounded-full bg-[#C9361F] font-bold text-white">
              Lihat pesan WhatsApp
            </button>
          </>
        )}
      </motion.div>
    </motion.div>
  )
}

function Page() {
  const [menu, setMenu] = useState(baseMenu)
  const [cart, setCart] = useState({})
  const [custom, setCustom] = useState([])
  const [cat, setCat] = useState('Nasi')
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState(() => openStatus())

  useEffect(() => {
    const t = setInterval(() => setStatus(openStatus()), 30000)
    return () => clearInterval(t)
  }, [])

  const change = (id, d) => {
    if (id.startsWith('rakit')) {
      setCustom((list) => list.map((x) => (x.id === id ? { ...x, qty: x.qty + d } : x)).filter((x) => x.qty > 0))
      return
    }
    const max = menu.find((m) => m.id === id).stock ?? 99
    setCart((c) => ({ ...c, [id]: Math.min(max, Math.max(0, (c[id] || 0) + d)) }))
  }
  const addCustom = (plate) =>
    setCustom((list) => [...list, { ...plate, id: `rakit-${Date.now()}`, name: 'Nasi rakitan', qty: 1, custom: true }])
  // Perubahan dari mode pemilik juga merapikan keranjang.
  const updateItem = (id, patch) => {
    setMenu((list) => list.map((m) => (m.id === id ? { ...m, ...patch } : m)))
    if (patch.stock === 0) setCart((c) => ({ ...c, [id]: 0 }))
  }
  const lines = [...menu.filter((m) => cart[m.id]).map((m) => ({ ...m, qty: cart[m.id] })), ...custom]
  const count = lines.reduce((s, l) => s + l.qty, 0)
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0)
  const closeNota = () => setOpen(false)

  return (
    <div className="min-h-screen bg-[#F7F3E6] pb-28 text-[#20301F]">
      <header className="mx-auto max-w-[960px] px-5 pt-5">
        <div className="flex items-center justify-between gap-3 border-y-4 border-double border-[#1F4D2B] py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1F4D2B]">
          <span>Semarang</span>
          <span className="flex items-center gap-2">
            <span className={`-rotate-2 border-2 px-2 py-0.5 ${status.open ? 'border-[#1F4D2B]' : 'border-[#C9361F] text-[#C9361F]'}`}>
              {status.open ? 'Buka' : 'Tutup'}
            </span>
            <span>{status.text.replace(/^(Buka|Tutup), /, '')}</span>
          </span>
        </div>
        <h1 className="pt-6 text-center text-[clamp(3rem,15vw,6rem)] leading-[0.98] text-[#1F4D2B]" style={sign}>Warung<br className="sm:hidden" /> Bu Ratna</h1>
        <p className="mt-3 text-center font-serif text-lg italic">Masak pagi, habis ya sudah.</p>
        <div className="relative mt-5">
          <Photo id="rames" alt="Sepiring nasi rames dengan rendang" className="aspect-[4/3] w-full md:aspect-[21/9]" />
          <a href="#rakit" className="absolute -bottom-5 right-3 -rotate-3 bg-[#C9361F] px-6 py-3.5 font-bold text-white shadow-lg">Rakit nasimu</a>
        </div>
        <nav aria-label="Bagian halaman" className="mt-10 flex justify-between border-b border-[#1F4D2B] pb-2 text-sm font-bold">
          <a href="#rakit" className="py-2">Rakit nasi</a>
          <a href="#menu" className="py-2">Menu</a>
          <a href="#kotak" className="py-2">Nasi kotak</a>
          <a href="#cerita" className="py-2">Cerita</a>
        </nav>
      </header>

      <RakitNasi menu={menu} onAdd={addCustom} />

      <section id="menu" className="mx-auto max-w-[640px] scroll-mt-10 px-5 pt-8">
        <h2 className="text-3xl text-[#1F4D2B]" style={sign}>Papan menu</h2>
        <div className="mt-4 flex border-b-2 border-[#1F4D2B]" role="group" aria-label="Kategori menu">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
              className={`relative min-h-12 flex-1 font-bold ${cat === c ? 'text-white' : ''}`}>
              {cat === c && <motion.span layoutId="warung-tab" className="absolute inset-0 rounded-t-xl bg-[#1F4D2B]" />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
        <ul>
          {menu.filter((m) => m.cat === cat).map((m, i) => (
            <motion.li key={m.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="flex gap-3 border-b border-dashed border-[#B9B09A] py-4">
              <Photo id={m.id} alt={m.name} className={`size-20 shrink-0 rounded-lg ${m.stock === 0 ? 'grayscale' : ''}`} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <h3 className="font-bold leading-snug">{m.name}</h3>
                  <span aria-hidden="true" className="min-w-3 flex-1 border-b-2 border-dotted border-[#B9B09A]" />
                  <span className="shrink-0 font-bold">{m.price / 1000}k</span>
                </div>
                <p className="text-sm text-[#5C6B58]">{m.desc}</p>
                <div className="mt-2 flex justify-end"><Stepper item={m} qty={cart[m.id]} onChange={change} /></div>
              </div>
            </motion.li>
          ))}
        </ul>
      </section>

      <NasiKotak />

      <section id="cerita" className="mx-auto mt-14 max-w-[640px] scroll-mt-12 px-5">
        <h2 className="text-3xl text-[#1F4D2B]" style={sign}>Dari dapur kami</h2>
        <p className="mt-3 font-serif text-lg leading-relaxed">
          Awalnya cuma masak buat tetangga kos. Sekarang tiap pagi Bu Ratna belanja sendiri ke pasar, jam tujuh warung sudah buka. Sambalnya diulek, bukan diblender. Kalau lauk favoritmu habis, berarti kamu kesiangan.
        </p>
        <ol className="mt-5 border-l-4 border-[#F2C94C] pl-4 text-sm">
          <li className="mb-3"><b className="block">05.00</b>Belanja di pasar</li>
          <li className="mb-3"><b className="block">06.00</b>Ulek bumbu dan masak sayur</li>
          <li><b className="block">07.00</b>Warung buka, lauk masih lengkap</li>
        </ol>
      </section>

      <OwnerMode menu={menu} onUpdate={updateItem} />

      <section className="mx-auto mt-10 max-w-[640px] px-5">
        <div className="rounded-2xl bg-[#1F4D2B] p-6 text-[#F7F3E6]">
          <h2 className="text-2xl" style={sign}>Mampir, ya</h2>
          <p className="mt-2">Jl. Contoh Raya No. 12, Semarang</p>
          <dl className="mt-3 grid grid-cols-[auto_auto] justify-between gap-y-1 text-sm">
            <dt>Senin sampai Jumat</dt><dd className="text-right font-bold">07.00 - 21.00</dd>
            <dt>Sabtu</dt><dd className="text-right font-bold">07.00 - 22.00</dd>
            <dt>Minggu</dt><dd className="text-right font-bold">08.00 - 20.00</dd>
          </dl>
        </div>
        <details className="mt-6 text-xs text-[#5C6B58]">
          <summary className="min-h-11 cursor-pointer">Sumber foto (Wikimedia Commons)</summary>
          <ul className="space-y-1">
            {Object.entries(photos).map(([id, p]) => (
              <li key={id}>
                <a href={p.page} target="_blank" rel="noreferrer" className="underline">{baseMenu.find((m) => m.id === id).name}</a>: {p.by}
              </li>
            ))}
          </ul>
        </details>
      </section>

      <AnimatePresence>
        {count > 0 && !open && (
          <motion.button initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} onClick={() => setOpen(true)}
            className="fixed inset-x-4 bottom-4 z-40 mx-auto flex min-h-14 max-w-[480px] items-center justify-between rounded-2xl bg-[#C9361F] px-5 font-bold text-white shadow-2xl">
            <span>Lihat nota · {count} item</span>
            <span>{rupiah(total)}</span>
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence>{open && count > 0 && <Nota lines={lines} total={total} onChange={change} onClose={closeNota} />}</AnimatePresence>
    </div>
  )
}

export default function WarungDemo() {
  return (
    <DemoShell>
      <Page />
    </DemoShell>
  )
}
