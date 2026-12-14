import { LightboxProvider } from './components/Lightbox'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import About from './components/About'
import Elf from './components/Elf'
import CarWash from './components/CarWash'
import Trust from './components/Trust'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <LightboxProvider>
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Elf />
        <CarWash />
        <Trust />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </LightboxProvider>
  )
}
