import { useEffect } from 'react'
import gsap from 'gsap'

export function usePageAnimation() {
  useEffect(() => {
    // Animate page entrance
    gsap.from('main', {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power2.out'
    })

    // Animate on exit
    return () => {
      gsap.to('main', {
        opacity: 0,
        y: -20,
        duration: 0.3,
        ease: 'power2.in'
      })
    }
  }, [])
}
