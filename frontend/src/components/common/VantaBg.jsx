import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import NET from 'vanta/dist/vanta.net.min'

const patchedThree = {
  ...THREE,
  VertexColors: true,
}

const defaultVantaOptions = {
  color: 0x818cf8,
  backgroundColor: 0x020617,
  points: 13,
  maxDistance: 24,
  spacing: 16,
  showDots: true,
  mouseControls: true,
  touchControls: true,
  gyroControls: false,
  minHeight: 200,
  minWidth: 200,
  scale: 1,
  scaleMobile: 1,
}

function VantaBg({
  children,
  className = '',
  showBottomFade = true,
  options = {},
}) {
  const containerRef = useRef(null)
  const optionsKey = JSON.stringify(options)

  useEffect(() => {
    const element = containerRef.current

    if (!element) {
      return undefined
    }

    let effect = null
    const parsedOptions = JSON.parse(optionsKey)

    try {
      effect = NET({
        el: element,
        THREE: patchedThree,
        ...defaultVantaOptions,
        ...parsedOptions,
      })
    } catch {
      effect = null
    }

    const resizeObserver = new ResizeObserver(() => {
      effect?.resize?.()
    })
    resizeObserver.observe(element)

    return () => {
      resizeObserver.disconnect()
      effect?.destroy?.()
    }
  }, [optionsKey])

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-slate-950 ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.3),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.14),transparent_40%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_20%_65%,rgba(139,92,246,0.16),transparent_45%)]" />
      {showBottomFade && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-52 bg-gradient-to-t from-slate-950 via-slate-950/85 to-transparent" />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export default VantaBg
