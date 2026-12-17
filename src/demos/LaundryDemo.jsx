import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import DemoShell, { useDemoToast } from './DemoShell.jsx'

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')

const services = [
  { id: 'reg', name: 'Cuci Setrika Reguler', price: 7000, days: '2 hari', icon: '👕' },
  { id: 'exp', name: 'Cuci Setrika Express', price: 12000, days: 'Hari ini selesai', icon: '⚡' },
  { id: 'lip', name: 'Cuci Lipat', price: 5000, days: '2 hari', icon: '🧺' },
  { id: 'sep', name: 'Cuci Sepatu (per pasang)', price: 35000, days: '3 hari', icon: '👟' },
]

const stages = ['Diterima', 'Dicuci', 'Disetrika', 'Siap diambil']
const orders = { 'LD-2041': 2, 'LD-2042': 3, 'LD-2043': 0 }

function Estimator() {
  const [sid, setSid] = useState('reg')
  const [kg, setKg] = useState(3)
  const s = services.find((x) => x.id === sid)
  return (
    <div className="rounded-3xl bg-white p-6 shadow-[0_8px_24px_rgba(31,92,140,.1)]">
      <h3 className="mb-4 font-serif text-2xl">Hitung perkiraan biaya</h3>
      <div className="mb-5 flex flex-wrap gap-2">
        {services.map((x) => (
          <button
            key={x.id}
            onClick={() => setSid(x.id)}
            className={`min-h-11 rounded-full px-4 text-sm font-bold transition-colors ${
              sid === x.id ? 'bg-[#1F5C8C] text-white' : 'bg-[#E6F0F8] text-[#1F5C8C]'
            }`}
          >
            {x.name.replace(' (per pasang)', '')}
          </button>
        ))}
      </div>
      <label className="mb-1 flex justify-between text-sm font-bold">
        <span>{sid === 'sep' ? 'Jumlah pasang' : 'Berat cucian'}</span>
        <span>{kg} {sid === 'sep' ? 'pasang' : 'kg'}</span>
      </label>
      <input
        type="range"
        min="1"
        max="15"
        value={kg}
        onChange={(e) => setKg(+e.target.value)}
        className="mb-5 w-full accent-[#1F5C8C]"
      />
      <div className="flex items-end justify-between rounded-2xl bg-[#D6E6F2] px-5 py-4">
        <div className="text-sm text-[#3B5F7A]">Selesai: {s.days}</div>
        <motion.div key={s.price * kg} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-serif text-3xl font-semibold text-[#1F5C8C]">
          {rupiah(s.price * kg)}
        </motion.div>
      </div>
    </div>
  )
}

function StatusCheck() {
  const [code, setCode] = useState('')
  const [res, setRes] = useState(null)
  const check = (e) => {
    e.preventDefault()
    const k = code.trim().toUpperCase()
    setRes(k in orders ? { code: k, step: orders[k] } : { code: k, step: -1 })
  }
  return (
    <div className="rounded-3xl bg-[#1F5C8C] p-6 text-white">
      <h3 className="mb-1 font-serif text-2xl">Cek status cucian</h3>
      <p className="mb-4 text-sm text-[#CFE0EE]">Coba kode contoh: LD-2041</p>
      <form onSubmit={check} className="mb-4 flex gap-2">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Masukkan kode"
          aria-label="Kode cucian"
          className="min-h-12 min-w-0 flex-1 rounded-xl bg-white/15 px-4 text-white placeholder:text-white/60"
        />
        <button className="min-h-12 rounded-xl bg-[#F9C46B] px-5 font-bold text-[#0F2D57]">Cek</button>
      </form>
      <AnimatePresence mode="wait">
        {res && (
          <motion.div key={res.code + res.step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {res.step < 0 ? (
              <p className="text-[#FFD9D0]">Kode tidak ditemukan. Cek lagi ya.</p>
            ) : (
              <ol className="space-y-2.5">
                {stages.map((st, i) => (
                  <li key={st} className="flex items-center gap-3">
                    <motion.span
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.12, type: 'spring' }}
                      className={`grid size-7 place-items-center rounded-full text-sm font-bold ${
                        i <= res.step ? 'bg-[#F9C46B] text-[#0F2D57]' : 'bg-white/20'
                      }`}
                    >
                      {i <= res.step ? '✓' : i + 1}
                    </motion.span>
                    <span className={i <= res.step ? 'font-bold' : 'text-white/70'}>{st}</span>
                  </li>
                ))}
              </ol>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Page() {
  const toast = useDemoToast()
  return (
    <div className="min-h-screen bg-[#F3F8FC] pb-24 text-[#0F2D57]">
      <header className="mx-auto flex max-w-[1000px] items-center justify-between px-5 py-5">
        <div className="font-serif text-2xl font-semibold text-[#1F5C8C]">Laundry Bersih Jaya</div>
        <a href="#jemput" className="rounded-full bg-[#1F5C8C] px-5 py-2.5 text-sm font-bold text-white">Jemput cucian</a>
      </header>

      <section className="mx-auto grid max-w-[1000px] items-center gap-8 px-5 pb-12 pt-4 md:grid-cols-2">
        <div>
          <h1 className="mb-4 font-serif text-[clamp(2.4rem,8vw,3.8rem)] leading-[1.05]">Cucian beres, kamu tinggal santai.</h1>
          <p className="mb-6 max-w-[420px] text-lg text-[#3B5F7A]">Dijemput dari rumah, diantar kembali wangi dan rapi. Pantau statusnya dari HP.</p>
          <a href="#jemput" className="inline-flex min-h-12 items-center rounded-full bg-[#0F2D57] px-7 font-bold text-white">Atur jadwal jemput</a>
        </div>
        <div className="relative grid aspect-[5/4] place-items-center overflow-hidden rounded-[28px] bg-[#D6E6F2]">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="absolute rounded-full border-2 border-white/80 bg-white/30"
              style={{ width: 14 + i * 9, height: 14 + i * 9, left: `${14 + i * 17}%`, bottom: '8%' }}
              animate={{ y: [0, -190 - i * 14], opacity: [0, 0.9, 0] }}
              transition={{ duration: 4 + i * 0.5, repeat: Infinity, delay: i * 0.7, ease: 'easeOut' }}
            />
          ))}
          <motion.span className="relative text-[100px]" animate={{ rotate: [-4, 4, -4] }} transition={{ duration: 3, repeat: Infinity }}>🧺</motion.span>
        </div>
      </section>

      <section className="mx-auto max-w-[1000px] px-5">
        <h2 className="mb-5 font-serif text-4xl">Layanan & harga</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -5 }}
              className="rounded-2xl bg-white p-4 shadow-[0_6px_18px_rgba(31,92,140,.08)]"
            >
              <div className="mb-2 text-3xl">{s.icon}</div>
              <h3 className="text-sm font-bold leading-snug">{s.name}</h3>
              <div className="mt-1 font-bold text-[#1F5C8C]">{rupiah(s.price)}</div>
              <div className="text-xs text-[#3B5F7A]">{s.days}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-12 grid max-w-[1000px] gap-6 px-5 md:grid-cols-2">
        <Estimator />
        <StatusCheck />
      </section>

      <section id="jemput" className="mx-auto mt-12 max-w-[1000px] scroll-mt-14 px-5">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            toast('Di website asli, permintaan jemput ini terkirim ke WhatsApp laundry.')
          }}
          className="grid gap-3 rounded-3xl bg-white p-6 shadow-[0_8px_24px_rgba(31,92,140,.1)] sm:grid-cols-2"
        >
          <h2 className="font-serif text-3xl sm:col-span-2">Atur jadwal jemput</h2>
          <input required placeholder="Nama kamu" aria-label="Nama" className="min-h-12 rounded-xl bg-[#EEF4F9] px-4" />
          <select aria-label="Waktu jemput" className="min-h-12 rounded-xl bg-[#EEF4F9] px-4">
            <option>Pagi (08.00 - 11.00)</option>
            <option>Siang (12.00 - 15.00)</option>
            <option>Sore (16.00 - 19.00)</option>
          </select>
          <input required placeholder="Alamat penjemputan" aria-label="Alamat" className="min-h-12 rounded-xl bg-[#EEF4F9] px-4 sm:col-span-2" />
          <button className="min-h-12 rounded-xl bg-[#1F5C8C] font-bold text-white sm:col-span-2">Kirim permintaan jemput</button>
        </form>
      </section>
    </div>
  )
}

export default function LaundryDemo() {
  return (
    <DemoShell>
      <Page />
    </DemoShell>
  )
}
