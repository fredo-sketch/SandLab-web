import wordmark from '../assets/sandlab-wordmark.png'
import { navLinks } from '../content.js'
import { WaLink, containerClass } from './ui.jsx'

export default function Navbar() {
  return (
    <nav className={`${containerClass} flex items-center justify-between gap-4 py-[18px]`}>
      <a href="#top" aria-label="SandLab, ke atas" className="block shrink-0">
        <img src={wordmark} alt="SandLab" className="block h-10 w-auto" />
      </a>
      <div className="flex items-center gap-7 text-[15px] font-medium">
        <div className="hidden gap-7 md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-navy hover:text-clay">
              {l.label}
            </a>
          ))}
        </div>
        <WaLink className="inline-flex min-h-11 items-center rounded-full bg-navy px-5 font-bold text-white transition hover:bg-[#16407a]">
          Chat WhatsApp
        </WaLink>
      </div>
    </nav>
  )
}
