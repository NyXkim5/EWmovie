import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function LightLeaks() {
  useEffect(() => {
    const leaks = document.querySelectorAll('.light-leak')

    // Cycle through leaks based on scroll position
    leaks.forEach((leak, i) => {
      gsap.to(leak, {
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: document.body,
          start: `${i * 25}% top`,
          end: `${(i + 1) * 25}% top`,
          scrub: true,
          onLeave: () => gsap.to(leak, { opacity: 0, duration: 1.5 }),
          onEnterBack: () => gsap.to(leak, { opacity: 1, duration: 1.5 }),
          onLeaveBack: () => gsap.to(leak, { opacity: 0, duration: 1.5 }),
        },
      })
    })
  }, [])

  return (
    <>
      <div className="light-leak light-leak--warm" aria-hidden="true" />
      <div className="light-leak light-leak--cool" aria-hidden="true" />
      <div className="light-leak light-leak--wound" aria-hidden="true" />
    </>
  )
}
