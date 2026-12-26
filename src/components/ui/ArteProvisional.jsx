// Ilustración que ocupa el sitio de una imagen mientras no exista el archivo.
import { useId } from 'react'

const lienzos = {
  hero: { ancho: 1600, alto: 900, arco: 0.72 },
  vertical: { ancho: 800, alto: 1000, arco: 0.5 },
  cuadrado: { ancho: 1000, alto: 1000, arco: 0.5 },
  paisaje: { ancho: 1600, alto: 1000, arco: 0.62 },
}

function azar(texto) {
  let estado = 2166136261
  for (const letra of texto) estado = Math.imul(estado ^ letra.charCodeAt(0), 16777619)
  return () => {
    estado = Math.imul(estado ^ (estado >>> 15), 2246822507)
    estado = Math.imul(estado ^ (estado >>> 13), 3266489909)
    return ((estado ^= estado >>> 16) >>> 0) / 4294967296
  }
}

function colina(r, ancho, alto, base, relieve) {
  let d = `M0 ${alto} L0 ${base}`
  for (let i = 1; i <= 8; i++) d += ` L${(ancho * i) / 8} ${base + (r() - 0.5) * relieve}`
  return `${d} L${ancho} ${alto} Z`
}

export default function ArteProvisional({ semilla, forma = 'vertical', className = '' }) {
  const id = useId()
  const r = azar(semilla)
  const { ancho, alto, arco } = lienzos[forma]
  const x = ancho * arco + (r() - 0.5) * ancho * 0.08
  const radio = Math.min(ancho, alto) * (0.24 + r() * 0.08)
  const cima = alto * (0.2 + r() * 0.12)
  const suelo = alto * 0.82
  const puerta = (m) => `M${x - m} ${suelo} V${cima + radio} A${m} ${m} 0 0 1 ${x + m} ${cima + radio} V${suelo}`
  const figura = Math.min(ancho, alto) * 0.16

  return (
    <svg
      className={className}
      viewBox={`0 0 ${ancho} ${alto}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14080d" />
          <stop offset="0.7" stopColor={r() > 0.5 ? '#4a1620' : '#3a1530'} />
          <stop offset="1" stopColor="#14080d" />
        </linearGradient>
        <radialGradient id={`${id}l`} cx="0.5" cy="0.75" r="0.75">
          <stop offset="0" stopColor="#ffb38a" />
          <stop offset="0.45" stopColor="#ff4d3d" />
          <stop offset="1" stopColor="#5c1422" />
        </radialGradient>
      </defs>
      <rect width={ancho} height={alto} fill={`url(#${id}c)`} />
      {Array.from({ length: 40 }, (_, i) => (
        <circle key={i} cx={r() * ancho} cy={r() * alto * 0.7} r={1 + r() * 3} fill="#ffb38a" opacity={0.2 + r() * 0.6} />
      ))}
      <path d={colina(r, ancho, alto, alto * 0.68, alto * 0.22)} fill="#35101c" />
      <path d={`${puerta(radio)} Z`} fill={`url(#${id}l)`} />
      <path d={puerta(radio * 1.16)} fill="none" stroke="#1d0a11" strokeWidth={radio * 0.3} />
      <path d={puerta(radio * 1.33)} fill="none" stroke="#8fe3f2" strokeWidth="3" opacity="0.55" />
      <path d={colina(r, ancho, alto, suelo + alto * 0.02, alto * 0.07)} fill="#14080d" />
      <g transform={`translate(${x} ${suelo - figura})`} fill="#14080d" stroke="#8fe3f2" strokeWidth="2">
        <circle cx="0" cy={figura * 0.1} r={figura * 0.11} />
        <path
          d={`M0 ${figura * 0.22} q${figura * 0.2} ${figura * 0.06} ${figura * 0.24} ${figura * 0.8} h${-figura * 0.5} q${figura * 0.06} ${-figura * 0.74} ${figura * 0.26} ${-figura * 0.8}z`}
        />
      </g>
    </svg>
  )
}
