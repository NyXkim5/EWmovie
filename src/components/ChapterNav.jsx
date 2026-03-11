import { useEffect, useState } from 'react'

const labels = {
  opening: 'Opening',
  world: 'The World',
  story: 'The Story',
  souls: 'The Souls',
  vision: 'The Vision',
  team: 'The Team',
  contact: 'Contact',
}

export default function ChapterNav({ chapters }) {
  const [active, setActive] = useState(chapters[0])

  useEffect(() => {
    const observers = []

    chapters.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id)
        },
        { threshold: 0.2 }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [chapters])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav className="chapter-nav" aria-label="Chapter navigation">
      <div className="nav-line" />
      {chapters.map((id) => (
        <button
          key={id}
          className={`nav-dot${active === id ? ' active' : ''}`}
          onClick={() => scrollTo(id)}
          aria-label={labels[id]}
        >
          <span className="nav-label">{labels[id]}</span>
        </button>
      ))}
    </nav>
  )
}
