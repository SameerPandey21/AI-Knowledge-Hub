import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)

function SmoothScroll({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    })

    const handleScroll = () => {
      ScrollTrigger.update()
    }

    const updateLenis = (time) => {
      lenis.raf(time * 1000)
    }

    lenis.on('scroll', handleScroll)
    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(updateLenis)
      lenis.off('scroll', handleScroll)
      lenis.destroy()
    }
  }, [])

  return children
}

export default SmoothScroll
