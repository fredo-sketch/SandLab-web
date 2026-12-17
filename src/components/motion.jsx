import { motion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

// Muncul pelan dari bawah saat masuk layar. Hanya sekali.
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div', ...props }) {
  const Tag = motion[as]
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.7, delay, ease }}
      className={className}
      {...props}
    >
      {children}
    </Tag>
  )
}

// Judul yang naik kata per kata dari balik "garis potong".
export function WordsReveal({ text, className = '', delay = 0, as = 'h2' }) {
  const Tag = motion[as]
  const words = text.split(' ')
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.75, ease } } }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  )
}

export { ease }
