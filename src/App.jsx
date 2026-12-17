import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Philosophy from './components/Philosophy.jsx'
import Services from './components/Services.jsx'
import Templates from './components/Templates.jsx'
import Process from './components/Process.jsx'
import Pricing from './components/Pricing.jsx'
import Team from './components/Team.jsx'
import Faq from './components/Faq.jsx'
import Cta from './components/Cta.jsx'
import Footer from './components/Footer.jsx'
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Services />
        <Templates />
        <Process />
        <Pricing />
        <Team />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </MotionConfig>
  )
}
