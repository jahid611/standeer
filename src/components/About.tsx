import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Award, Clock, Users, Lightbulb } from 'lucide-react'

const VALUES = [
  {
    icon: Lightbulb,
    title: 'Design First',
    desc: 'Chaque projet commence par une vision esthétique claire avant une ligne de code.',
  },
  {
    icon: Clock,
    title: 'Délais tenus',
    desc: 'Nous livrons dans les temps, sans compromis sur la qualité.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    desc: 'Vous êtes impliqués à chaque étape — le résultat vous appartient vraiment.',
  },
  {
    icon: Award,
    title: 'Excellence',
    desc: 'Pas de template, pas de raccourci. Tout est conçu sur-mesure pour vous.',
  },
]

const TEAM = [
  { name: 'Alexandre M.', role: 'Directeur Créatif', initials: 'AM' },
  { name: 'Sofia R.', role: 'Lead Developer', initials: 'SR' },
  { name: 'Thomas L.', role: 'UX Designer', initials: 'TL' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="agence"
      ref={ref}
      style={{
        padding: '140px 48px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* TOP DIVIDER */}
      <div className="divider" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />

      {/* BG GLOW */}
      <div style={{
        position: 'absolute', top: '10%', left: '-10%',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(107,26,42,0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* TOP ROW */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          marginBottom: '100px',
          alignItems: 'center',
        }}>
          {/* LEFT */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              style={{ marginBottom: '20px' }}
            >
              <span className="section-tag">L'agence</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                marginBottom: '28px',
              }}
            >
              On crée des sites web qui
              <span className="gradient-text"> font la différence.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
              style={{
                fontSize: '1rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.85,
                marginBottom: '20px',
              }}
            >
              Fondée à Paris, Standeer est une agence digitale boutique qui refuse
              le travail en série. Chaque client bénéficie d'une attention totale
              et d'une solution pensée uniquement pour lui.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
              style={{
                fontSize: '1rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.85,
                marginBottom: '40px',
              }}
            >
              Nous combinons expertise technique et sensibilité design pour livrer
              des produits web qui non seulement séduisent visuellement,
              mais qui performent vraiment.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <button className="btn-primary">
                <span>Notre approche</span>
                <ArrowRight size={15} />
              </button>
            </motion.div>
          </div>

          {/* RIGHT — TEAM CARDS */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            {/* BIG STAT CARD */}
            <div
              className="card"
              style={{
                padding: '36px',
                background: 'linear-gradient(135deg, var(--dark-card) 0%, rgba(107,26,42,0.08) 100%)',
                borderRadius: 'var(--radius-2xl)',
              }}
            >
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '32px',
              }}>
                {[
                  { val: '120+', label: 'Projets livrés', sub: 'en 8 ans' },
                  { val: '98%', label: 'Taux de satisfaction', sub: 'client' },
                  { val: '48h', label: 'Délai de réponse', sub: 'garanti' },
                  { val: '3×', label: 'ROI moyen', sub: 'constaté' },
                ].map(s => (
                  <div key={s.val}>
                    <div style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2.2rem',
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      letterSpacing: '-0.04em',
                      lineHeight: 1,
                    }}>
                      {s.val}
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.78rem',
                      color: 'var(--text-secondary)',
                      marginTop: '4px',
                      fontWeight: 500,
                    }}>
                      {s.label}
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.68rem',
                      color: 'var(--text-muted)',
                      marginTop: '2px',
                    }}>
                      {s.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* TEAM MINI CARDS */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
              {TEAM.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="card"
                  style={{
                    padding: '20px 16px',
                    textAlign: 'center',
                    borderRadius: 'var(--radius-xl)',
                  }}
                >
                  <div style={{
                    width: '48px', height: '48px',
                    borderRadius: 'var(--radius-lg)',
                    background: 'linear-gradient(135deg, var(--bordeaux) 0%, var(--bordeaux-glow) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 12px',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.85rem',
                    fontWeight: 800,
                    color: '#fff',
                  }}>
                    {member.initials}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.01em',
                    marginBottom: '4px',
                  }}>
                    {member.name}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.68rem',
                    color: 'var(--text-muted)',
                    fontWeight: 500,
                  }}>
                    {member.role}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* VALUES */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{ marginBottom: '40px' }}
          >
            <span className="section-tag">Nos valeurs</span>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px',
          }}>
            {VALUES.map((v, i) => {
              const Icon = v.icon
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="card"
                  style={{
                    padding: '28px',
                    borderRadius: 'var(--radius-xl)',
                  }}
                >
                  <div style={{
                    width: '40px', height: '40px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(107,26,42,0.1)',
                    border: '1px solid rgba(107,26,42,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '20px',
                  }}>
                    <Icon size={18} color="var(--bordeaux-glow)" />
                  </div>
                  <h4 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.02em',
                    marginBottom: '10px',
                  }}>
                    {v.title}
                  </h4>
                  <p style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.75,
                  }}>
                    {v.desc}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}