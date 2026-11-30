import Reveal from '../components/Reveal'
import Squiggle from '../components/Squiggle'

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center bg-offwhite">
      <Reveal className="max-w-3xl w-full mx-auto px-6 py-20">
        <h2 className="text-4xl md:text-5xl text-ink mb-3 text-center">
          About Sharron
        </h2>
        <Squiggle className="w-48 mx-auto text-ink mb-8" />
        <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
          <p>
            <strong className="text-ink">Sharron Montague Loree</strong> was
            born in Detroit, Michigan. When she graduated from Edwin Denby High
            School, her photo was in the <em>Detroit News</em> because she had
            won so many art awards in a yearly national competition.
          </p>
          <p>
            After high school, Sharron attended the Art School for the Society
            of Arts and Crafts in Detroit, then Wayne State University. She
            later earned a Bachelor of Science in Psychological Studies from
            Empire State College in New York.
          </p>
          <p>
            Sharron has a daughter, a son, and a granddaughter who all help make
            the world a better place. She is a painter, has worked as a nursery
            school teacher throughout her life, and was once a live-aboard at a
            commercial fishing marina in Redondo Beach, California.
          </p>
          <p>
            Today, Sharron lives in a small town in the Mojave Desert in
            Southern California.
          </p>
        </div>
      </Reveal>
    </section>
  )
}