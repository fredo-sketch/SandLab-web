import mascot from '../assets/mascot-bucket.png'
import { WaLink, btnPrimary, containerClass } from './ui.jsx'

export default function Hero() {
  return (
    <header id="top" className="relative overflow-hidden bg-cream">
      <div
        className={`${containerClass} flex flex-col items-center gap-8 pb-10 pt-6 sm:pb-14 sm:pt-10 lg:flex-row lg:gap-12`}
      >
        <div className="min-w-0 flex-1">
          <h1 className="mb-5 font-serif text-[clamp(2.75rem,9vw,4.75rem)] leading-[1.05] tracking-[-0.02em]">
            Tokomu buka 24 jam, tanpa lembur.
          </h1>
          <p className="mb-8 max-w-[500px] text-[clamp(1.125rem,4.8vw,1.25rem)] text-ink">
            Website UMKM yang rapi di HP dan siap menerima pesanan lewat WhatsApp. Mulai Rp 500 ribu.
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <WaLink className={btnPrimary}>Chat via WhatsApp</WaLink>
            <a
              href="#contoh"
              className="inline-flex min-h-11 items-center font-bold underline decoration-orange decoration-2 underline-offset-[5px]"
            >
              Lihat contoh desain
            </a>
          </div>
        </div>

        <div className="flex w-full max-w-[420px] flex-1 justify-center lg:max-w-[440px]">
          <div className="relative aspect-[1/1.05] w-full">
            <div className="absolute left-[6%] top-[8%] aspect-square w-[88%] rounded-full bg-dune" />
            <img
              src={mascot}
              alt="Maskot SandLab: ember biru yang menumpahkan pasir"
              className="absolute left-[14%] top-[4%] block w-[72%]"
            />
            <svg
              viewBox="0 0 440 130"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute bottom-[4%] left-0 block h-[34%] w-full"
            >
              <path d="M0 130C0 74 92 42 190 54c80 10 140-24 250 16v60z" fill="#E0BB70" />
              <path d="M0 130C60 96 150 90 230 100c80 10 150-10 210 10v20z" fill="#D5AE5E" />
            </svg>
          </div>
        </div>
      </div>
    </header>
  )
}
