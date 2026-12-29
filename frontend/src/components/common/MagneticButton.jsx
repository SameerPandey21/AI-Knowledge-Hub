import gsap from 'gsap'
import { useEffect, useRef } from 'react'

function MagneticButton({ children, strength = 0.28, className = '' }) {
  const wrapperRef = useRef(null)

  useEffect(() => {
    const element = wrapperRef.current

    if (!element) {
      return undefined
    }

    const canHover = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!canHover || reducedMotion) {
      return undefined
    }

    const moveX = gsap.quickTo(element, 'x', { duration: 0.45, ease: 'power3.out' })
    const moveY = gsap.quickTo(element, 'y', { duration: 0.45, ease: 'power3.out' })

    function handleMouseMove(event) {
      const rect = element.getBoundingClientRect()
      const offsetX = event.clientX - (rect.left + rect.width / 2)
      const offsetY = event.clientY - (rect.top + rect.height / 2)
      moveX(offsetX * strength)
      moveY(offsetY * strength)
    }

    function handleMouseLeave() {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: 'elastic.out(1, 0.4)',
      })
    }

    element.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      element.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', handleMouseLeave)
      gsap.killTweensOf(element)
    }
  }, [strength])

  return (
    <div ref={wrapperRef} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  )
}

export default MagneticButton
