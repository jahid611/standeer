import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Globe, Smartphone, Zap, BarChart3, Palette, CheckCircle2, ChevronRight } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { useBreakpoint } from '../hooks/useBreakpoint'
import { scrollTo } from '../utils/scroll'

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { isMobile, isTablet } = useBreakpoint()
  const { t } = useLanguage()

  const SERVICES = [
    {
      icon: Globe, number: '01', title: t('services.1.title'),
      desc: t('services.1.desc'),
      details: [t('services.1.d1'), t('services.1.d2'), t('services.1.d3')],
      tags: ['Next.js', 'Framer Motion', 'Copywriting'],
      accent: 'rgba(107,26,42,0.2)'
    },
    {
      icon: Smartphone, number: '02', title: t('services.2.title'),
      desc: t('services.2.desc'),
      details: [t('services.2.d1'), t('services.2.d2'), t('services.2.d3')],
      tags: ['SaaS', 'TypeScript', 'Node.js'],
      accent: 'rgba(30,58,138,0.1)'
    },
    {
      icon: Zap, number: '03', title: t('services.3.title'),
      desc: t('services.3.desc'),
      details: [t('services.3.d1'), t('services.3.d2'), t('services.3.d3')],
      tags: ['Performance', 'Scalability', 'Infrastructure'],
      accent: 'rgba(234,179,8,0.08)'
    },
    {
      icon: BarChart3, number: '04', title: t('services.4.title'),
      desc: t('services.4.desc'),
      details: [t('services.4.d1'), t('services.4.d2'), t('services.4.d3')],
      tags: ['Shopify Plus', 'Stripe', 'Conversion UX'],
      accent: 'rgba(16,185,129,0.08)'
    },
    {
      icon: Palette, number: '05', title: t('services.5.title'),
      desc: t('services.5.desc'),
      details: [t('services.5.d1'), t('services.5.d2'), t('services.5.d3')],
      tags: ['Figma', 'Branding', 'Interaction'],
      accent: 'rgba(139,92,246,0.1)'
    },
  ]

  return (
    <section id="services" ref={ref} style={{ 
      padding: isMobile ? '80px 20px' : '140px 48px', 
      position: 'relative', 
      background: 'var(--dark-bg)',
      zIndex: 1 
    }}>
      <div style={{
        position: 'absolute', top: '10%', right: '-5%',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(107,26,42,0.05) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none', zIndex: -1
      }} />

      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <div style={{ marginBottom: isMobile ? '60px' : '100px' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}
          >
            <div style={{ width: '40px', height: '1px', background: 'var(--bordeaux-glow)' }} />
            <span className="section-tag" style={{ margin: 0 }}>{t('services.tag')}</span>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1.2fr 0.8fr', gap: '40px', alignItems: 'flex-end' }}>
            <motion.h2
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 0.95, margin: 0 }}
            >
              {t('services.title1')} <br />
              <span className="gradient-text" style={{ fontStyle: 'italic', fontWeight: 700 }}>{t('services.title2')}</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.6, borderLeft: '1px solid var(--dark-border)', paddingLeft: '24px' }}
            >
              {t('services.desc')}
            </motion.p>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
          gap: '24px',
        }}>
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.number} service={s} index={i} inView={inView} />
          ))}

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            style={{
              background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
              borderRadius: 'var(--radius-2xl)',
              padding: '40px',
              display: 'flex', flexDirection: 'column', justifyContent: 'center',
              border: '1px solid var(--bordeaux-glow)',
              position: 'relative', overflow: 'hidden', minHeight: '350px'
            }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, var(--bordeaux-glow), transparent)' }} />
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: '#fff', marginBottom: '20px' }}>
              {t('services.cta.title')}
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: 1.6 }}>
              {t('services.cta.desc')}
            </p>
            <button
              className="btn-primary"
              onClick={() => scrollTo('contact')}
              style={{ width: '100%', justifyContent: 'center', gap: '12px' }}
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

function ServiceCard({ service, index, inView }: { service: any; index: number; inView: boolean }) {
  const [isHovered, setIsHovered] = useState(false)
  const Icon = service.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="card"
      style={{
        padding: '40px',
        background: isHovered ? 'var(--dark-card-hover)' : 'var(--dark-card)',
        border: isHovered ? '1px solid var(--bordeaux-glow)' : '1px solid var(--dark-border)',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        display: 'flex', flexDirection: 'column',
        position: 'relative'
      }}
    >
      <span style={{ 
        position: 'absolute', top: '20px', right: '30px', 
        fontFamily: 'var(--font-display)', fontSize: '4rem', fontWeight: 900, 
        color: 'white', opacity: 0.03, pointerEvents: 'none' 
      }}>
        {service.number}
      </span>

      <div style={{ 
        width: '56px', height: '56px', borderRadius: '16px', 
        background: service.accent,
        display: 'flex', alignItems: 'center', justifyContent: 'center', 
        marginBottom: '32px', border: '1px solid rgba(255,255,255,0.05)'
      }}>
        <Icon size={24} color="var(--text-primary)" />
      </div>

      <h3 style={{ 
        fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, 
        color: 'var(--text-primary)', marginBottom: '16px', letterSpacing: '-0.02em' 
      }}>
        {service.title}
      </h3>

      <p style={{ 
        fontSize: '0.95rem', color: 'var(--text-secondary)', 
        lineHeight: 1.6, marginBottom: '28px', minHeight: '80px' 
      }}>
        {service.desc}
      </p>

      <div style={{ marginBottom: '32px' }}>
        {service.details.map((detail: string, idx: number) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <CheckCircle2 size={14} color="var(--bordeaux-glow)" />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>{detail}</span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 'auto', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {service.tags.map((tag: string) => (
          <span key={tag} style={{ 
            fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-primary)', 
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', 
            borderRadius: '4px', padding: '4px 10px', textTransform: 'uppercase', letterSpacing: '0.05em'
          }}>
            {tag}
          </span>
        ))}
      </div>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ 
              position: 'absolute', inset: 0, 
              background: `radial-gradient(circle at ${isHovered ? '20% 20%' : '0% 0%'}, ${service.accent}, transparent 70%)`,
              pointerEvents: 'none', zIndex: -1
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}