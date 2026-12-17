import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import DemoShell, { useDemoToast } from './DemoShell.jsx'

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')

const menu = [
  { id: 1, cat: 'Nasi', name: 'Nasi Rames Komplit', desc: 'Nasi, ayam, tempe orek, sayur, sambal.', price: 18000, icon: '🍛' },
  { id: 2, cat: 'Nasi', name: 'Nasi Goreng Kampung', desc: 'Telur mata sapi dan kerupuk.', price: 16000, icon: '🍳' },
  { id: 3, cat: 'Nasi', name: 'Nasi Liwet Ayam', desc: 'Gurih santan, lalapan segar.', price: 20000, icon: '🍚' },
  { id: 4, cat: 'Lauk', name: 'Ayam Goreng Kremes', desc: 'Renyah di luar, empuk di dalam.', price: 12000, icon: '🍗' },
  { id: 5, cat: 'Lauk', name: 'Tempe Mendoan (3)', desc: 'Digoreng setengah matang.', price: 6000, icon: '🟫' },
  { id: 6, cat: 'Lauk', name: 'Sayur Asem', desc: 'Segar, sedikit asam manis.', price: 7000, icon: '🥬' },
  { id: 7, cat: 'Minum', name: 'Es Teh Manis', desc: 'Teh pekat dengan es batu.', price: 4000, icon: '🧋' },
  { id: 8, cat: 'Minum', name: 'Es Jeruk Peras', desc: 'Jeruk asli, tanpa sirup.', price: 7000, icon: '🍊' },
]
const cats = ['Semua', 'Nasi', 'Lauk', 'Minum']

