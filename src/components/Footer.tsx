import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Twitter } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  const LINKS = {
    [t('nav.services')]: [t('footer.links.services.1'), t('footer.links.services.2'), t('footer.links.services.3'), t('footer.links.services.4'), t('footer.links.services.5')],
    [t('nav.agency')]: [t('footer.links.agency.1'), t('footer.links.agency.2'), t('footer.links.agency.3'), t('footer.links.agency.4'), t('footer.links.agency.5')],
    Contact: ['hello@standeer.fr', '+33 1 23 45 67 89', 'Paris, France'],
  }

  return (
    <footer style={{
      position: 'relative',
      borderTop: '1px solid var(--dark-border)',
      padding: '80px 48px 40px',
      overflow: 'hidden',
    }}>
      {/* BG GLOW */}
      <div style={{
        position: 'absolute', bottom: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: '800px', height: '300px',
        background: 'radial-gradient(ellipse, rgba(107,26,42,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* TOP */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.6fr 1fr 1fr 1fr',
          gap: '64px',
          marginBottom: '72px',
        }}>
          {/* BRAND */}
          <div>
            <div style={{ marginBottom: '20px' }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2rem',
                fontWeight: 800,
                color: 'var(--text-primary)',
                letterSpacing: '-0.04em',
                display: 'block',
                lineHeight: 1,
              }}>
                Stand<span style={{ color: 'var(--bordeaux-glow)' }}>eer</span>
              </span>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.55rem',
                fontWeight: 600,
                letterSpacing: '0.28em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
              }}>
                {t('nav.agency_web')}
              </span>
            </div>

            <p style={{
              fontSize: '0.88rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.8,
              maxWidth: '260px',
              marginBottom: '28px',
            }}>
              {t('footer.desc')}
            </p>

            {/* SOCIAL */}
            <div style={{ display: 'flex', gap: '10px' }}>
              {[
                { icon: Linkedin, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Github, href: '#' },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  style={{
                    width: '38px', height: '38px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--dark-card)',
                    border: '1px solid var(--dark-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-muted)',
                    transition: 'all 0.2s ease',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget
                    el.style.borderColor = 'var(--bordeaux-light)'
                    el.style.color = 'var(--text-primary)'
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget
                    el.style.borderColor = 'var(--dark-border)'
                    el.style.color = 'var(--text-muted)'
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* LINK COLUMNS */}
          {Object.entries(LINKS).map(([category, items]) => (
            <div key={category}>
              <h4 style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.72rem',
                fontWeight: 700,
                color: 'var(--text-muted)',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginBottom: '20px',
              }}>
                {category}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', padding: 0, margin: 0 }}>
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.88rem',
                        color: 'var(--text-secondary)',
                        textDecoration: 'none',
                        transition: 'color 0.2s',
                        fontWeight: 400,
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)' }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)' }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA BANNER */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: 'linear-gradient(135deg, var(--dark-card) 0%, rgba(107,26,42,0.1) 100%)',
            border: '1px solid rgba(107,26,42,0.2)',
            borderRadius: 'var(--radius-2xl)',
            padding: '48px 56px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '32px',
            marginBottom: '56px',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
              marginBottom: '8px',
            }}>
              {t('footer.cta.title')}
            </h3>
            <p style={{
              fontSize: '0.92rem',
              color: 'var(--text-secondary)',
            }}>
              {t('footer.cta.desc')}
            </p>
          </div>
          <button
            className="btn-primary"
            style={{ padding: '14px 32px', fontSize: '0.88rem', flexShrink: 0, cursor: 'pointer' }}
          >
            <span>{t('footer.cta.btn')}</span>
            <ArrowUpRight size={16} />
          </button>
        </motion.div>

        {/* BOTTOM BAR */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '28px',
          borderTop: '1px solid var(--dark-border)',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
          }}>
            {t('footer.bottom.rights')}
          </span>
          <div style={{ display: 'flex', gap: '24px' }}>
            {[t('footer.bottom.links.1'), t('footer.bottom.links.2'), t('footer.bottom.links.3')].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-secondary)' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)' }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}