import CoverOrPlaceholder from '../components/CoverOrPlaceholder'
import { site } from '../data/site'

function scrollToId(e, id) {
  e.preventDefault()
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function TitleWords({ text }) {
  return text.split(' ').map((word, i) => (
    <span
      key={i}
      className="title-word"
      style={{ animationDelay: `${0.15 + i * 0.08}s` }}
    >
      {word}
      {i < text.split(' ').length - 1 ? '\u00A0' : ''}
    </span>
  ))
}

export default function Hero() {
  const { book } = site
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-paper min-h-screen flex flex-col"
    >
      <div className="flex-1 flex items-center">
        <div className="max-w-6xl w-full mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left order-2 md:order-1">
            <p className="inline-block border-2 border-ink text-ink font-semibold px-4 py-1 rounded-full text-sm mb-4 -rotate-1">
              A picture book for young readers
            </p>
            <h1 className="text-5xl md:text-6xl text-ink mb-4">
              <TitleWords text={book.title} />
            </h1>
            <p className="text-lg md:text-xl text-ink-soft mb-6">
              {site.tagline}. Join a house full of friends, a new pony, and a
              little bit of country mischief.
            </p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <a
                href="#book"
                onClick={(e) => scrollToId(e, 'book')}
                className="press bg-ink text-paper font-semibold px-6 py-3 rounded-full hover:bg-ink-soft transition-colors"
              >
                About the Book
              </a>
              <a
                href="#about"
                onClick={(e) => scrollToId(e, 'about')}
                className="press bg-paper text-ink border-2 border-ink font-semibold px-6 py-3 rounded-full hover:bg-ink hover:text-paper transition-colors"
              >
                Meet Sharron
              </a>
            </div>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
            <div className="floaty">
              <CoverOrPlaceholder
                cover={book.cover}
                title={book.title}
                className="w-64 sm:w-72 md:w-80"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="h-2 bg-ink" />
    </section>
  )
}