export default function Titulo({ children, sub, className = '' }) {
  return (
    <div data-aos="fade-up" className={className}>
      <h2 className="text-[clamp(1.5rem,4vw,2.75rem)]">{children}</h2>
      {sub && <p className="mt-3 max-w-[55ch] text-lg text-niebla">{sub}</p>}
    </div>
  )
}
