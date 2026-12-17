import { useState } from 'react'
import { faqs } from '../content.js'
import { h2Class } from './ui.jsx'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="bg-cream py-14 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[860px] px-5 sm:px-8">
        <h2 className={`${h2Class} mb-7`}>Sering ditanyakan</h2>
        <div className="border-t border-navy">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 px-0.5 py-3.5 text-left text-[clamp(1.0625rem,4.6vw,1.1875rem)] font-bold"
                  >
                    <span>{f.q}</span>
                    <span aria-hidden="true" className="flex-none text-[28px] leading-none text-clay">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <p id={`faq-${i}`} className="max-w-[600px] px-0.5 pb-[22px] text-[17px] text-ink">
                    {f.a}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
