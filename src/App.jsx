import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Services from './components/Services.jsx'
import Portfolio from './components/Portfolio.jsx'
import Steps from './components/Steps.jsx'
import About from './components/About.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx'
import { useReveal } from './hooks/useReveal.js'

export default function App() {
  useReveal()

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Portfolio />
        <Steps />
        <About />
        <CTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
