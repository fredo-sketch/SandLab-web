import mascot from '../assets/mascot-bucket.png'
import { WaLink, btnPrimary } from './ui.jsx'

export default function Cta() {
  return (
    <section id="kontak" className="overflow-hidden bg-dune pb-10 pt-12 sm:pb-16 sm:pt-[72px]">
      <div className="mx-auto flex w-full max-w-[1000px] flex-col items-center justify-center gap-6 px-5 sm:px-8 md:flex-row md:gap-14">
        <div className="min-w-0 flex-1">
          <h2 className="mb-7 font-serif text-[clamp(2.5rem,10vw,3.875rem)] leading-[1.06] tracking-[-0.02em]">
            Ada ide di kepala? Ceritain aja.
          </h2>
          <WaLink className={btnPrimary}>Chat via WhatsApp</WaLink>
        </div>
        <div className="flex w-full max-w-[210px] flex-none justify-center">
          <img src={mascot} alt="" className="block w-full -scale-x-100 rotate-[-4deg]" />
        </div>
      </div>
    </section>
  )
}
