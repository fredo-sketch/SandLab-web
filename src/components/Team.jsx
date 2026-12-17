import { team } from '../content.js'
import { containerClass, h2Class } from './ui.jsx'

// Tiga kotak dibuat berundak supaya tidak terasa seperti kartu seragam.
const offsets = ['', 'sm:mt-14 mt-3', 'sm:mt-5 mt-1']
const tints = ['bg-dune', 'bg-sand', 'bg-dune']

export default function Team() {
  return (
    <section id="tim" className="bg-paper py-14 sm:py-20 lg:py-24">
      <div className={containerClass}>
        <h2 className={`${h2Class} mb-3`}>Kami bertiga.</h2>
        <p className="text-lg text-ink">Yang membalas chat-mu adalah yang mengerjakan websitenya.</p>
        <div className="mt-8 grid grid-cols-3 items-start gap-3 sm:mt-12 sm:gap-8">
          {team.map((m, i) => (
            <div key={m.name} className={`min-w-0 ${offsets[i % offsets.length]}`}>
              {m.photo ? (
                <img
                  src={m.photo}
                  alt={m.name}
                  className="aspect-[4/5] w-full rounded-[14px] object-cover sm:rounded-[20px]"
                />
              ) : (
                <div
                  className={`flex aspect-[4/5] w-full items-center justify-center rounded-[14px] text-[13px] font-semibold text-[#5A4A25] sm:rounded-[20px] ${tints[i % tints.length]}`}
                >
                  Foto {m.name}
                </div>
              )}
              <div className="mt-3.5 font-serif text-[clamp(1.25rem,4.6vw,1.875rem)] font-semibold">
                {m.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
