import CoverOrPlaceholder from '../components/CoverOrPlaceholder'
import Reveal from '../components/Reveal'
import Squiggle from '../components/Squiggle'
import { site } from '../data/site'

export default function Book() {
  const { book } = site
  return (
    <section
      id="book"
      className="min-h-screen flex items-center bg-paper border-y-2 border-line"
    >
      <Reveal className="max-w-6xl w-full mx-auto px-6 py-20 grid md:grid-cols-[300px_1fr] gap-12 items-center">
        <div className="flex justify-center">
          <div className="floaty">
            <CoverOrPlaceholder
              cover={book.cover}
              title={book.title}
              className="w-56 md:w-64"
            />
          </div>
        </div>
        <div>
          <h2 className="text-4xl md:text-5xl text-ink mb-3">{book.title}</h2>
          <Squiggle className="w-44 text-ink mb-6" />
          {book.subtitle && (
            <p className="text-muted italic mb-4">{book.subtitle}</p>
          )}
          <p className="text-lg mb-6 text-ink-soft">{book.blurb}</p>
          <div className="flex flex-wrap gap-3">
            {book.buyLinks?.amazon ? (
              <a
                href={book.buyLinks.amazon}
                target="_blank"
                rel="noopener noreferrer"
                className="press bg-ink text-paper font-bold px-6 py-3 rounded-full hover:bg-ink-soft transition-colors"
              >
                Buy the Book
              </a>
            ) : (
              <span className="border-2 border-dashed border-ink text-ink font-bold px-6 py-3 rounded-full">
                Buy link coming soon
              </span>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  )
}