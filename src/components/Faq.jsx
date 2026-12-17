import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { faqs } from '../content.js'
import { h2Class } from './ui.jsx'
import { Reveal, WordsReveal } from './motion.jsx'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="bg-cream py-14 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[860px] px-5 sm:px-8">
        <WordsReveal text="Sering ditanyakan" className={`${h2Class} mb-7`} />
        <div className="border-t border-navy">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} delay={i * 0.07} y={16} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 px-0.5 py-3.5 text-left text-[clamp(1.0625rem,4.6vw,1.1875rem)] font-bold transition-colors hover:text-clay"
                  >
                    <span>{f.q}</span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="flex-none text-[28px] leading-none text-clay"
                    >
                      +
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[600px] px-0.5 pb-[22px] text-[17px] text-ink">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
