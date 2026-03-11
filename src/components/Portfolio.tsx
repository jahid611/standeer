import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Award, Clock, Users, Lightbulb } from 'lucide-react'
import { useBreakpoint } from '../hooks/useBreakpoint'
import { scrollTo } from '../utils/scroll'

const VALUES = [
  { icon: Lightbulb, title: 'Design First', desc: 'Chaque projet commence par une vision esthétique claire avant une ligne de code.' },
  { icon: Clock, title: 'Délais tenus', desc: 'Nous livrons dans les temps, sans compromis sur la qualité.' },
  { icon: Users, title: 'Collaboration', desc: "Vous êtes impliqués à chaque étape — le résultat vous appartient vraiment." },
  { icon: Award, title: 'Excellence', desc: "Pas de template, pas de raccourci. Tout est conçu sur-mesure pour vous." },
]

const TEAM = [
  { name: 'Alexandre M.', role: 'Directeur Créatif', initials: 'AM' },
  { name: 'Sofia R.', role: 'Lead Developer', initials: 'SR' },
  { name: 'Thomas L.', role: 'UX Designer', initials: 'TL' },
]

const STATS_GRID = [
  { val: '120', label: 'Projets livrés', sub: 'en 8 ans' },
  { val: '98%', label: 'Satisfaction', sub: 'client' },
  { val: '48h', label: 'Délai de réponse', sub: 'garanti' },
  { val: '3×', label: 'ROI moyen', sub: 'constaté' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { isMobile, isTablet } = useBreakpoint()
  const pad = isMobile ? '80px 20px' : isTablet ? '100px 32px' : '140px 48px'

  return (
    <section id="agence" ref={ref} style={{ padding: pad, position: 'relative', overflow: 'hidden' }}>
      <div className="divider" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
      <div style={{ position: 'absolute', top: '10%', left: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(107,26,42,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* TOP ROW */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 1fr',
          gap: isMobile ? '48px' : '80px',
          marginBottom: isMobile ? '60px' : '100px',
          alignItems: 'center',
        }}>
          

          {/* RIGHT */}
          
        </div>

        {/* VALUES */}
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.3 }} style={{ marginBottom: '36px' }}>
            <span className="section-tag">Nos valeurs</span>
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