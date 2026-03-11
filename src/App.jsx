import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Grain from './components/Grain'
import Cursor from './components/Cursor'
import ChapterNav from './components/ChapterNav'
import LightLeaks from './components/LightLeaks'
import AudioToggle from './components/AudioToggle'
import Opening from './components/Opening'
import World from './components/World'
import Story from './components/Story'
import Souls from './components/Souls'
import Vision from './components/Vision'
import Team from './components/Team'
import Contact from './components/Contact'

gsap.registerPlugin(ScrollTrigger)

const chapters = ['opening', 'world', 'story', 'souls', 'vision', 'team', 'contact']

export default function App() {
  useEffect(() => {
    // ========================
    // REVEAL SYSTEM
    // Varied timing so nothing feels mechanical
    // ========================
    const reveals = document.querySelectorAll('.reveal')
    reveals.forEach((el) => {
      const isLeft = el.classList.contains('reveal--drift-left')
      const isRight = el.classList.contains('reveal--drift-right')

      gsap.fromTo(
        el,
        {
          opacity: 0,
          y: isLeft || isRight ? 0 : 15,
          x: isLeft ? -30 : isRight ? 30 : 0,
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          duration: 1.5 + Math.random() * 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    // ========================
    // STORY - PULL QUOTES
    // Slow, dramatic scale-in
    // ========================
    document.querySelectorAll('.story__pullquote p, .story__refrain').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, scale: 0.97 },
        {
          opacity: 1,
          scale: 1,
          duration: 2,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    // ========================
    // STORY - PROSE
    // Each paragraph drifts in
    // ========================
    document.querySelectorAll('.story__prose .reveal').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    // ========================
    // STORY - THE CLOCK LINE
    // Screenshot moment #1:
    // The final line triggers a subtle
    // golden light bloom behind it
    // ========================
    const clockLine = document.getElementById('clock-line')
    if (clockLine) {
      // Create a light bloom element behind the line
      const bloom = document.createElement('div')
      bloom.style.cssText = `
        position: absolute;
        width: 300px;
        height: 300px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(196, 162, 101, 0.08) 0%, transparent 70%);
        pointer-events: none;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%) scale(0);
        z-index: 0;
        filter: blur(40px);
      `
      clockLine.parentElement.style.position = 'relative'
      clockLine.parentElement.insertBefore(bloom, clockLine)
      clockLine.style.position = 'relative'
      clockLine.style.zIndex = '1'

      gsap.to(bloom, {
        scale: 3,
        opacity: 1,
        duration: 3,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: clockLine,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      })
    }

    // ========================
    // SOULS
    // Characters drift in from sides
    // Ghost names parallax independently
    // ========================
    const souls = document.querySelectorAll('.soul')
    souls.forEach((soul, i) => {
      const isEven = i % 2 === 1
      const ghostName = soul.querySelector('.soul__ghost-name')

      // Character entry
      gsap.fromTo(
        soul,
        { opacity: 0, x: isEven ? 60 : -60 },
        {
          opacity: 1,
          x: 0,
          duration: 1.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: soul,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      )

      // Ghost name parallax
      if (ghostName) {
        gsap.fromTo(
          ghostName,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: -40,
            ease: 'none',
            scrollTrigger: {
              trigger: soul,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            },
          }
        )
      }

      // ========================
      // Screenshot moment #2:
      // SOUL COLLISION - ghost names
      // briefly overlap between characters
      // ========================
      if (i > 0) {
        const prevGhost = souls[i - 1]?.querySelector('.soul__ghost-name')
        const currGhost = ghostName

        ScrollTrigger.create({
          trigger: soul,
          start: 'top 80%',
          end: 'top 40%',
          scrub: true,
          onUpdate: (self) => {
            const prev = souls[i - 1]
            if (!prev) return
            const p = self.progress

            // Previous character fades and blurs
            prev.style.opacity = String(Math.max(0.3, 1 - p * 0.7))
            prev.style.mixBlendMode = p > 0.15 ? 'screen' : 'normal'
            prev.style.filter = `blur(${p * 2}px)`

            // Ghost names shift toward each other during overlap zone
            if (prevGhost && p > 0.2 && p < 0.8) {
              const collisionIntensity = Math.sin((p - 0.2) / 0.6 * Math.PI)
              prevGhost.style.transform = `translateY(-50%) translateX(${collisionIntensity * 40}px)`
              prevGhost.style.opacity = String(0.15 * collisionIntensity)
              if (currGhost) {
                currGhost.style.transform = `translateY(-50%) translateX(${-collisionIntensity * 40}px)`
              }
            }
          },
        })
      }
    })

    // ========================
    // MOOD BOARD - HORIZONTAL SCROLL
    // The track moves left as you scroll down
    // Breaking the vertical monopoly
    // ========================
    const moodTrack = document.getElementById('moodboard-track')
    if (moodTrack) {
      const trackWidth = moodTrack.scrollWidth
      gsap.to(moodTrack, {
        x: -(trackWidth / 2),
        ease: 'none',
        scrollTrigger: {
          trigger: '.vision__moodboard',
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1,
        },
      })
    }

    // ========================
    // CONTACT - FINAL FADE
    // ========================
    const contactTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#contact',
        start: 'top 60%',
        toggleActions: 'play none none none',
      },
    })

    contactTl
      .to('.contact__closing-line', {
        opacity: 1,
        duration: 3,
        ease: 'power1.out',
      })
      .to('.contact__link', {
        opacity: 1,
        duration: 2,
        stagger: 0.5,
        ease: 'power2.out',
      }, '-=1.5')
      .to('.contact__fade', {
        opacity: 1,
        duration: 4,
        ease: 'power1.out',
      }, '-=1')

    // ========================
    // NAV VISIBILITY
    // ========================
    ScrollTrigger.create({
      trigger: '#world',
      start: 'top 80%',
      onEnter: () => document.querySelector('.chapter-nav')?.classList.add('visible'),
      onLeaveBack: () => document.querySelector('.chapter-nav')?.classList.remove('visible'),
    })

    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [])

  return (
    <>
      <Grain />
      <Cursor />
      <LightLeaks />
      <ChapterNav chapters={chapters} />
      <AudioToggle />
      <Opening />
      <World />
      <Story />
      <Souls />
      <Vision />
      <Team />
      <Contact />
    </>
  )
}
