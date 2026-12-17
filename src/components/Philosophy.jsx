import { philosophy } from '../content.js'
import { containerClass, h2Class } from './ui.jsx'

export default function Philosophy() {
  return (
    <section className="bg-cream py-14 sm:py-20 lg:pb-24">
      <div className={`${containerClass} flex flex-col gap-9 lg:flex-row lg:items-center lg:gap-16`}>
        <h2 className={`${h2Class} min-w-0 flex-1 text-[clamp(2rem,7vw,2.875rem)]`}>
          Pasir bisa dibentuk jadi apa saja. Begitu pula bisnis kecil.
        </h2>
        <div className="min-w-0 flex-1">
          {philosophy.map((p, i) => (
            <div
              key={p.no}
              className={`flex flex-wrap items-baseline gap-x-5 gap-y-0.5 py-[22px] ${
                i === 0 ? 'pt-0' : ''
              } ${i === philosophy.length - 1 ? 'pb-0' : 'border-b border-line'}`}
            >
              <div className="w-10 font-serif text-[28px] leading-none text-clay">{p.no}</div>
              <div className="basis-[130px] font-serif text-[26px] font-semibold">{p.title}</div>
              <div className="min-w-[200px] flex-1 text-[17px] text-ink">{p.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
