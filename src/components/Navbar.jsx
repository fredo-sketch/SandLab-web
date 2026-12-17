import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import wordmark from '../assets/sandlab-wordmark.png'
import { navLinks } from '../content.js'
import { WaLink, containerClass } from './ui.jsx'

function useActiveSection(ids) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [ids])
  return active
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 })
  const active = useActiveSection(navLinks.map((l) => l.href.slice(1)))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || open
          ? 'bg-cream/85 shadow-[0_1px_0_rgba(15,45,87,.08)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className={`${containerClass} flex items-center justify-between gap-4 py-3`}>
        <a href="#top" aria-label="SandLab, ke atas" className="block shrink-0">
          <img src={wordmark} alt="SandLab" className="block h-9 w-auto sm:h-10" />
        </a>

        <div className="flex items-center gap-2 text-[15px] font-medium">
          <div className="mr-5 hidden gap-1 md:flex">
            {navLinks.map((l) => {
              const on = active === l.href.slice(1)
              return (
                <a
                  key={l.href}
                  href={l.href}
                  className={`relative inline-flex min-h-11 items-center px-3 transition-colors ${
                    on ? 'text-navy' : 'text-ink hover:text-navy'
                  }`}
                >
                  {l.label}
                  {on && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 bottom-1.5 h-[3px] rounded-full bg-orange"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </a>
              )
            })}
          </div>
          <WaLink className="hidden min-h-11 items-center rounded-full bg-navy px-5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#16407a] sm:inline-flex">
            Chat WhatsApp
          </WaLink>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            className="flex size-11 items-center justify-center rounded-full md:hidden"
          >
            <span className="relative block h-3.5 w-6">
              <motion.span
                className="absolute left-0 top-0 h-[2.5px] w-6 rounded bg-navy"
                animate={open ? { y: 5.5, rotate: 45 } : { y: 0, rotate: 0 }}
              />
              <motion.span
                className="absolute left-0 top-[11px] h-[2.5px] w-6 rounded bg-navy"
                animate={open ? { y: -5.5, rotate: -45 } : { y: 0, rotate: 0 }}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden md:hidden"
          >
            <div className={`${containerClass} flex flex-col pb-5`}>
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => {
                    // Menu ditutup dulu, lalu gulir manual: tautan #hash biasa sering gagal
                    // di HP karena elemen tautan ikut hilang saat menu menutup.
                    e.preventDefault()
                    setOpen(false)
                    const id = l.href.slice(1)
                    setTimeout(() => {
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      history.replaceState(null, '', l.href)
                    }, 120)
                  }}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.1 }}
                  className="flex min-h-14 items-center border-b border-line font-serif text-2xl"
                >
                  {l.label}
                </motion.a>
              ))}
              <WaLink className="mt-4 inline-flex min-h-[52px] items-center justify-center rounded-full bg-navy font-bold text-white">
                Chat WhatsApp
              </WaLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        style={{ scaleX: progress }}
        className="h-[3px] origin-left bg-gradient-to-r from-navy to-orange"
        aria-hidden="true"
      />
    </motion.header>
  )
}
