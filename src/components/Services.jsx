import { motion } from 'motion/react'
import { services } from '../content.js'
import { containerClass, h2Class } from './ui.jsx'
import { Reveal, WordsReveal } from './motion.jsx'

export default function Services() {
  return (
    <section id="layanan" className="bg-paper py-14 sm:py-20 lg:py-24">
      <div className={containerClass}>
        <WordsReveal text="Yang kami buat" className={`${h2Class} mb-8`} />
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="h-px origin-left bg-navy"
        />
        <div>
          {services.map((s, i) => (
            <Reveal key={s.no} delay={(i % 3) * 0.06} y={22}>
              <motion.div
                whileHover="hover"
                initial="rest"
                className="group relative flex flex-wrap items-baseline gap-x-5 gap-y-1 overflow-hidden border-b border-line py-[22px]"
              >
                <motion.span
                  aria-hidden="true"
                  variants={{ rest: { scaleY: 0 }, hover: { scaleY: 1 } }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 origin-bottom bg-sand"
                />
                <motion.div
                  variants={{ rest: { x: 0 }, hover: { x: 10 } }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="relative flex w-full flex-wrap items-baseline gap-x-5 gap-y-1"
                >
                  <div className="w-9 font-serif text-xl text-clay">{s.no}</div>
                  <h3 className="min-w-[200px] flex-1 font-serif text-[clamp(1.5rem,5.6vw,1.875rem)] font-semibold leading-tight">
                    {s.title}
                  </h3>
                  <p className="min-w-[240px] flex-1 text-[17px] text-ink">{s.text}</p>
                </motion.div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
