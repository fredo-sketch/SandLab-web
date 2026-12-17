import { pricing } from '../content.js'
import { WaLink, btnAccent, containerClass } from './ui.jsx'

export default function Pricing() {
  return (
    <section className="bg-cream pb-14 sm:pb-20 lg:pb-24">
      <div className={containerClass}>
        <div className="flex flex-col gap-9 rounded-[clamp(24px,4vw,32px)] bg-navy p-[clamp(28px,6vw,56px)] text-white lg:flex-row lg:items-center lg:gap-16">
          <div className="min-w-0 flex-1">
            <div className="text-lg text-[#D8E0EE]">{pricing.from}</div>
            <div className="mb-3 font-serif text-[clamp(3.25rem,13vw,5.25rem)] leading-[1.02] tracking-[-0.02em] text-gold">
              {pricing.price}
            </div>
            <p className="mb-6 text-lg text-[#D8E0EE]">{pricing.note}</p>
            <WaLink className={btnAccent}>Tanya penawaran</WaLink>
          </div>
          <div className="min-w-0 flex-1">
            <div className="mb-3 font-serif text-[22px] text-gold">{pricing.includesTitle}</div>
            <ul className="border-t border-white/20 text-[17px]">
              {pricing.includes.map((item) => (
                <li key={item} className="border-b border-white/20 py-[15px]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
