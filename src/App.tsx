import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Realisations from './components/Realisations' // L'import du nouveau composant
import Portfolio from './components/Portfolio' // C'est ta section "Agence"
import Pricing from './components/Pricing'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useState } from 'react'

export default function App() {
  const [selectedOffer, setSelectedOffer] = useState('')

  return (
    <div style={{ backgroundColor: 'var(--dark-bg)', minHeight: '100vh', color: 'var(--text-primary)' }}>
      <Navbar />
      <Hero />
      <Services />
      
      {/* Nouvelle section ajoutée ici */}
      <Realisations />
      
      {/* Portfolio est l'ID "agence" dans ton code précédent */}
      <Portfolio />
      
      <Pricing onSelectOffer={setSelectedOffer} />
      <Contact selectedOffer={selectedOffer} setSelectedOffer={setSelectedOffer} />
      <Footer />
    </div>
  )
}