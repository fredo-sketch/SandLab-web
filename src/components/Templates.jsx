import { useState } from 'react'
import { templateFilters, templates } from '../content.js'
import { WaLink, containerClass, h2Class } from './ui.jsx'

function Peg() {
  return (
    <svg
      width="26"
      height="58"
      viewBox="0 0 26 58"
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-[-22px] z-[2] -ml-[13px] block"
    >
      <rect x="2" y="1" width="22" height="56" rx="7" fill="#DDB574" stroke="#8A6A33" strokeWidth="1.5" />
      <path d="M13 26V56" stroke="#8A6A33" strokeWidth="2" strokeLinecap="round" />
      <path d="M7 8h12" stroke="#F3DDAE" strokeWidth="2" strokeLinecap="round" />
      <circle cx="13" cy="23" r="4.5" fill="#B8BCC6" stroke="#5B6070" strokeWidth="1.5" />
    </svg>
  )
}

function TemplateCard({ t, flipped, onFlip }) {
  const shadow = 'shadow-[0_12px_26px_rgba(15,45,87,.2)]'
  return (
    <div className="sway relative w-[150px] shrink-0 lg:w-[164px]">
      <button
        type="button"
        onClick={onFlip}
        aria-label={`Balik kartu contoh desain ${t.name}`}
        aria-pressed={flipped}
        className="flip-scene relative block aspect-[164/212] w-full cursor-pointer"
      >
        <div className="flip-inner absolute inset-0" data-flipped={flipped}>
          {/* Depan: tampilan laptop */}
          <div className={`flip-face absolute inset-0 flex flex-col overflow-hidden rounded-t-md rounded-b-[14px] bg-white ${shadow}`}>
            <div className="flex h-[22px] flex-none items-center gap-1 bg-white px-[9px]">
              <span className="size-1.5 rounded-full bg-[#F2B6A0]" />
              <span className="size-1.5 rounded-full bg-[#F4D58D]" />
              <span className="size-1.5 rounded-full bg-[#B9D8B0]" />
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-2 p-2.5" style={{ background: t.tint }}>
              <div className="h-[9px] w-1/2 flex-none rounded-[3px]" style={{ background: t.accent }} />
              <div
                className="flex min-h-0 flex-1 flex-col items-start justify-end gap-[5px] rounded-lg p-2.5"
                style={{ background: t.accent }}
              >
                <div className="h-[7px] w-[78%] rounded-[3px] bg-white/90" />
                <div className="h-[7px] w-1/2 rounded-[3px] bg-white/60" />
                <div className="mt-[3px] h-4 w-[46px] rounded-lg bg-white" />
              </div>
              <div className="flex flex-none gap-1.5">
                <div className="h-[30px] flex-1 rounded-md bg-white/75" />
                <div className="h-[30px] flex-1 rounded-md bg-white/75" />
              </div>
            </div>
          </div>

          {/* Belakang: tampilan HP */}
          <div
            className={`flip-face flip-back absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden rounded-t-md rounded-b-[14px] bg-white pt-3 ${shadow}`}
          >
            <div
              className="flex h-[122px] w-[74px] flex-col gap-[5px] overflow-hidden rounded-[15px] border-[3px] border-navy p-[7px]"
              style={{ background: t.tint }}
            >
              <div className="h-1.5 w-[45%] rounded-[3px]" style={{ background: t.accent }} />
              <div className="h-[38px] rounded-md" style={{ background: t.accent }} />
              <div className="h-[5px] w-4/5 rounded-[3px] bg-navy/35" />
              <div className="h-[5px] w-[55%] rounded-[3px] bg-navy/20" />
              <div className="mt-auto h-[13px] rounded-[7px] bg-navy" />
            </div>
            <div className="text-xs font-bold">Tampilan di HP</div>
          </div>
        </div>
      </button>
      <Peg />
      <div className="mt-3 text-center font-serif text-[17px] font-semibold leading-snug">{t.name}</div>
    </div>
  )
}

export default function Templates() {
  const [filter, setFilter] = useState('semua')
  const [flipped, setFlipped] = useState({})
  const [selectedId, setSelectedId] = useState(templates[0].id)

  const visible = templates.filter((t) => filter === 'semua' || t.cat === filter)
  const selected = templates.find((t) => t.id === selectedId) ?? templates[0]

  const flip = (id) => {
    setFlipped((f) => ({ ...f, [id]: !f[id] }))
    setSelectedId(id)
  }

  return (
    <section id="contoh" className="bg-sand pb-12 pt-14 sm:pb-[88px] sm:pt-20 lg:pt-24">
      <div className={containerClass}>
        <h2 className={`${h2Class} mb-3.5`}>Intip dulu bentuknya.</h2>
        <p className="mb-7 max-w-[560px] text-lg text-ink">
          Ini contoh buatan kami, bukan karya klien. Ketuk kartu untuk melihat versi HP.
        </p>

        <div className="mb-5 flex flex-wrap gap-x-6 border-b border-[#D2BD8C]" role="group" aria-label="Filter contoh desain">
          {templateFilters.map((f) => {
            const active = filter === f.id
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className={`-mb-px min-h-12 border-b-[3px] px-0.5 text-base ${
                  active ? 'border-navy font-bold text-navy' : 'border-transparent font-medium text-ink'
                }`}
              >
                {f.label}
              </button>
            )
          })}
        </div>
        <p className="mb-1.5 text-sm font-bold text-clay lg:hidden">Geser ke samping untuk melihat lainnya →</p>

        <div className="-mx-5 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:px-8 lg:-mx-2.5 lg:px-2.5">
          <div className="relative w-max min-w-full pt-[30px] lg:w-auto">
            {/* Tali jemuran */}
            <div
              className="absolute inset-x-0 top-[27px] h-[5px] rounded-[3px] shadow-[0_3px_6px_rgba(15,45,87,.18)]"
              style={{ background: 'repeating-linear-gradient(135deg,#9C7B45 0 3px,#BE9C60 3px 6px)' }}
            />
            <span className="absolute -left-[7px] top-[22px] size-4 rounded-full bg-[#7A5C2E]" />
            <span className="absolute -right-[7px] top-[22px] size-4 rounded-full bg-[#7A5C2E]" />
            <div className="relative flex flex-nowrap gap-x-4 px-1.5 lg:flex-wrap lg:gap-x-6">
              {visible.map((t) => (
                <TemplateCard key={t.id} t={t} flipped={!!flipped[t.id]} onFlip={() => flip(t.id)} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-[18px] rounded-[20px] bg-paper px-5 py-[22px] sm:px-[30px]">
          <div className="min-w-[260px] flex-1">
            <div className="mb-0.5 font-serif text-[22px] font-semibold">Contoh: {selected.name}</div>
            <p className="text-base text-ink">{selected.text}</p>
          </div>
          <WaLink className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-orange px-[26px] font-bold text-navy transition hover:bg-[#ffa63d]">
            Mau yang seperti ini?
          </WaLink>
        </div>
      </div>
    </section>
  )
}
