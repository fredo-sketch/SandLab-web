import { services } from '../content.js'
import { containerClass, h2Class } from './ui.jsx'

export default function Services() {
  return (
    <section id="layanan" className="bg-paper py-14 sm:py-20 lg:py-24">
      <div className={containerClass}>
        <h2 className={`${h2Class} mb-8`}>Yang kami buat</h2>
        <div className="border-t border-navy">
          {services.map((s) => (
            <div
              key={s.no}
              className="flex flex-wrap items-baseline gap-x-5 gap-y-1 border-b border-line py-[22px]"
            >
              <div className="w-9 font-serif text-xl text-clay">{s.no}</div>
              <h3 className="min-w-[200px] flex-1 font-serif text-[clamp(1.5rem,5.6vw,1.875rem)] font-semibold leading-tight">
                {s.title}
              </h3>
              <p className="min-w-[240px] flex-1 text-[17px] text-ink">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
