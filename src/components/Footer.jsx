import { site } from '../data/site'

export default function Footer() {
  return (
    <footer className="bg-ink text-paper text-center px-6 py-8">
      <p className="font-display text-xl mb-2">Thanks for visiting!</p>
      <p className="text-sm text-line">
        © {new Date().getFullYear()} {site.fullName} ·{' '}
        <a href={`mailto:${site.email}`} className="underline hover:text-paper">
          {site.email}
        </a>
      </p>
    </footer>
  )
}