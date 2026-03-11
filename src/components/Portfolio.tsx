import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, Clock, Users, Lightbulb } from 'lucide-react'
import { useBreakpoint } from '../hooks/useBreakpoint'
import { useLanguage } from '../contexts/LanguageContext'

export default function Portfolio() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { isMobile, isTablet } = useBreakpoint()
  const { t } = useLanguage()

  // Les valeurs sont placées ici pour bénéficier de la traduction en temps réel
  const VALUES = [
    { icon: Lightbulb, title: t('about.values.1.title'), desc: t('about.values.1.desc') },
    { icon: Clock, title: t('about.values.2.title'), desc: t('about.values.2.desc') },
    { icon: Users, title: t('about.values.3.title'), desc: t('about.values.3.desc') },
    { icon: Award, title: t('about.values.4.title'), desc: t('about.values.4.desc') },
  ]

  const pad = isMobile ? '80px 20px' : isTablet ? '100px 32px' : '140px 48px'

  return (
    <section id="agence" ref={ref} style={{ padding: pad, position: 'relative', overflow: 'hidden' }}>
      <div className="divider" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
      <div style={{ position: 'absolute', top: '10%', left: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(107,26,42,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* VALUES */}
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.3 }} style={{ marginBottom: '36px' }}>
            <span className="section-tag">{t('about.values.tag')}</span>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: '16px' }}>
            {VALUES.map((v, i) => {
              const Icon = v.icon
              return (
                <motion.div key={v.title} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.4 + i * 0.08, ease: [0.16, 1, 0.3, 1] }} className="card" style={{ padding: '24px', borderRadius: 'var(--radius-xl)' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: 'var(--radius-md)', background: 'rgba(107,26,42,0.1)', border: '1px solid rgba(107,26,42,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                    <Icon size={17} color="var(--bordeaux-glow)" />
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '8px' }}>{v.title}</h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>{v.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}