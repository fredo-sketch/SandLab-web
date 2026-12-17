import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'motion/react'
import { pricing } from '../content.js'
import { WaLink, btnAccent, containerClass } from './ui.jsx'
import { Reveal } from './motion.jsx'

// Angka naik dari 0 saat panel terlihat.
function CountUp({ to, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -20% 0px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref}>
      Rp {n}
      {suffix}
    </span>
  )
}

export default function Pricing() {
  return (
    <section className="bg-cream pb-14 sm:pb-20 lg:pb-24">
      <div className={containerClass}>
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-9 rounded-[clamp(24px,4vw,32px)] bg-navy p-[clamp(28px,6vw,56px)] text-white lg:flex-row lg:items-center lg:gap-16"
        >
          <div className="min-w-0 flex-1">
            <div className="text-lg text-[#D8E0EE]">{pricing.from}</div>
            <div className="mb-3 font-serif text-[clamp(3.25rem,13vw,5.25rem)] leading-[1.02] tracking-[-0.02em] text-gold">
              <CountUp to={500} suffix=" ribu" />
            </div>
            <p className="mb-6 text-lg text-[#D8E0EE]">{pricing.note}</p>
            <motion.span whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="inline-flex">
              <WaLink className={btnAccent}>Tanya penawaran</WaLink>
            </motion.span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="mb-3 font-serif text-[22px] text-gold">{pricing.includesTitle}</div>
            <ul className="border-t border-white/20 text-[17px]">
              {pricing.includes.map((item, i) => (
                <Reveal as="li" key={item} delay={0.3 + i * 0.1} y={14} className="border-b border-white/20 py-[15px]">
                  {item}
                </Reveal>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
