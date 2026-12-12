import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Visit from './components/Visit'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
