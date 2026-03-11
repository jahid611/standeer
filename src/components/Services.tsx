import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { CheckCircle2, ChevronRight, Sparkles, MonitorSmartphone, Zap, ShoppingBag, Paintbrush } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { useBreakpoint } from '../hooks/useBreakpoint'
import { scrollTo } from '../utils/scroll'

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { isMobile, isTablet } = useBreakpoint()
  const { t } = useLanguage()

  // Configuration des services avec des types de design spécifiques pour le Bento Grid
  const SERVICES = [
    {
      icon: Sparkles, number: '01', title: t('services.1.title'),
      desc: t('services.1.desc'),
      details: [t('services.1.d1'), t('services.1.d2'), t('services.1.d3')],
      tags: ['Next.js', 'WebGL', 'Awwwards'],
      type: 'hero', // Grande carte
      accent: 'var(--bordeaux-glow)'
    },
    {
      icon: MonitorSmartphone, number: '02', title: t('services.2.title'),
      desc: t('services.2.desc'),
      details: [t('services.2.d1'), t('services.2.d2')],
      tags: ['SaaS', 'App'],
      type: 'mobile-mockup', // Carte haute avec iPhone 17
      accent: 'var(--gold)'
    },
    {
      icon: Zap, number: '03', title: t('services.3.title'),
      desc: t('services.3.desc'),
      details: [t('services.3.d1'), t('services.3.d2')],
      tags: ['Lighthouse 100', 'Edge'],
      type: 'standard',
      accent: '#EAB308'
    },
    {
      icon: ShoppingBag, number: '04', title: t('services.4.title'),
      desc: t('services.4.desc'),
      details: [t('services.4.d1'), t('services.4.d3')],
      tags: ['Headless', 'Stripe'],
      type: 'standard',
      accent: '#10B981'
    },
    {
      icon: Paintbrush, number: '05', title: t('services.5.title'),
      desc: t('services.5.desc'),
      details: [t('services.5.d1'), t('services.5.d2')],
      tags: ['Figma', 'Motion'],
      type: 'standard',
      accent: '#8B5CF6'
    },
  ]

  const pad = isMobile ? '80px 20px' : isTablet ? '100px 32px' : '140px 48px'

  return (
    <section id="services" ref={ref} style={{ 
      padding: pad, 
      position: 'relative', 
      background: '#030102', // Fond extrêmement sombre pour faire ressortir les lumières
      zIndex: 1,
      overflow: 'hidden'
    }}>
      {/* BACKGROUND ORGANIQUE FLOU */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1], rotate: [0, 90, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        style={{
          position: 'absolute', top: '10%', left: '-10%', width: '800px', height: '800px',
          background: 'radial-gradient(circle, var(--bordeaux) 0%, transparent 60%)',
          filter: 'blur(100px)', pointerEvents: 'none', zIndex: -1, borderRadius: '50%'
        }} 
      />
      <motion.div 
        animate={{ scale: [1, 1.5, 1], opacity: [0.05, 0.15, 0.05], x: [0, 100, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: 'absolute', bottom: '-10%', right: '-5%', width: '600px', height: '600px',
          background: 'radial-gradient(circle, var(--gold) 0%, transparent 60%)',
          filter: 'blur(120px)', pointerEvents: 'none', zIndex: -1, borderRadius: '50%'
        }} 
      />

      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        
        {/* HEADER ARTISTIQUE */}
        <div style={{ marginBottom: isMobile ? '60px' : '100px' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}
          >
            <div style={{ width: '40px', height: '1px', background: 'var(--gold)' }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)' }}>
              {t('services.tag')}
            </span>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: isTablet || isMobile ? '1fr' : '1.3fr 0.7fr', gap: '40px', alignItems: 'flex-end' }}>
            <motion.h2
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 0.95, margin: 0, color: '#fff' }}
            >
              {t('services.title1')} <br />
              <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 400, color: 'rgba(255,255,255,0.6)' }}>
                {t('services.title2')}
              </span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, paddingLeft: isMobile ? 0 : '24px', borderLeft: isMobile ? 'none' : '1px solid rgba(255,255,255,0.1)' }}
            >
              {t('services.desc')}
            </motion.p>
          </div>
        </div>

        {/* BENTO GRID */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
          gridAutoRows: isMobile ? 'auto' : '340px',
          gap: '20px',
        }}>
          {SERVICES.map((service, i) => (
            <BentoCard key={service.number} service={service} index={i} inView={inView} isMobile={isMobile} isTablet={isTablet} />
          ))}

          {/* CTA CARD (Span full width) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bento-glass"
            style={{
              gridColumn: isMobile ? 'span 1' : isTablet ? 'span 2' : 'span 3',
              background: 'linear-gradient(135deg, rgba(201,169,110,0.05) 0%, rgba(107,26,42,0.1) 100%)',
              borderRadius: '32px',
              padding: isMobile ? '40px 24px' : '48px 64px',
              display: 'flex', flexDirection: isMobile ? 'column' : 'row',
              alignItems: isMobile ? 'flex-start' : 'center',
              justifyContent: 'space-between', gap: '32px',
              border: '1px solid rgba(255,255,255,0.05)',
              position: 'relative', overflow: 'hidden'
            }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, var(--gold), transparent)', opacity: 0.5 }} />
            
            <div style={{ maxWidth: '600px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 800, color: '#fff', marginBottom: '16px', letterSpacing: '-0.03em' }}>
                {t('services.cta.title')}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1rem', lineHeight: 1.6 }}>
                {t('services.cta.desc')}
              </p>
            </div>
            
            <button
              className="btn-primary"
              onClick={() => scrollTo('contact')}
              style={{ flexShrink: 0, padding: '18px 36px', fontSize: '1rem', background: '#fff', color: '#000' }}
            >
              <span>{t('services.cta.btn')}</span>
              <ChevronRight size={18} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ── COMPOSANT BENTO CARD AVEC EFFET APPLE GLOW ── */
function BentoCard({ service, index, inView, isMobile, isTablet }: any) {
  const [mousePos, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const Icon = service.icon

  // Gestion intelligente des tailles du Bento
  let gridStyle: any = {}
  if (!isMobile) {
    if (service.type === 'hero') gridStyle = { gridColumn: isTablet ? 'span 2' : 'span 2', gridRow: 'span 2' }
    else if (service.type === 'mobile-mockup') gridStyle = { gridColumn: 'span 1', gridRow: 'span 2' }
    else gridStyle = { gridColumn: 'span 1', gridRow: 'span 1' }
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        ...gridStyle,
        position: 'relative',
        borderRadius: '32px',
        background: 'rgba(20, 20, 25, 0.4)', // Base verre fumé
        border: '1px solid rgba(255,255,255,0.03)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        padding: service.type === 'hero' ? (isMobile ? '40px 24px' : '64px') : '40px 32px',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.05), 0 20px 40px rgba(0,0,0,0.5)',
      }}
    >
      {/* EFFET LAMPE TORCHE APPLE (GLOW SOURIS) */}
      <motion.div
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
          background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.06), transparent 40%)`
        }}
      />

      {/* BORDURE ÉCLAIRÉE SUR LE HOVER */}
      <motion.div
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', borderRadius: '32px',
          padding: '1px', background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, ${service.accent}, transparent 40%)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* CONTENU TEXTUEL */}
      <div style={{ position: 'relative', zIndex: 2, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
          <div style={{ 
            width: '50px', height: '50px', borderRadius: '16px', background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Icon size={22} color={service.accent} />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800, color: 'rgba(255,255,255,0.1)' }}>
            {service.number}
          </span>
        </div>

        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: service.type === 'hero' ? 'clamp(2rem, 3vw, 2.8rem)' : '1.6rem', fontWeight: 800, color: '#fff', marginBottom: '16px', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
          {service.title}
        </h3>

        <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, marginBottom: '32px', maxWidth: service.type === 'hero' ? '80%' : '100%' }}>
          {service.desc}
        </p>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {service.details.map((detail: string, idx: number) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <CheckCircle2 size={14} color={service.accent} />
              <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>{detail}</span>
            </div>
          ))}
        </div>
      </div>

      {/* DÉCORATIONS SPÉCIFIQUES SELON LE TYPE */}
      {service.type === 'hero' && !isMobile && (
        <OrganicBlob accent={service.accent} />
      )}

      {service.type === 'mobile-mockup' && (
        <IphoneMockup accent={service.accent} isHovered={isHovered} />
      )}
    </motion.div>
  )
}

/* ── FORME ORGANIQUE FLOTTANTE POUR LA CARTE HERO ── */
function OrganicBlob({ accent }: { accent: string }) {
  return (
    <motion.div
      animate={{
        borderRadius: ['40% 60% 70% 30% / 40% 50% 60% 50%', '60% 40% 30% 70% / 60% 30% 70% 40%', '40% 60% 70% 30% / 40% 50% 60% 50%'],
        rotate: [0, 90, 0],
        scale: [1, 1.1, 1]
      }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      style={{
        position: 'absolute', right: '-10%', bottom: '-20%', width: '350px', height: '350px',
        background: `radial-gradient(circle at 30% 30%, ${accent}, transparent 70%)`,
        opacity: 0.15, filter: 'blur(40px)', zIndex: 0, pointerEvents: 'none'
      }}
    />
  )
}

/* ── MOCKUP IPHONE 17 PRO 100% CSS ── */
function IphoneMockup({ accent, isHovered }: { accent: string, isHovered: boolean }) {
  return (
    <motion.div
      animate={{ y: isHovered ? -10 : 0, rotateZ: isHovered ? -2 : 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{
        position: 'absolute', right: '-30px', bottom: '-80px', width: '220px', height: '450px',
        background: '#000', borderRadius: '44px', padding: '8px', zIndex: 0,
        boxShadow: '0 30px 60px rgba(0,0,0,0.8), inset 0 0 0 2px #444, inset 0 0 0 4px #111',
        transform: 'rotate(10deg)'
      }}
    >
      {/* Boutons latéraux iPhone */}
      <div style={{ position: 'absolute', left: '-3px', top: '100px', width: '3px', height: '26px', background: '#333', borderRadius: '3px 0 0 3px' }} />
      <div style={{ position: 'absolute', left: '-3px', top: '140px', width: '3px', height: '46px', background: '#333', borderRadius: '3px 0 0 3px' }} />
      <div style={{ position: 'absolute', left: '-3px', top: '200px', width: '3px', height: '46px', background: '#333', borderRadius: '3px 0 0 3px' }} />
      <div style={{ position: 'absolute', right: '-3px', top: '160px', width: '3px', height: '70px', background: '#333', borderRadius: '0 3px 3px 0' }} />

      {/* Écran */}
      <div style={{ width: '100%', height: '100%', borderRadius: '36px', background: '#0a0a0a', position: 'relative', overflow: 'hidden', border: '1px solid #222' }}>
        
        {/* Dynamic Island */}
        <div style={{ position: 'absolute', top: '12px', left: '50%', transform: 'translateX(-50%)', width: '65px', height: '20px', background: '#000', borderRadius: '12px', zIndex: 10 }} />

        {/* Contenu de l'écran (Gradient animé façon IA) */}
        <motion.div 
          animate={{ rotate: 360, scale: isHovered ? 1.2 : 1 }}
          transition={{ rotate: { duration: 20, repeat: Infinity, ease: 'linear' }, scale: { duration: 0.5 } }}
          style={{ position: 'absolute', inset: '-50%', background: `conic-gradient(from 90deg, ${accent}, transparent, rgba(255,255,255,0.1), transparent)`, filter: 'blur(30px)', opacity: 0.6 }}
        />

        {/* Faux UI à l'intérieur */}
        <div style={{ position: 'absolute', top: '80px', left: '20px', right: '20px', display: 'flex', flexDirection: 'column', gap: '16px', zIndex: 5 }}>
          <div style={{ width: '60%', height: '24px', background: 'rgba(255,255,255,0.15)', borderRadius: '8px', backdropFilter: 'blur(5px)' }} />
          <div style={{ width: '100%', height: '120px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)' }} />
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ width: '50%', height: '40px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }} />
            <div style={{ width: '50%', height: '40px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }} />
          </div>
        </div>

        {/* Reflet de vitre brillant */}
        <div style={{ position: 'absolute', top: 0, left: '-50%', width: '200%', height: '100%', background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 45%, rgba(255,255,255,0.02) 50%, transparent 55%)', zIndex: 20, pointerEvents: 'none' }} />
      </div>
    </motion.div>
  )
}