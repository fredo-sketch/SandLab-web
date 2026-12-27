import { useEffect, useId, useRef, useState } from 'react'
import { Garment } from './garments.jsx'

// Susunan baju. Saat pakai outer, atasan dipotong selebar badan supaya lengannya tidak menyembul.
export function Outfit({ worn, color }) {
  const clip = useId()
  const layered = worn.some((w) => w === 'outer')
  return (
    <>
      <clipPath id={clip}><rect x="58" y="0" width="84" height="345" /></clipPath>
      {worn.map((id) => (
        <g key={id} clipPath={layered && (id === 'blus' || id === 'kemeja') ? `url(#${clip})` : undefined}>
          <Garment type={id} color={color[id]} />
        </g>
      ))}
    </>
  )
}

const start = { x: 0, y: 0, size: 70, wide: 100 }

// Foto hanya dibaca di perangkat pengunjung (object URL), tidak diunggah ke mana pun.
export function TryOn({ worn, color }) {
  const [photo, setPhoto] = useState('')
  const [fit, setFit] = useState(start)
  const drag = useRef(null)

  useEffect(() => () => photo && URL.revokeObjectURL(photo), [photo])

  const pick = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setPhoto(URL.createObjectURL(file))
    setFit(start)
  }
  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { px: e.clientX, py: e.clientY, x: fit.x, y: fit.y, box: e.currentTarget.parentElement.getBoundingClientRect() }
  }
  const move = (e) => {
    const d = drag.current
    if (!d) return
    setFit((f) => ({ ...f, x: d.x + ((e.clientX - d.px) / d.box.width) * 100, y: d.y + ((e.clientY - d.py) / d.box.height) * 100 }))
  }
  const up = () => { drag.current = null }
  const slider = (label, key, min, max) => (
    <label className="mt-2 block text-sm font-bold">
      {label}
      <input type="range" min={min} max={max} value={fit[key]} onChange={(e) => setFit((f) => ({ ...f, [key]: Number(e.target.value) }))}
        className="h-11 w-full accent-[#7A2F35]" />
    </label>
  )

  return (
    <div className="mt-4 border-t border-[#2B1D1A]/25 pt-4">
      <h3 className="text-2xl" style={{ fontFamily: '"Bodoni Moda", Georgia, serif' }}>Coba di fotomu</h3>
      <p className="text-sm">Pakai foto seluruh badan, berdiri tegak menghadap depan. Fotonya tetap di HP-mu, tidak dikirim ke mana pun.</p>
      <label className="mt-3 flex min-h-12 cursor-pointer items-center justify-center border border-[#2B1D1A] font-bold focus-within:outline-2">
        {photo ? 'Ganti foto' : 'Pilih atau ambil foto'}
        <input type="file" accept="image/*" onChange={pick} className="sr-only" />
      </label>

      {photo && (
        <>
          <div className="relative mt-3 overflow-hidden bg-black/5">
            <img src={photo} alt="Fotomu" className="block w-full select-none" draggable="false" />
            <svg viewBox="0 0 200 345" role="img" aria-label="Baju di atas fotomu. Geser untuk memindahkan."
              onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
              className="absolute cursor-move touch-none overflow-visible"
              style={{ width: `${fit.size}%`, left: `${50 - fit.size / 2 + fit.x}%`, top: `${12 + fit.y}%`, transform: `scaleX(${fit.wide / 100})`, opacity: 0.93 }}>
              <Outfit worn={worn} color={color} />
            </svg>
          </div>
          <p className="mt-2 text-sm">Geser bajunya dengan jari, lalu atur ukurannya.</p>
          {slider('Besar kecil', 'size', 25, 140)}
          {slider('Lebar', 'wide', 60, 150)}
          <p className="text-xs">Ini gambaran warna dan model saja, bukan penentu ukuran.</p>
        </>
      )}
    </div>
  )
}
