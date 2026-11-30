import Reveal from '../components/Reveal'
import Squiggle from '../components/Squiggle'
import { site } from '../data/site'

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center bg-paper border-t-2 border-line"
    >
      <Reveal className="max-w-3xl w-full mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl md:text-5xl text-ink mb-3">Say Hello</h2>
        <Squiggle className="w-40 mx-auto text-ink mb-6" />
        <p className="text-lg mb-8 text-ink-soft">
          Sharron loves hearing from young readers and their grown-ups.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="press inline-block bg-ink text-paper font-bold px-8 py-4 rounded-full hover:bg-ink-soft transition-colors"
        >
          {site.email}
        </a>
      </Reveal>
    </section>
  )
}