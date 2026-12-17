import logo from '../assets/sandlab-logo-full.png'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, navLinks } from '../content.js'
import { containerClass } from './ui.jsx'
import { Reveal } from './motion.jsx'

const linkClass =
  'inline-flex min-h-11 items-center text-navy transition-colors hover:text-clay'

export default function Footer() {
  return (
    <footer className="bg-cream pb-[104px] pt-12">
      <Reveal className={`${containerClass} flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left`}>
        <img src={logo} alt="SandLab" className="block h-[150px] w-auto" />
        <div className="flex flex-col items-center gap-3 sm:items-end">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-[15px] font-medium sm:justify-end">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className={linkClass}>
                {l.label}
              </a>
            ))}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Instagram {INSTAGRAM_HANDLE}
            </a>
          </div>
          <div className="text-sm text-ink">© {new Date().getFullYear()} SandLab</div>
        </div>
      </Reveal>
    </footer>
  )
}
