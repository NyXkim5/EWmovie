import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Opening() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 1 })

    // Ghost title bleeds in first - the second exposure
    tl.to('.opening__title-ghost', {
      opacity: 0.15,
      duration: 3,
      ease: 'power1.inOut',
    })
    // Then the real title resolves over it
    .to('.opening__title', {
      opacity: 1,
      duration: 2.5,
      ease: 'power2.out',
    }, '-=2')
    // Ghost shifts slightly as they "align"
    .to('.opening__title-ghost', {
      x: 0,
      y: 0,
      filter: 'blur(4px)',
      opacity: 0.08,
      duration: 3,
      ease: 'power2.inOut',
    }, '-=2')
    // Genre fades in like a whisper
    .to('.opening__genre', {
      opacity: 1,
      duration: 2,
      ease: 'power3.out',
    }, '-=1.5')
    // Logline last, slow
    .to('.opening__logline', {
      opacity: 1,
      duration: 3,
      ease: 'power1.out',
    }, '-=1')
    // Scroll cue
    .to('.opening__scroll-cue', {
      opacity: 1,
      duration: 2,
      ease: 'power3.out',
    }, '-=1')
  }, [])

  return (
    <section id="opening" className="chapter chapter--opening" ref={sectionRef}>
      <div className="opening__atmosphere" />
      <div className="opening__content">
        <p className="opening__genre">Drama &mdash; Adventure &mdash; Fantasy</p>
        <div className="opening__title-wrap">
          <div className="opening__title-ghost" aria-hidden="true">
            Double Exposure
          </div>
          <h1 className="opening__title">Double Exposure</h1>
        </div>
        <p className="opening__logline">We search. We found. We disappear.</p>
      </div>
      <div className="opening__scroll-cue">
        <div className="scroll-line" />
      </div>
    </section>
  )
}
