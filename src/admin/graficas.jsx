// Gráficas en SVG. Colores comprobados sobre el fondo pizarra: actual = azul, anterior = ámbar.
import { useEffect, useRef, useState } from 'react'

export const colorActual = '#2f93ff'
export const colorAnterior = '#c98500'

function useAncho() {
  const ref = useRef(null)
  const [ancho, setAncho] = useState(600)
  useEffect(() => {
    const vigia = new ResizeObserver(([e]) => setAncho(Math.max(260, e.contentRect.width)))
    vigia.observe(ref.current)
    return () => vigia.disconnect()
  }, [])
  return [ref, ancho]
}

// Tope «redondo» del eje.
function tope(maximo) {
  if (maximo <= 0) return 1
  const paso = 10 ** Math.floor(Math.log10(maximo))
  return [1, 2, 4, 5, 10].map((n) => n * paso).find((n) => n >= maximo)
}

const corto = (n) => (n >= 1000 ? `${Math.round(n / 100) / 10} k` : String(Math.round(n * 100) / 100))

/** datos: [{ etiqueta, valores: [..] }] · series: [{ nombre, color }] */
export function Lineas({ datos, series, formato, titulo }) {
  const [ref, ancho] = useAncho()
  const [punto, setPunto] = useState(null)
  const alto = 240
  const m = { izq: 48, der: 12, arr: 10, aba: 26 }
  const maximo = tope(Math.max(...datos.flatMap((d) => d.valores)))
  const x = (i) => m.izq + (i * (ancho - m.izq - m.der)) / Math.max(1, datos.length - 1)
  const y = (v) => alto - m.aba - (v / maximo) * (alto - m.arr - m.aba)
  const cadaCuanto = Math.ceil(datos.length / Math.floor((ancho - m.izq) / 70))

  const mover = (e) => {
    const caja = e.currentTarget.getBoundingClientRect()
    const i = Math.round(((e.clientX - caja.left - m.izq) / (ancho - m.izq - m.der)) * (datos.length - 1))
    setPunto(Math.min(datos.length - 1, Math.max(0, i)))
  }

  return (
    <div ref={ref} className="relative">
      <ul className="mb-2 flex flex-wrap gap-4 text-sm text-niebla">
        {series.map((s) => (
          <li key={s.nombre} className="flex items-center gap-2">
            <span className="h-0.5 w-4" style={{ background: s.color }} />
            {s.nombre}
          </li>
        ))}
      </ul>
      <svg
        width={ancho}
        height={alto}
        role="img"
        aria-label={titulo}
        tabIndex={0}
        className="block max-w-full touch-pan-y"
        onPointerMove={mover}
        onPointerLeave={() => setPunto(null)}
        onBlur={() => setPunto(null)}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
          e.preventDefault()
          setPunto((p) => Math.min(datos.length - 1, Math.max(0, (p ?? datos.length - 1) + (e.key === 'ArrowRight' ? 1 : -1))))
        }}
      >
        {[0, 0.5, 1].map((f) => (
          <g key={f}>
            <line x1={m.izq} x2={ancho - m.der} y1={y(maximo * f)} y2={y(maximo * f)} stroke="#eef4fb" strokeOpacity={f ? 0.1 : 0.3} />
            <text x={m.izq - 8} y={y(maximo * f) + 4} textAnchor="end" fontSize="12" fill="#a0b2c9">
              {corto(maximo * f)}
            </text>
          </g>
        ))}
        {datos.map((d, i) =>
          (datos.length - 1 - i) % cadaCuanto === 0 ? (
            <text key={i} x={x(i)} y={alto - 8} textAnchor={i === datos.length - 1 ? 'end' : 'middle'} fontSize="12" fill="#a0b2c9">
              {d.etiqueta}
            </text>
          ) : null,
        )}
        {punto !== null && <line x1={x(punto)} x2={x(punto)} y1={m.arr} y2={alto - m.aba} stroke="#eef4fb" strokeOpacity="0.45" />}
        {series.map((s, n) => (
          <polyline
            key={s.nombre}
            points={datos.map((d, i) => `${x(i)},${y(d.valores[n])}`).join(' ')}
            fill="none"
            stroke={s.color}
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ))}
        {punto !== null &&
          series.map((s, n) => <circle key={s.nombre} cx={x(punto)} cy={y(datos[punto].valores[n])} r="4.5" fill={s.color} stroke="#131c2b" strokeWidth="2" />)}
      </svg>
      {punto !== null && (
        <div
          className="pointer-events-none absolute top-8 z-10 rounded-lg border border-nieve/20 bg-noche px-3 py-2 text-sm shadow-lg"
          style={x(punto) > ancho / 2 ? { right: ancho - x(punto) + 10 } : { left: x(punto) + 10 }}
        >
          <p className="text-niebla">{datos[punto].etiqueta}</p>
          {series.map((s, n) => (
            <p key={s.nombre} className="flex items-center gap-2 whitespace-nowrap">
              <span className="h-0.5 w-3" style={{ background: s.color }} />
              <strong>{formato(datos[punto].valores[n])}</strong>
              <span className="text-niebla">{s.nombre}</span>
            </p>
          ))}
        </div>
      )}
    </div>
  )
}

/** filas: [{ nombre, valor, detalle }] */
export function Barras({ filas, formato, vacio }) {
  const maximo = Math.max(1, ...filas.map((f) => f.valor))
  if (!filas.length) return <p className="py-6 text-center text-niebla">{vacio}</p>

  return (
    <ul className="flex flex-col gap-2">
      {filas.map((f) => (
        <li key={f.nombre} title={`${f.nombre}: ${f.detalle}`} className="group grid grid-cols-[minmax(6rem,11rem)_1fr_auto] items-center gap-3 text-sm">
          <span className="truncate">{f.nombre}</span>
          <span className="block h-4">
            <span className="block h-full rounded-r group-hover:brightness-125" style={{ width: `${(f.valor / maximo) * 100}%`, background: colorActual }} />
          </span>
          <span className="tabular-nums text-niebla">{formato(f.valor)}</span>
        </li>
      ))}
    </ul>
  )
}
