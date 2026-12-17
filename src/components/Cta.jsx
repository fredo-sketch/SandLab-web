import { motion } from 'motion/react'
import { WaLink, btnPrimary } from './ui.jsx'
import { Reveal, WordsReveal } from './motion.jsx'

// Dua lapis bukit pasir yang bergeser pelan di bawah ajakan chat.
function Dune({ fill, duration, from, to, className }) {
  return (
    <motion.svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      animate={{ x: [from, to, from] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
      className={`absolute bottom-0 left-[-5%] h-[90px] w-[110%] ${className}`}
    >
      <path d="M0 120V60C180 10 340 20 520 60s340 50 520 0 280-40 400 0v60z" fill={fill} />
    </motion.svg>
  )
}

export default function Cta() {
  return (
    <section id="kontak" className="relative overflow-hidden bg-dune pb-[120px] pt-14 sm:pt-20">
      <div className="mx-auto flex w-full max-w-[1000px] flex-col items-center px-5 text-center sm:px-8">
        <WordsReveal
          text="Belum kebayang? Ceritain aja dulu."
          className="mb-8 max-w-[760px] font-serif text-[clamp(2.5rem,10vw,3.875rem)] leading-[1.06] tracking-[-0.02em]"
        />
        <Reveal delay={0.3}>
          <motion.span whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="inline-flex">
            <WaLink className={btnPrimary}>Chat via WhatsApp</WaLink>
          </motion.span>
        </Reveal>
      </div>
      <Dune fill="#E3BF78" duration={9} from="0%" to="-4%" className="" />
      <Dune fill="#F8F1E3" duration={12} from="-3%" to="2%" className="h-[56px]" />
    </section>
  )
}
