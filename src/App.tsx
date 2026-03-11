import { useState } from 'react'
import Navbar    from './components/Navbar'
import Hero      from './components/Hero'
import Services  from './components/Services'
import Portfolio from './components/Portfolio'
import Pricing   from './components/Pricing'
import Contact   from './components/Contact'
import Footer    from './components/Footer'

export default function App() {
  const [selectedOffer, setSelectedOffer] = useState('')

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Pricing onSelectOffer={(offer) => { setSelectedOffer(offer) }} />
        <Contact selectedOffer={selectedOffer} setSelectedOffer={setSelectedOffer} />
      </main>
      <Footer />
    </>
  )
}