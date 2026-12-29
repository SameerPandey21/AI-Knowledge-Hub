import { useRef } from 'react'

function SpotlightCard({ children, className = '', glowColor = 'rgba(99, 102, 241, 0.24)' }) {
  const cardRef = useRef(null)

  function handleMouseMove(event) {
    const element = cardRef.current

    if (!element) {
      return
    }

    const rect = element.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    element.style.setProperty('--spotlight-x', `${x}px`)
    element.style.setProperty('--spotlight-y', `${y}px`)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={{ '--spotlight-color': glowColor }}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/65 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-indigo-400/40 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), var(--spotlight-color), transparent 45%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          padding: '1px',
          background:
            'radial-gradient(280px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(129, 140, 248, 0.75), transparent 50%)',
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}

export default SpotlightCard
