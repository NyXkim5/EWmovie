import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function World() {
  useEffect(() => {
    // Parallax drift on the lights
    gsap.utils.toArray('.world__light').forEach((light, i) => {
      gsap.to(light, {
        y: -50 - i * 20,
        ease: 'none',
        scrollTrigger: {
          trigger: '#world',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    })

    // Ghost text parallax
    gsap.fromTo('.world__ghost', {
      opacity: 0,
      y: 60,
    }, {
      opacity: 1,
      y: -60,
      ease: 'none',
      scrollTrigger: {
        trigger: '#world',
        start: 'top 70%',
        end: 'bottom 30%',
        scrub: true,
      },
    })

    return () => {
      ScrollTrigger.getAll()
        .filter(t => t.vars?.scrollTrigger?.trigger === '#world' || t.trigger === document.getElementById('world'))
        .forEach(t => t.kill())
    }
  }, [])

  return (
    <section id="world" className="chapter chapter--world">
      <div className="world__atmosphere" />
      <div className="world__lights" aria-hidden="true">
        <div className="world__light" />
        <div className="world__light" />
        <div className="world__light" />
      </div>
      <div className="world__content">
        <h2 className="world__heading reveal">The World</h2>
        <p className="world__text reveal">
          A dramatic, surrealist narrative drifting through a New York City imagined
          by dreamers and loners alike. Double Exposure takes place in the lonely
          corners of the city, visited only by those with nowhere to go.
        </p>
      </div>
      <div className="world__ghost" aria-hidden="true">NYC</div>
    </section>
  )
}