function Page() {
  const toast = useDemoToast()
  const [cat, setCat] = useState('Semua')
  const [cart, setCart] = useState({})

  const items = menu.filter((m) => cat === 'Semua' || m.cat === cat)
  const { count, total } = useMemo(() => {
    let c = 0
    let t = 0
    for (const m of menu) {
      const q = cart[m.id] || 0
      c += q
      t += q * m.price
    }
    return { count: c, total: t }
  }, [cart])

  const change = (id, d) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] || 0) + d) }))

  return (
    <div className="min-h-screen bg-[#FFF8EC] pb-28 text-[#3A1F0E]">
      <header className="mx-auto flex max-w-[1000px] items-center justify-between px-5 py-5">
        <div className="font-serif text-2xl font-semibold text-[#C8561B]">Warung Bu Ratna</div>
        <a href="#menu" className="rounded-full bg-[#C8561B] px-5 py-2.5 text-sm font-bold text-white">
          Lihat menu
        </a>
      </header>

      <section className="mx-auto grid max-w-[1000px] items-center gap-8 px-5 pb-12 pt-4 md:grid-cols-2">
        <div>
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FBE3B8] px-3.5 py-1.5 text-sm font-semibold">
            <span className="size-2 rounded-full bg-[#2E9E4F]" /> Buka sekarang, sampai 21.00
          </span>
          <h1 className="mb-4 font-serif text-[clamp(2.4rem,8vw,3.8rem)] leading-[1.05]">
            Masakan rumahan, hangat tiap hari.
          </h1>
          <p className="mb-6 max-w-[420px] text-lg text-[#6B4A33]">
            Pilih menu, atur jumlahnya, lalu kirim pesanan ke WhatsApp warung. Tanpa antre.
          </p>
          <a href="#menu" className="inline-flex min-h-12 items-center rounded-full bg-[#3A1F0E] px-7 font-bold text-white">
            Pesan sekarang
          </a>
        </div>
        <motion.div
          initial={{ rotate: -4, scale: 0.92, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 80, damping: 14 }}
          className="grid aspect-[5/4] place-items-center rounded-[28px] bg-[#FBE3B8] text-[110px]"
        >
          <motion.span animate={{ y: [0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity }}>
            🍛
          </motion.span>
        </motion.div>
      </section>

      <section id="menu" className="mx-auto max-w-[1000px] px-5 scroll-mt-14">
        <h2 className="mb-5 font-serif text-4xl">Menu hari ini</h2>
        <div className="mb-6 flex gap-2 overflow-x-auto">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`relative min-h-11 shrink-0 rounded-full px-5 text-sm font-bold ${
                cat === c ? 'text-white' : 'bg-[#F3E2C4] text-[#6B4A33]'
              }`}
            >
              {cat === c && (
                <motion.span
                  layoutId="warung-chip"
                  className="absolute inset-0 rounded-full bg-[#C8561B]"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-4 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {items.map((m) => {
              const q = cart[m.id] || 0
              return (
                <motion.article
                  layout
                  key={m.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-[0_6px_18px_rgba(120,60,20,.08)]"
                >
                  <div className="grid size-[72px] shrink-0 place-items-center rounded-xl bg-[#FBE3B8] text-4xl">{m.icon}</div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold">{m.name}</h3>
                    <p className="text-sm text-[#6B4A33]">{m.desc}</p>
                    <div className="mt-1 font-bold text-[#C8561B]">{rupiah(m.price)}</div>
                  </div>
                  {q === 0 ? (
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => change(m.id, 1)}
                      aria-label={`Tambah ${m.name}`}
                      className="grid size-11 shrink-0 place-items-center rounded-full bg-[#C8561B] text-2xl text-white"
                    >
                      +
                    </motion.button>
                  ) : (
                    <div className="flex shrink-0 items-center gap-2">
                      <button onClick={() => change(m.id, -1)} aria-label="Kurangi" className="grid size-9 place-items-center rounded-full bg-[#F3E2C4] text-xl">−</button>
                      <span className="w-5 text-center font-bold">{q}</span>
                      <button onClick={() => change(m.id, 1)} aria-label="Tambah" className="grid size-9 place-items-center rounded-full bg-[#C8561B] text-xl text-white">+</button>
                    </div>
                  )}
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      <section className="mx-auto mt-14 grid max-w-[1000px] gap-6 px-5 md:grid-cols-2">
        <div className="rounded-3xl bg-[#FBE3B8] p-6">
          <h2 className="mb-3 font-serif text-3xl">Jam buka</h2>
          <ul className="space-y-1.5 text-[#6B4A33]">
            <li className="flex justify-between"><span>Senin sampai Jumat</span><b>07.00 - 21.00</b></li>
            <li className="flex justify-between"><span>Sabtu</span><b>07.00 - 22.00</b></li>
            <li className="flex justify-between"><span>Minggu</span><b>08.00 - 20.00</b></li>
          </ul>
        </div>
        <div className="rounded-3xl bg-[#3A1F0E] p-6 text-white">
          <h2 className="mb-3 font-serif text-3xl">Alamat</h2>
          <p className="text-[#F3E2C4]">Jl. Contoh Raya No. 12, Semarang</p>
          <p className="mt-2 text-sm text-[#CDB59B]">Alamat contoh. Di website asli, bagian ini berisi peta dan alamat warungmu.</p>
        </div>
      </section>

      <AnimatePresence>
        {count > 0 && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            className="fixed inset-x-0 bottom-0 z-40 p-4"
          >
            <div className="mx-auto flex max-w-[600px] items-center justify-between gap-3 rounded-2xl bg-[#3A1F0E] p-3 pl-5 text-white shadow-2xl">
              <div>
                <div className="text-sm text-[#CDB59B]">{count} item</div>
                <div className="text-lg font-bold">{rupiah(total)}</div>
              </div>
              <button
                onClick={() => toast('Di website asli, tombol ini membuka WhatsApp warung dengan daftar pesananmu.')}
                className="min-h-12 rounded-xl bg-[#25D366] px-5 font-bold text-[#0B3B1C]"
              >
                Pesan via WhatsApp
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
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
