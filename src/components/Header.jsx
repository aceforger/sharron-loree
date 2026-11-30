import { useEffect, useState } from 'react'
import { sections, site } from '../data/site'

function scrollToId(e, id) {
  e.preventDefault()
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 bg-paper/95 backdrop-blur transition-all duration-300 ${
        scrolled ? 'py-2 shadow-[0_4px_18px_rgba(0,0,0,0.08)]' : 'py-4'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-6 px-6">
        <a
          href="#home"
          onClick={(e) => scrollToId(e, 'home')}
          className={`font-display text-ink tracking-tight transition-all duration-300 ${
            scrolled ? 'text-2xl' : 'text-3xl'
          }`}
        >
          {site.name}
        </a>
        <ul className="flex flex-wrap gap-7">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={(e) => scrollToId(e, s.id)}
                className="font-body text-base font-semibold text-ink-soft hover:text-ink hover:underline underline-offset-4 transition-colors"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Tall curly hand-drawn bottom border */}
      <svg
        className="block w-full h-6 text-ink"
        viewBox="0 0 1200 24"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 12 Q 30 0 60 12 T 120 12 T 180 12 T 240 12 T 300 12 T 360 12 T 420 12 T 480 12 T 540 12 T 600 12 T 660 12 T 720 12 T 780 12 T 840 12 T 900 12 T 960 12 T 1020 12 T 1080 12 T 1140 12 T 1200 12"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </header>
  )
}