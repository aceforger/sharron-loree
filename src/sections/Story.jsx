import { site } from '../data/site'
import Reveal from '../components/Reveal'
import Squiggle from '../components/Squiggle'

export default function Story() {
  const { book } = site
  return (
    <section
      id="family"
      className="min-h-screen flex items-center justify-center bg-offwhite px-6"
    >
      <Reveal className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl text-ink mb-3">
          Meet the Sunshine Family
        </h2>
        <Squiggle className="w-56 mx-auto mb-8 text-ink" />
        <p className="text-xl md:text-2xl mb-4 text-ink-soft">{book.hook1}</p>
        <p className="text-xl md:text-2xl text-ink-soft">{book.hook2}</p>
      </Reveal>
    </section>
  )
}