import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

function ParallaxOrbs() {
  const layerRef = useRef(null)

  useEffect(() => {
    const scope = layerRef.current

    if (!scope) {
      return undefined
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.parallax-orb-right',
        { y: -40, scale: 0.9, rotation: -12 },
        {
          y: 260,
          scale: 1.18,
          rotation: 38,
          ease: 'none',
          scrollTrigger: {
            trigger: scope,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        },
      )

      gsap.fromTo(
        '.parallax-orb-left',
        { y: 120, scale: 1.08, rotation: 16 },
        {
          y: -220,
          scale: 0.92,
          rotation: -34,
          ease: 'none',
          scrollTrigger: {
            trigger: scope,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        },
      )
    }, scope)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div className="parallax-orb-right absolute -right-40 top-[14%] h-[560px] w-[560px] opacity-[0.14] blur-[2px] will-change-transform [mask-image:radial-gradient(circle_at_center,black_42%,transparent_76%)] sm:h-[680px] sm:w-[680px]">
        <svg viewBox="0 0 600 600" fill="none" className="h-full w-full">
          <defs>
            <radialGradient id="orbRightCore" cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#c4b5fd" />
              <stop offset="45%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="orbRightRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a5b4fc" />
              <stop offset="50%" stopColor="#818cf8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <circle cx="300" cy="300" r="190" fill="url(#orbRightCore)" />
          <ellipse
            cx="300"
            cy="300"
            rx="255"
            ry="105"
            stroke="url(#orbRightRing)"
            strokeWidth="2"
            transform="rotate(-24 300 300)"
          />
          <ellipse
            cx="300"
            cy="300"
            rx="255"
            ry="105"
            stroke="url(#orbRightRing)"
            strokeWidth="1.5"
            strokeDasharray="8 10"
            transform="rotate(34 300 300)"
          />
          <circle
            cx="300"
            cy="300"
            r="225"
            stroke="#818cf8"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />
          <circle cx="300" cy="300" r="140" stroke="#c4b5fd" strokeOpacity="0.4" strokeWidth="1" />
          <circle cx="485" cy="195" r="7" fill="#c4b5fd" />
          <circle cx="122" cy="402" r="5" fill="#38bdf8" />
        </svg>
      </div>

      <div className="parallax-orb-left absolute -left-44 top-[48%] h-[520px] w-[520px] opacity-[0.12] blur-[2px] will-change-transform [mask-image:radial-gradient(circle_at_center,black_40%,transparent_75%)] sm:h-[640px] sm:w-[640px]">
        <svg viewBox="0 0 600 600" fill="none" className="h-full w-full">
          <defs>
            <radialGradient id="orbLeftCore" cx="62%" cy="35%" r="62%">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="48%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#020617" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="orbLeftRing" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="55%" stopColor="#818cf8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
          <circle cx="300" cy="300" r="175" fill="url(#orbLeftCore)" />
          <polygon
            points="300,72 496,186 496,414 300,528 104,414 104,186"
            stroke="url(#orbLeftRing)"
            strokeWidth="1.6"
          />
          <polygon
            points="300,132 444,216 444,384 300,468 156,384 156,216"
            stroke="#818cf8"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          <ellipse
            cx="300"
            cy="300"
            rx="248"
            ry="88"
            stroke="url(#orbLeftRing)"
            strokeWidth="1.8"
            transform="rotate(28 300 300)"
          />
          <circle cx="300" cy="72" r="6" fill="#67e8f9" />
          <circle cx="496" cy="414" r="5" fill="#a78bfa" />
        </svg>
      </div>
    </div>
  )
}

export default ParallaxOrbs
