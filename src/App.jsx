import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Story from './sections/Story'
import Book from './sections/Book'
import About from './sections/About'
import Contact from './sections/Contact'

export default function App() {
  useEffect(() => {
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname)
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Story />
        <Book />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}