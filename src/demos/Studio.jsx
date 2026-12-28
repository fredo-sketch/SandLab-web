import { useEffect, useId, useRef, useState } from 'react'
import { Garment } from './garments.jsx'

// Bingkai tiap potong pada bidang 200 x 345, dan urutan lapisannya.
const box = {
  kemeja: [14, 18, 172, 162], blus: [12, 20, 176, 166], rok: [32, 154, 136, 178],
  kulot: [32, 154, 136, 178], outer: [10, 16, 180, 224],
}
const layer = { bawahan: 0, atasan: 1, outer: 2 }
const display = { fontFamily: '"Bodoni Moda", Georgia, serif', fontWeight: 500 }
const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')

function Piece({ id, color, layered }) {
  const clip = useId()
  return (
    <>
      <clipPath id={clip}><rect x="58" y="0" width="84" height="345" /></clipPath>
      <g clipPath={layered ? `url(#${clip})` : undefined}><Garment type={id} color={color} /></g>
    </>
  )
}

export default function Studio({ products, colors, color, setColor, onAdd, Swatches }) {
  const byId = Object.fromEntries(products.map((p) => [p.id, p]))
  const [photo, setPhoto] = useState(null) // { url, ratio }
  const [pieces, setPieces] = useState([])
  const [active, setActive] = useState('')
  const [ghost, setGhost] = useState(null)
  const stage = useRef(null)
  const drag = useRef(null)

  useEffect(() => () => photo && URL.revokeObjectURL(photo.url), [photo])

  // Lebar 1 satuan gambar dalam persen lebar panggung.
  const unit = photo ? 0.35 : 0.5
  const place = (id, x, y) => {
    const [bx, by, w, h] = box[id]
    const piece = { id, size: w * unit, wide: 100, x: x ?? (bx + w / 2) / 2, y: y ?? ((by + h / 2) / 345) * 100 }
    setPieces((list) =>
      [...list.filter((p) => byId[p.id].slot !== byId[id].slot), piece].sort((a, b) => layer[byId[a.id].slot] - layer[byId[b.id].slot]))
    setActive(id)
  }
  const update = (id, patch) => setPieces((l) => l.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  const remove = (id) => { setPieces((l) => l.filter((p) => p.id !== id)); setActive('') }
  const toPercent = (e) => {
    const r = stage.current.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }
  }

  // Tarik dari rak (jari atau mouse). Ketukan tanpa geser langsung memasang di posisi bawaan.
  const rackDown = (id) => (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { id, px: e.clientX, py: e.clientY, moved: false }
  }
  const rackMove = (e) => {
    const d = drag.current
    if (!d) return
    if (Math.hypot(e.clientX - d.px, e.clientY - d.py) > 8) d.moved = true
    if (d.moved) setGhost({ id: d.id, x: e.clientX, y: e.clientY })
  }
  const rackUp = (e) => {
    const d = drag.current
    drag.current = null
    setGhost(null)
    if (!d?.moved) return
    const { x, y } = toPercent(e)
    if (x >= 0 && x <= 100 && y >= 0 && y <= 100) place(d.id, x, y)
  }
  const rackCancel = () => { drag.current = null; setGhost(null) }

  const pieceDown = (p) => (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    const at = toPercent(e)
    drag.current = { id: p.id, dx: p.x - at.x, dy: p.y - at.y }
    setActive(p.id)
  }
  const pieceMove = (e) => {
    const d = drag.current
    if (!d) return
    const at = toPercent(e)
    update(d.id, { x: Math.min(100, Math.max(0, at.x + d.dx)), y: Math.min(100, Math.max(0, at.y + d.dy)) })
  }
  const pieceUp = () => { drag.current = null }

  const pick = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      setPhoto({ url, ratio: img.naturalWidth / img.naturalHeight })
      setPieces([])
      setActive('')
    }
    img.src = url
  }

  const current = pieces.find((p) => p.id === active)
  const layered = pieces.some((p) => p.id === 'outer')
  const total = pieces.reduce((s, p) => s + byId[p.id].price, 0)
  const slider = (label, key, min, max) => (
    <label className="mt-1 block text-sm font-bold">
      {label}
      <input type="range" min={min} max={max} value={current[key]} onChange={(e) => update(current.id, { [key]: Number(e.target.value) })}
        className="h-11 w-full accent-[#7A2F35]" />
    </label>
  )

  return (
    <section id="padu" className="scroll-mt-12 border-y border-[#2B1D1A] bg-[#E9DFCF]">
      <div className="mx-auto max-w-[960px] px-5 py-10">
        <h2 className="text-4xl" style={display}>Padu padan</h2>
        <p className="mt-1">Tarik baju dari rak ke badan, atau cukup ketuk.</p>

        <h3 className="mb-2 mt-4 text-xs font-bold uppercase tracking-[0.18em]">Rak</h3>
        <div className="grid grid-cols-5 gap-1.5">
          {products.map((p) => (
            <button key={p.id} aria-label={`Pasang ${p.name}`} onPointerDown={rackDown(p.id)} onPointerMove={rackMove} onPointerUp={rackUp} onPointerCancel={rackCancel}
              onClick={(e) => { if (e.detail === 0 || !ghost) { if (!pieces.some((x) => x.id === p.id)) place(p.id); else setActive(p.id) } }}
              className="cursor-grab touch-none select-none border border-[#2B1D1A] bg-[#FBF7EF] p-1">
              <svg viewBox={box[p.id].join(' ')} className="aspect-square w-full"><Garment type={p.id} color={colors[color[p.id]]} /></svg>
              <span className="block text-[10px] font-bold leading-tight">{p.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 md:grid md:grid-cols-2 md:gap-6">
          <div>
            <div ref={stage} className="relative mx-auto w-full max-w-[420px] overflow-hidden bg-[#FBF7EF]" style={{ aspectRatio: photo ? photo.ratio : '200 / 345' }}>
              {photo ? (
                <img src={photo.url} alt="Fotomu" draggable="false" className="absolute inset-0 size-full select-none" />
              ) : (
                <svg viewBox="0 0 200 345" aria-hidden="true" className="absolute inset-0 size-full" fill="#E4D8C3">
                  <circle cx="100" cy="14" r="12" />
                  <path d="M76 30 H124 L140 110 L126 112 L122 80 L120 160 L128 335 H108 L100 200 L92 335 H72 L80 160 L78 80 L74 112 L60 110Z" />
                </svg>
              )}
              {pieces.length === 0 && <p className="absolute inset-x-4 top-1/2 text-center text-sm font-bold">Jatuhkan baju di sini</p>}
              {pieces.map((p) => (
                <svg key={p.id} viewBox={box[p.id].join(' ')} role="img" aria-label={`${byId[p.id].name}, geser untuk memindahkan`}
                  className="pointer-events-none absolute overflow-visible"
                  style={{ width: `${p.size}%`, left: `${p.x}%`, top: `${p.y}%`, transform: `translate(-50%, -50%) scaleX(${p.wide / 100})` }}>
                  <g onPointerDown={pieceDown(p)} onPointerMove={pieceMove} onPointerUp={pieceUp} onPointerCancel={pieceUp}
                    className="pointer-events-auto cursor-move touch-none">
                    <Piece id={p.id} color={colors[color[p.id]]} layered={layered && byId[p.id].slot === 'atasan'} />
                  </g>
                </svg>
              ))}
            </div>
            <label className="mx-auto mt-3 flex min-h-12 max-w-[420px] cursor-pointer items-center justify-center border border-[#2B1D1A] font-bold focus-within:outline-2">
              {photo ? 'Ganti foto' : 'Coba pakai fotoku'}
              <input type="file" accept="image/*" onChange={pick} className="sr-only" />
            </label>
            <p className="mt-1 text-center text-xs">Foto badan tegak dari depan. Tidak dikirim ke mana pun, dan bukan penentu ukuran.</p>
          </div>

          <div className="mt-4 md:mt-0">
            {current ? (
              <div className="border border-[#2B1D1A] p-3">
                <div className="flex items-center justify-between gap-2">
                  <b>{byId[current.id].name}</b>
                  <button onClick={() => remove(current.id)} className="min-h-11 text-sm underline">Lepas</button>
                </div>
                <Swatches product={byId[current.id]} value={color[current.id]} onChange={(c) => setColor(current.id, c)} />
                {slider('Besar kecil', 'size', 20, 140)}
                {slider('Lebar', 'wide', 60, 150)}
              </div>
            ) : (
              <p className="text-sm">Ketuk baju yang sudah dipasang untuk ganti warna dan ukurannya.</p>
            )}
            {pieces.length > 0 && (
              <>
                <div className="mt-3 flex flex-wrap gap-2">
                  {pieces.map((p) => (
                    <button key={p.id} aria-pressed={active === p.id} onClick={() => setActive(p.id)}
                      className={`min-h-11 border border-[#2B1D1A] px-3 text-sm ${active === p.id ? 'bg-[#2B1D1A] text-white' : ''}`}>{byId[p.id].name}</button>
                  ))}
                </div>
                <button onClick={() => onAdd(pieces.map((p) => p.id))} className="mt-3 flex min-h-14 w-full items-center justify-between bg-[#7A2F35] px-5 font-bold text-white">
                  <span>Masukkan ke tas</span><span>{rupiah(total)}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {ghost && (
        <svg viewBox={box[ghost.id].join(' ')} aria-hidden="true" className="pointer-events-none fixed z-[70] w-24 -translate-x-1/2 -translate-y-1/2 opacity-80"
          style={{ left: ghost.x, top: ghost.y }}>
          <Garment type={ghost.id} color={colors[color[ghost.id]]} />
        </svg>
      )}
    </section>
  )
}
