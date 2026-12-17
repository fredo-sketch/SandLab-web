import { steps } from '../content.js'
import { containerClass, h2Class } from './ui.jsx'

export default function Process() {
  return (
    <section id="cara" className="bg-cream py-14 sm:py-20 lg:py-24">
      <div className={containerClass}>
        <h2 className={`${h2Class} mb-11`}>Empat langkah</h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.no} className="min-w-0 border-t-2 border-navy pt-5">
              <div className="font-serif text-xl text-clay">{s.no}</div>
              <h3 className="mb-2 mt-1 font-serif text-[clamp(1.375rem,5.6vw,1.75rem)] font-semibold">
                {s.title}
              </h3>
              <p className="text-[17px] text-ink">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
