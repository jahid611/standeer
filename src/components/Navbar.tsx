import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
// Note : Assure-toi que ces imports existent bien dans ton projet
// import { useBreakpoint } from '../hooks/useBreakpoint'
// import { scrollTo } from '../utils/scroll'

const LINKS = [
  { label: 'Services',     id: 'services' },
  { label: 'Réalisations',  id: 'realisations' },
  { label: 'Agence',        id: 'agence' },
  { label: 'Tarifs',        id: 'tarifs' },
  { label: 'Contact',       id: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  
  // Simulation des hooks si non présents (à adapter selon ton projet)
  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false
  const isTablet = typeof window !== 'undefined' ? window.innerWidth < 1024 : false

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (id: string) => {
    setOpen(false)
    // Le timeout permet à l'animation de fermeture du menu mobile de se finir
    // setTimeout(() => scrollTo(id), open ? 400 : 0)
    console.log(`Scrolling to ${id}`)
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: scrolled
            ? (isMobile ? '12px 20px' : '14px 48px')
            : (isMobile ? '16px 20px' : '24px 48px'),
          background: scrolled ? 'rgba(8,8,8,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--dark-border)' : 'none',
          transition: 'padding 0.4s ease, background 0.4s ease, border 0.4s ease',
        }}
      >
        {/* LOGO */}
        <a
          href="/"
          style={{ 
            textDecoration: 'none', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px',
            cursor: 'pointer' 
          }}
        >
          <img
            src="/logo.png"
            alt="Standeer"
            style={{ height: '32px', width: 'auto', display: 'block' }}
            onError={(e) => { e.currentTarget.style.display = 'none' }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: isMobile ? '1.25rem' : '1.5rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              letterSpacing: '-0.04em',
              lineHeight: 1,
            }}>
              Stand<span style={{ color: 'var(--bordeaux-glow)' }}>eer</span>
            </span>
            {!isMobile && (
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.52rem',
                fontWeight: 600,
                letterSpacing: '0.28em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
              }}>
                Agence Web
              </span>
            )}
          </div>
        </a>

        {/* DESKTOP NAV */}
        {!isTablet && (
          <nav style={{ display: 'flex', gap: '4px' }}>
            {LINKS.map((link) => (
              <NavLink key={link.id} label={link.label} onPress={() => handleNav(link.id)} />
            ))}
          </nav>
        )}

        {/* RIGHT */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {!isMobile && (
            <button
              className="btn-primary"
              onClick={() => handleNav('contact')}
              style={{ fontSize: '0.78rem', padding: '9px 22px', cursor: 'pointer' }}
            >
              <span>Démarrer un projet</span>
            </button>
          )}
          <button
            onClick={() => setOpen(true)}
            style={{
              background: 'var(--dark-card)',
              border: '1px solid var(--dark-border)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              padding: '8px',
              cursor: 'pointer',
            }}
          >
            <Menu size={18} />
          </button>
        </div>
      </motion.header>

      {/* FULLSCREEN MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: 'fixed', inset: 0,
              background: 'var(--dark-bg)',
              zIndex: 2000,
              display: 'flex',
              flexDirection: 'column',
              padding: isMobile ? '24px 20px' : '32px 48px',
            }}
          >
            {/* HEADER MOBILE MENU */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 800,
                color: 'var(--text-primary)',
                letterSpacing: '-0.04em',
              }}>
                Stand<span style={{ color: 'var(--bordeaux-glow)' }}>eer</span>
              </span>
              <button
                onClick={() => setOpen(false)}
                style={{
                  background: 'var(--dark-card)',
                  border: '1px solid var(--dark-border)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '8px',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* LINKS MOBILE */}
            <div style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '4px',
            }}>
              {LINKS.map((link, i) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 + 0.15, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleNav(link.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    borderBottom: '1px solid var(--dark-border)',
                    textAlign: 'left',
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2rem, 6vw, 3.8rem)',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.03em',
                    lineHeight: 1.15,
                    paddingBottom: '16px',
                    paddingTop: '16px',
                    width: '100%',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginRight: '16px' }}>
                    0{i + 1}
                  </span>
                  {link.label}
                </motion.button>
              ))}
            </div>

            {/* FOOTER MOBILE MENU */}
            <div style={{
              borderTop: '1px solid var(--dark-border)',
              paddingTop: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
            }}>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.7rem',
                color: 'var(--text-muted)',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
              }}>
                © 2025 Standeer
              </span>
              <button
                className="btn-primary"
                onClick={() => handleNav('contact')}
                style={{ fontSize: '0.78rem', padding: '9px 22px', cursor: 'pointer' }}
              >
                <span>Démarrer un projet</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function NavLink({ label, onPress }: { label: string; onPress: () => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onPress}
      style={{
        background: hovered ? 'rgba(255,255,255,0.05)' : 'transparent',
        border: 'none',
        borderRadius: 'var(--radius-md)',
        fontFamily: 'var(--font-body)',
        fontSize: '0.82rem',
        fontWeight: 500,
        color: hovered ? 'var(--text-primary)' : 'var(--text-secondary)',
        padding: '7px 14px',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
      }}
    >
      {label}
    </button>
  )
}