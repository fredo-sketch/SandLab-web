import { useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimationControls, useMotionValue, useSpring, useTransform } from 'motion/react'
import { templateFilters, templates } from '../content.js'
import { WaLink, containerClass, h2Class } from './ui.jsx'
import { Reveal, WordsReveal } from './motion.jsx'
import PreviewModal from './PreviewModal.jsx'

function Peg() {
  return (
    <svg
      width="26"
      height="58"
      viewBox="0 0 26 58"
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-[-22px] z-[2] -ml-[13px] block"
    >
      <rect x="2" y="1" width="22" height="56" rx="7" fill="#DDB574" stroke="#8A6A33" strokeWidth="1.5" />
      <path d="M13 26V56" stroke="#8A6A33" strokeWidth="2" strokeLinecap="round" />
      <path d="M7 8h12" stroke="#F3DDAE" strokeWidth="2" strokeLinecap="round" />
      <circle cx="13" cy="23" r="4.5" fill="#B8BCC6" stroke="#5B6070" strokeWidth="1.5" />
    </svg>
  )
}

function TemplateCard({ t, index, flipped, selected, onFlip }) {
  const ref = useRef(null)
  const swing = useAnimationControls()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rx = useSpring(useTransform(py, [0, 1], [10, -10]), { stiffness: 220, damping: 20 })
  const ry = useSpring(useTransform(px, [0, 1], [-12, 12]), { stiffness: 220, damping: 20 })
  const glare = useTransform(
    [px, py],
    ([x, y]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.55), transparent 55%)`,
  )

  const onMove = (e) => {
    if (e.pointerType === 'touch') return
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  const shadow = 'shadow-[0_12px_26px_rgba(15,45,87,.2)]'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -50, rotate: -6 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      exit={{ opacity: 0, y: 40, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 160, damping: 16, delay: index * 0.06 }}
      style={{ transformOrigin: '50% 0' }}
      className="relative w-[150px] shrink-0 lg:w-[164px]"
    >
      {/* Ayun pelan terus-menerus, fase berbeda tiap kartu */}
      <motion.div
        style={{ transformOrigin: '50% 0' }}
        animate={{ rotate: [0, 1.6, 0, -1.6, 0] }}
        transition={{ duration: 5 + (index % 3), repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
      >
        {/* Ayunan kuat saat diketuk */}
        <motion.div animate={swing} style={{ transformOrigin: '50% 0' }}>
          <div className="relative" style={{ perspective: 900 }}>
            <motion.button
              ref={ref}
              type="button"
              onPointerMove={onMove}
              onPointerLeave={onLeave}
              onClick={() => {
                onFlip()
                swing.start({ rotate: [0, 9, -7, 4, -2, 0], transition: { duration: 1.1, ease: 'easeOut' } })
              }}
              whileHover={{ y: 6, scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              aria-label={`Balik kartu contoh desain ${t.name}`}
              aria-pressed={flipped}
              style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
              className="relative block aspect-[164/212] w-full cursor-pointer"
            >
              <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 90, damping: 14 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="absolute inset-0"
              >
                {/* Depan: tampilan laptop */}
                <div
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                  className={`absolute inset-0 flex flex-col overflow-hidden rounded-t-md rounded-b-[14px] bg-white ${shadow} ${
                    selected ? 'ring-[3px] ring-orange' : ''
                  }`}
                >
                  <div className="flex h-[22px] flex-none items-center gap-1 bg-white px-[9px]">
                    <span className="size-1.5 rounded-full bg-[#F2B6A0]" />
                    <span className="size-1.5 rounded-full bg-[#F4D58D]" />
                    <span className="size-1.5 rounded-full bg-[#B9D8B0]" />
                  </div>
                  <div className="flex min-h-0 flex-1 flex-col gap-2 p-2.5" style={{ background: t.tint }}>
                    <div className="h-[9px] w-1/2 flex-none rounded-[3px]" style={{ background: t.accent }} />
                    <div
                      className="flex min-h-0 flex-1 flex-col items-start justify-end gap-[5px] rounded-lg p-2.5"
                      style={{ background: t.accent }}
                    >
                      <motion.div
                        animate={{ width: ['40%', '78%', '40%'] }}
                        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 }}
                        className="h-[7px] rounded-[3px] bg-white/90"
                      />
                      <div className="h-[7px] w-1/2 rounded-[3px] bg-white/60" />
                      <div className="mt-[3px] h-4 w-[46px] rounded-lg bg-white" />
                    </div>
                    <div className="flex flex-none gap-1.5">
                      <div className="h-[30px] flex-1 rounded-md bg-white/75" />
                      <div className="h-[30px] flex-1 rounded-md bg-white/75" />
                    </div>
                  </div>
                  <motion.div
                    aria-hidden="true"
                    style={{ background: glare }}
                    className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                  />
                </div>

                {/* Belakang: tampilan HP */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className={`absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden rounded-t-md rounded-b-[14px] bg-white pt-3 ${shadow}`}
                >
                  <motion.div
                    animate={flipped ? { y: [10, 0], opacity: [0, 1] } : {}}
                    transition={{ delay: 0.25, duration: 0.5 }}
                    className="flex h-[122px] w-[74px] flex-col gap-[5px] overflow-hidden rounded-[15px] border-[3px] border-navy p-[7px]"
                    style={{ background: t.tint }}
                  >
                    <div className="h-1.5 w-[45%] rounded-[3px]" style={{ background: t.accent }} />
                    <div className="h-[38px] rounded-md" style={{ background: t.accent }} />
                    <div className="h-[5px] w-4/5 rounded-[3px] bg-navy/35" />
                    <div className="h-[5px] w-[55%] rounded-[3px] bg-navy/20" />
                    <motion.div
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                      className="mt-auto h-[13px] rounded-[7px] bg-navy"
                    />
                  </motion.div>
                  <div className="text-xs font-bold">Tampilan di HP</div>
                </div>
              </motion.div>
            </motion.button>
          </div>
          <Peg />
        </motion.div>
      </motion.div>
      <div className="mt-3 text-center font-serif text-[17px] font-semibold leading-snug">{t.name}</div>
      <div className="mt-1 text-center text-xs font-bold text-clay">{t.demo ? 'Bisa dicoba →' : 'Segera hadir'}</div>
    </motion.div>
  )
}

export default function Templates() {
  const [filter, setFilter] = useState('semua')
  const [flipped, setFlipped] = useState({})
  const [selectedId, setSelectedId] = useState(templates[0].id)
  const [preview, setPreview] = useState(null)

  const visible = templates.filter((t) => filter === 'semua' || t.cat === filter)
  const selected = templates.find((t) => t.id === selectedId) ?? templates[0]

  // Kartu dengan contoh jadi: buka pratinjau. Kartu lain: balik untuk melihat versi HP.
  const open = (t) => {
    setSelectedId(t.id)
    if (t.demo) setPreview(t)
    else setFlipped((f) => ({ ...f, [t.id]: !f[t.id] }))
  }

  return (
    <section id="contoh" className="bg-sand pb-12 pt-14 sm:pb-[88px] sm:pt-20 lg:pt-24">
      <div className={containerClass}>
        <WordsReveal text="Intip dulu contohnya." className={`${h2Class} mb-3.5`} />
        <Reveal as="p" delay={0.15} className="mb-7 max-w-[560px] text-lg text-ink">
          Buatan kami sendiri, bukan karya klien. Ketuk kartu untuk mencoba websitenya langsung.
        </Reveal>

        <div className="mb-5 flex flex-wrap gap-x-6 border-b border-[#D2BD8C]" role="group" aria-label="Filter contoh desain">
          {templateFilters.map((f) => {
            const active = filter === f.id
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className={`relative -mb-px min-h-12 px-0.5 text-base transition-colors ${
                  active ? 'font-bold text-navy' : 'font-medium text-ink hover:text-navy'
                }`}
              >
                {f.label}
                {active && (
                  <motion.span
                    layoutId="filter-underline"
                    className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-navy"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </button>
            )
          })}
        </div>
        <p className="mb-1.5 text-sm font-bold text-clay lg:hidden">Geser ke samping untuk melihat lainnya →</p>

        <div className="-mx-5 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:px-8 lg:-mx-2.5 lg:overflow-visible lg:px-2.5">
          <div className="relative w-max min-w-full pt-[30px] lg:w-auto">
            {/* Tali jemuran */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-[27px] h-[5px] origin-left rounded-[3px] shadow-[0_3px_6px_rgba(15,45,87,.18)]"
              style={{ background: 'repeating-linear-gradient(135deg,#9C7B45 0 3px,#BE9C60 3px 6px)' }}
            />
            <span className="absolute -left-[7px] top-[22px] size-4 rounded-full bg-[#7A5C2E]" />
            <span className="absolute -right-[7px] top-[22px] size-4 rounded-full bg-[#7A5C2E]" />
            <motion.div layout className="relative flex flex-nowrap gap-x-4 px-1.5 lg:flex-wrap lg:gap-x-6">
              <AnimatePresence mode="popLayout">
                {visible.map((t, i) => (
                  <TemplateCard
                    key={t.id}
                    t={t}
                    index={i}
                    flipped={!!flipped[t.id]}
                    selected={selectedId === t.id}
                    onFlip={() => open(t)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        <motion.div
          layout
          animate={{ backgroundColor: selected.tint }}
          transition={{ duration: 0.5 }}
          className="mt-7 flex flex-wrap items-center justify-between gap-[18px] rounded-[20px] px-5 py-[22px] sm:px-[30px]"
        >
          <div className="min-w-[260px] flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-0.5 font-serif text-[22px] font-semibold">Contoh: {selected.name}</div>
                <p className="text-base text-ink">{selected.text}</p>
                {!selected.demo && <p className="mt-1 text-sm font-bold text-clay">Contoh lengkapnya menyusul. Ketuk kartu untuk melihat versi HP.</p>}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex flex-wrap gap-3">
            {selected.demo && (
              <motion.button
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setPreview(selected)}
                className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-navy px-[26px] font-bold text-white"
              >
                Coba websitenya
              </motion.button>
            )}
            <motion.span whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="inline-flex">
              <WaLink className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-orange px-[26px] font-bold text-navy hover:bg-[#ffa63d]">
                Mau yang seperti ini?
              </WaLink>
            </motion.span>
          </div>
        </motion.div>
      </div>
      <PreviewModal template={preview} onClose={() => setPreview(null)} />
    </section>
  )
}
