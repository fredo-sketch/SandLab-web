// Sketsa busana buatan sendiri. Semua memakai satu bidang gambar 200 x 340 supaya bisa ditumpuk.
const INK = '#2B1D1A'

const shapes = {
  kemeja: {
    body: 'M72 22 L44 34 L18 112 L40 121 L56 82 L52 168 Q100 178 148 168 L144 82 L160 121 L182 112 L156 34 L128 22 Q100 40 72 22Z',
    lines: ['M72 22 L90 54 L100 36 L110 54 L128 22', 'M100 40 V172', 'M62 92 H86 V112 H62Z'],
    dots: [[105, 66], [105, 90], [105, 114], [105, 138]],
  },
  blus: {
    body: 'M74 24 Q56 26 44 40 C22 62 16 96 30 112 L50 106 L60 84 C58 120 50 142 46 162 Q100 184 154 162 C150 142 142 120 140 84 L150 106 L170 112 C184 96 178 62 156 40 Q144 26 126 24 Q100 52 74 24Z',
    lines: ['M58 132 Q100 144 142 132', 'M100 138 Q88 158 92 176', 'M100 138 Q112 158 108 172'],
  },
  rok: {
    body: 'M70 158 H130 L164 318 Q100 336 36 318Z',
    lines: ['M70 170 H130', 'M86 170 L68 322', 'M100 170 V327', 'M114 170 L132 322'],
  },
  kulot: {
    body: 'M68 158 H132 L164 322 L112 328 L100 214 L88 328 L36 322Z',
    lines: ['M68 171 H132', 'M100 171 V214', 'M80 180 L66 322', 'M120 180 L134 322'],
  },
  dress: {
    body: 'M76 22 L52 34 L34 92 L56 100 L68 74 L76 140 L34 312 Q100 334 166 312 L124 140 L132 74 L144 100 L166 92 L148 34 L124 22 Q100 48 76 22Z',
    lines: ['M76 140 Q100 148 124 140', 'M90 146 L72 318', 'M110 146 L128 318'],
  },
  outer: {
    body: 'M74 20 L42 32 L14 150 L38 156 L56 92 L46 232 L88 236 L86 74 L100 58 L114 74 L112 236 L154 232 L144 92 L162 156 L186 150 L158 32 L126 20 Q100 34 74 20Z',
    lines: ['M74 20 L86 74', 'M126 20 L114 74', 'M54 182 H80', 'M120 182 H146'],
  },
}

export function Garment({ type, color }) {
  const g = shapes[type]
  return (
    <g stroke={INK} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <path d={g.body} fill={color} style={{ transition: 'fill .35s' }} />
      <g fill="none" opacity=".55">
        {g.lines.map((d) => <path key={d} d={d} />)}
      </g>
      {g.dots?.map(([x, y]) => <circle key={y} cx={x} cy={y} r="2.4" fill="#FFF" />)}
    </g>
  )
}
