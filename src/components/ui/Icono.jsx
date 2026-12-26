// Una sola familia de iconos: trazo de 1.75, extremos redondeados, 24×24.
const trazos = {
  lupa: (
    <g className="ico-lupa">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </g>
  ),
  bolsa: (
    <g className="ico-bolsa">
      <path d="M5 8h14l-1 12H6z" />
      <path className="ico-asa" d="M9 10V6.5a3 3 0 0 1 6 0V10" />
    </g>
  ),
  persona: (
    <>
      <circle className="ico-cabeza" cx="12" cy="8" r="4" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path className="ico-der" d="M4 12h11" />
      <path d="M4 17h16" />
    </>
  ),
  cerrar: <path className="ico-gira" d="m6 6 12 12M18 6 6 18" />,
  volver: <path className="ico-izq" d="M19 12H5m6-6-6 6 6 6" />,
  izquierda: <path className="ico-izq" d="m14.5 5.5-6.5 6.5 6.5 6.5" />,
  derecha: <path className="ico-der" d="m9.5 5.5 6.5 6.5-6.5 6.5" />,
  flecha: <path className="ico-der" d="M5 12h14m-6-6 6 6-6 6" />,
  pausa: <path className="ico-late" d="M9 6v12M15 6v12" />,
  play: <path className="ico-late" d="M8 5.5v13l11-6.5z" />,
  mas: <path className="ico-gira" d="M12 5v14M5 12h14" />,
  check: <path className="ico-late" d="m4.5 12.5 5 5 10-11" />,
  basura: <path className="ico-late" d="M5 7h14M9.5 7V4.5h5V7M7 7l1 13h8l1-13" />,
  arriba: <path d="M12 19V5m-6 6 6-6 6 6" />,
  corazon: <path className="ico-late" d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z" />,
  correo: (
    <>
      <path d="M3.5 6.5h17v11h-17z" />
      <path className="ico-asa" d="m3.5 7 8.5 6.5L20.5 7" />
    </>
  ),
  espada: <path className="ico-tajo" d="M19.5 4.5 9 15m10.5-10.5h-4m4 0v4M6 12.5l5.5 5.5M7.5 16.5l-3 3" />,
  brujula: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path className="ico-aguja" d="m15.5 8.5-2 5-5 2 2-5z" />
    </>
  ),
  velocimetro: (
    <>
      <path d="M4 17a8.5 8.5 0 1 1 16 0" />
      <path className="ico-acelera" d="m12 14 4-4" />
    </>
  ),
  bandera: (
    <>
      <path d="M6 21V4" />
      <path className="ico-ondea" d="M6 4.5h12l-3 4 3 4H6" />
    </>
  ),
  brote: (
    <>
      <path d="M12 21v-9" />
      <path className="ico-crece" d="M12 12c0-4 3-6.5 7-6.5 0 4-3 6.5-7 6.5Zm0 2c0-3-2.5-5-6-5 0 3 2.5 5 6 5Z" />
    </>
  ),
  llave: (
    <g className="ico-llave">
      <circle cx="8" cy="12" r="4" />
      <path d="M12 12h9m-3 0v4m-3-4v3" />
    </g>
  ),
  mando: (
    <g className="ico-vibra">
      <path d="M7 7h10a5 5 0 0 1 4.8 6.3l-.8 3a2.4 2.4 0 0 1-4.3.7L15 15H9l-1.700 2a2.400 2.400 0 0 1-4.300-.7l-.8-3A5 5 0 0 1 7 7Z" />
      <path d="M8 9.5v3M6.5 11h3M15.5 10h.01M17.5 12h.01" />
    </g>
  ),
  pc: (
    <>
      <path d="M3.5 4.5h17v11h-17z" />
      <path className="ico-asa" d="M9 20h6m-3-4.5V20" />
    </>
  ),
  consola: (
    <>
      <path d="M3.5 13.5h17v6h-17z" />
      <path className="ico-asa" d="M6 16.5h6m5 0h.01M6 10.500h12" />
    </>
  ),
  portatil: (
    <g className="ico-bolsa">
      <path d="M2.5 7h19v10h-19zM7 7v10M17 7v10" />
      <path d="M4.700 10.500h.01M19.300 13.500h.01" />
    </g>
  ),
  nube: <path className="ico-crece" d="M7 18.500a4.500 4.500 0 0 1-.6-8.960 5.750 5.750 0 0 1 11.100 1.200A3.900 3.900 0 0 1 17 18.500z" />,
  biblioteca: (
    <>
      <path d="M5 4.5v15M9.5 4.5v15" />
      <path className="ico-abre" d="m13.5 5.500 5 14" />
    </>
  ),
  descarga: (
    <>
      <path className="ico-baja" d="M12 4v10m-4.500-4 4.500 4.500L16.500 10" />
      <path d="M5 19.500h14" />
    </>
  ),
  calendario: (
    <>
      <path d="M4 6h16v14H4zM4 10.500h16" />
      <path className="ico-asa" d="M8.500 3.500V7m7-3.500V7" />
    </>
  ),
  regalo: (
    <>
      <path d="M4.500 11h15v9h-15zM12 11v9" />
      <path className="ico-asa" d="M3.500 7.500h17V11h-17zM12 7.500c-2-5-7-2.500-3.500 0m3.500 0c2-5 7-2.500 3.500 0" />
    </>
  ),
}

export default function Icono({ nombre, className = 'size-6' }) {
  return (
    <svg
      className={`ico shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {trazos[nombre]}
    </svg>
  )
}
