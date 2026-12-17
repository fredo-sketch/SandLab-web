import { motion } from 'motion/react'
import { steps } from '../content.js'
import { containerClass, h2Class } from './ui.jsx'
import { Reveal, WordsReveal } from './motion.jsx'

export default function Process() {
  return (
    <section id="cara" className="bg-cream py-14 sm:py-20 lg:py-24">
      <div className={containerClass}>
        <WordsReveal text="Empat langkah" className={`${h2Class} mb-11`} />
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.12} className="min-w-0">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.12 + 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="mb-5 h-0.5 origin-left bg-navy"
              />
              <motion.div whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                <div className="font-serif text-xl text-clay">{s.no}</div>
                <h3 className="mb-2 mt-1 font-serif text-[clamp(1.375rem,5.6vw,1.75rem)] font-semibold">
                  {s.title}
                </h3>
                <p className="text-[17px] text-ink">{s.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
