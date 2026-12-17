import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { WaLink } from './ui.jsx'

// Jendela pratinjau: menampilkan halaman contoh asli di dalam iframe, bisa dipilih laptop atau HP.
export default function PreviewModal({ template, onClose }) {
  const [device, setDevice] = useState('laptop')

  useEffect(() => {
    if (!template) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [template, onClose])

  return (
    <AnimatePresence>
      {template && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-stretch justify-center bg-navy/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau contoh ${template.name}`}
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 60, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 40, scale: 0.97, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            className="flex h-full w-full max-w-[1100px] flex-col overflow-hidden bg-cream sm:h-[min(860px,100%)] sm:rounded-3xl"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-paper px-4 py-3">
              <div className="min-w-0 flex-1 font-serif text-lg font-semibold">{template.name}</div>
              <div className="hidden rounded-full bg-sand p-1 sm:flex" role="group" aria-label="Ukuran layar">
                {[
                  ['laptop', 'Laptop'],
                  ['hp', 'HP'],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => setDevice(id)}
                    aria-pressed={device === id}
                    className="relative min-h-9 rounded-full px-4 text-sm font-bold"
                  >
                    {device === id && (
                      <motion.span
                        layoutId="device-pill"
                        className="absolute inset-0 rounded-full bg-navy"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className={`relative ${device === id ? 'text-white' : 'text-navy'}`}>{label}</span>
                  </button>
                ))}
              </div>
              <a
                href={template.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center rounded-full border border-navy px-4 text-sm font-bold hover:bg-navy hover:text-white"
              >
                Buka layar penuh ↗
              </a>
              <button
                onClick={onClose}
                aria-label="Tutup pratinjau"
                className="grid size-10 place-items-center rounded-full bg-sand text-xl hover:bg-dune"
              >
                ×
              </button>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#E9DDBF] sm:p-4">
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 200, damping: 26 }}
                className={`h-full overflow-hidden bg-white ${
                  device === 'hp' ? 'w-[390px] max-w-full rounded-[28px] border-[8px] border-navy' : 'w-full sm:rounded-xl'
                }`}
              >
                <iframe title={`Contoh ${template.name}`} src={template.demo} loading="lazy" className="size-full border-0" />
              </motion.div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-paper px-4 py-3">
              <p className="min-w-[200px] flex-1 text-sm text-ink">Ini contoh buatan SandLab, bukan website klien. Coba klik-klik, semuanya berfungsi.</p>
              <WaLink className="inline-flex min-h-11 items-center rounded-full bg-orange px-5 font-bold text-navy hover:bg-[#ffa63d]">
                Mau yang seperti ini?
              </WaLink>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
