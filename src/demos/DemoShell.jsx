import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { WaLink, btnAccent } from '../components/ui.jsx'

const ToastCtx = createContext(() => {})
export const useDemoToast = () => useContext(ToastCtx)

// Bingkai bersama semua halaman contoh: pita penanda "ini contoh", dan toast untuk tombol demo.
export default function DemoShell({ children }) {
  // Di dalam pratinjau (iframe) tautan kembali disembunyikan supaya tidak memuat beranda di dalam jendela.
  const inFrame = typeof window !== 'undefined' && window.self !== window.top
  const [msg, setMsg] = useState('')
  const timer = useRef()
  const toast = useCallback((m) => {
    setMsg(m)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMsg(''), 3200)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <ToastCtx.Provider value={toast}>
        <div className="sticky top-0 z-50 flex items-center justify-between gap-3 bg-navy px-4 py-2 text-[13px] text-white">
          <span>Ini contoh desain SandLab. Bisa dibuat sesuai usahamu.</span>
          {!inFrame && (
            <a href="/#contoh" className="shrink-0 font-bold underline underline-offset-2">
              Kembali ke SandLab
            </a>
          )}
        </div>
        {children}
        <aside className="bg-sand px-5 pb-28 pt-10 text-center text-navy">
          <h2 className="font-serif text-3xl font-semibold">Suka yang seperti ini?</h2>
          <p className="mx-auto mt-2 max-w-[440px] text-ink">
            Ini cuma website contoh. Nama, isi, harga, warna, dan fiturnya bisa disesuaikan dengan usahamu.
          </p>
          <WaLink className={`${btnAccent} mt-5`}>Ngobrol sama SandLab</WaLink>
        </aside>
        <AnimatePresence>
          {msg && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed inset-x-4 bottom-24 z-[70] mx-auto max-w-[420px] rounded-2xl bg-navy px-5 py-3.5 text-center text-sm text-white shadow-xl"
            >
              {msg}
            </motion.div>
          )}
        </AnimatePresence>
      </ToastCtx.Provider>
    </MotionConfig>
  )
}
