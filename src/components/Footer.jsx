import wordmark from '../assets/sandlab-wordmark.png'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, navLinks } from '../content.js'
import { containerClass } from './ui.jsx'

const linkClass = 'inline-flex min-h-11 items-center text-navy hover:text-clay'

export default function Footer() {
  return (
    <footer className="bg-cream pb-[104px] pt-10">
      <div className={`${containerClass} flex flex-wrap items-center justify-between gap-x-8 gap-y-5`}>
        <img src={wordmark} alt="SandLab" className="block h-10 w-auto" />
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-[15px] font-medium">
          {navLinks
            .filter((l) => l.href !== '#cara')
            .map((l) => (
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
    </footer>
  )
}
