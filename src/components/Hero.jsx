import { useEffect } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import mascot from '../assets/mascot-bucket.png'
import { WaLink, btnPrimary, containerClass } from './ui.jsx'

const ease = [0.22, 1, 0.36, 1]
const HEADLINE = 'Biar pelanggan nemu tokomu, lalu langsung pesan.'

// Butiran pasir kecil yang jatuh dari mulut ember.
const grains = Array.from({ length: 14 }, (_, i) => ({
  left: 30 + ((i * 7) % 16),
  size: 3 + (i % 3) * 1.5,
  delay: (i * 0.37) % 3,
  dur: 2.2 + (i % 4) * 0.35,
  drift: ((i % 5) - 2) * 6,
}))

export default function Hero() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const mascotX = useTransform(sx, [-1, 1], [-14, 14])
  const mascotY = useTransform(sy, [-1, 1], [-10, 10])
  const circleX = useTransform(sx, [-1, 1], [8, -8])

  const { scrollY } = useScroll()
  const duneY = useTransform(scrollY, [0, 600], [0, 50])
  const textY = useTransform(scrollY, [0, 600], [0, -40])

  useEffect(() => {
    const onMove = (e) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1)
      my.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [mx, my])

  const words = HEADLINE.split(' ')

  return (
    <header id="top" className="relative overflow-hidden bg-cream pt-[72px]">
      <div
        className={`${containerClass} flex flex-col items-center gap-8 pb-10 pt-6 sm:pb-14 sm:pt-10 lg:flex-row lg:gap-12`}
      >
        <motion.div style={{ y: textY }} className="min-w-0 flex-1">
          <h1
            aria-label={HEADLINE}
            className="mb-5 font-serif text-[clamp(2.6rem,8.6vw,4.5rem)] leading-[1.06] tracking-[-0.02em]"
          >
            {words.map((w, i) => (
              <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.14em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%', rotate: 4 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 0.9, delay: 0.25 + i * 0.09, ease }}
                >
                  {w}
                </motion.span>
                {i < words.length - 1 ? '\u00A0' : ''}
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0, ease }}
            className="mb-8 max-w-[500px] text-[clamp(1.125rem,4.8vw,1.25rem)] text-ink"
          >
            Website UMKM yang rapi di HP dan tersambung ke WhatsApp. Mulai Rp 500 ribu.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.15, ease }}
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            <motion.span whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="inline-flex">
              <WaLink className={btnPrimary}>Chat via WhatsApp</WaLink>
            </motion.span>
            <a
              href="#contoh"
              className="group inline-flex min-h-11 items-center gap-2 font-bold"
            >
              <span className="bg-gradient-to-r from-orange to-orange bg-[length:100%_3px] bg-bottom bg-no-repeat pb-1 transition-[background-size] duration-300 group-hover:bg-[length:100%_100%]">
                Lihat contoh desain
              </span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-1">↓</span>
            </a>
          </motion.div>
        </motion.div>

        <div className="flex w-full max-w-[420px] flex-1 justify-center lg:max-w-[440px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease }}
            className="relative aspect-[1/1.05] w-full"
          >
            <motion.div
              style={{ x: circleX }}
              animate={{ scale: [1, 1.035, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-[6%] top-[8%] aspect-square w-[88%] rounded-full bg-dune"
            />

            <motion.div
              style={{ x: mascotX, y: mascotY }}
              className="absolute left-[14%] top-[4%] w-[72%]"
            >
              <motion.img
                src={mascot}
                alt="Maskot SandLab: ember biru yang menumpahkan pasir"
                initial={{ y: -60, rotate: -8, opacity: 0 }}
                animate={{ y: [0, -10, 0], rotate: [0, 1.5, 0], opacity: 1 }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.5 },
                  y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
                  rotate: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
                }}
                whileHover={{ rotate: -6, scale: 1.04 }}
                className="block w-full cursor-pointer"
              />
            </motion.div>

            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {grains.map((g, i) => (
                <motion.span
                  key={i}
                  className="absolute rounded-full bg-[#D5AE5E]"
                  style={{ left: `${g.left}%`, top: '44%', width: g.size, height: g.size }}
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: [0, 0.9, 0], y: [0, 150], x: [0, g.drift] }}
                  transition={{ duration: g.dur, delay: 1 + g.delay, repeat: Infinity, ease: 'easeIn' }}
                />
              ))}
            </div>

            <motion.svg
              style={{ y: duneY }}
              viewBox="0 0 440 130"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute bottom-[4%] left-0 block h-[34%] w-full"
            >
              <path d="M0 130C0 74 92 42 190 54c80 10 140-24 250 16v60z" fill="#E0BB70" />
              <path d="M0 130C60 96 150 90 230 100c80 10 150-10 210 10v20z" fill="#D5AE5E" />
            </motion.svg>
          </motion.div>
        </div>
      </div>
    </header>
  )
}
