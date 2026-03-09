import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, ArrowRight, Star, Shield, Zap, Crown } from 'lucide-react'
import { useBreakpoint } from '../hooks/useBreakpoint'
import { scrollTo } from '../utils/scroll'

/* ─────────────────────────────────────────
   CARTE BANCAIRE FLOTTANTE
───────────────────────────────────────── */
function FloatingCard() {
  return (
    <motion.div
      animate={{
        y:      [0, -18, 0],
        rotateZ: [0,  2,  0],
        rotateX: [0, -3,  0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{
        perspective: '1000px',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
    >
      <motion.div
        initial={{ rotateY: -18, rotateX: 12 }}
        style={{
          width: '340px',
          height: '210px',
          borderRadius: '20px',
          position: 'relative',
          transformStyle: 'preserve-3d',
          transform: 'rotateY(-18deg) rotateX(12deg)',
          boxShadow: `
            0 40px 80px rgba(0,0,0,0.6),
            0 0 0 1px rgba(255,255,255,0.08),
            inset 0 1px 0 rgba(255,255,255,0.15)
          `,
          overflow: 'hidden',
        }}
      >
        {/* ── FOND DÉGRADÉ ── */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, #1A0508 0%, #3A0A14 40%, #6B1A2A 70%, #8B2A3E 100%)',
          borderRadius: '20px',
        }} />

        {/* ── CERCLES HOLOGRAPHIQUES ── */}
        <div style={{
          position: 'absolute',
          top: '-60px', right: '-60px',
          width: '220px', height: '220px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,169,110,0.18) 0%, transparent 65%)',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-80px', left: '-40px',
          width: '240px', height: '240px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(160,48,74,0.25) 0%, transparent 65%)',
        }} />

        {/* ── LIGNES DÉCORATIVES ── */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            opacity: 0.06,
          }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="cg" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#C9A96E" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cg)" />
        </svg>

        {/* ── CONTENU ── */}
        <div style={{
          position: 'relative',
          zIndex: 2,
          padding: '24px 28px',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}>
          {/* TOP ROW */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {/* Logo Standeer */}
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.1rem',
              fontWeight: 800,
              color: '#fff',
              letterSpacing: '-0.04em',
            }}>
              Stand<span style={{ color: '#C9A96E' }}>eer</span>
            </span>

            {/* Puce */}
            <div style={{
              width: '38px',
              height: '28px',
              borderRadius: '5px',
              background: 'linear-gradient(135deg, #C9A96E 0%, #DFC08A 50%, #B8944A 100%)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute',
                top: '50%', left: 0, right: 0,
                height: '1px',
                background: 'rgba(0,0,0,0.2)',
                transform: 'translateY(-50%)',
              }} />
              <div style={{
                position: 'absolute',
                left: '50%', top: 0, bottom: 0,
                width: '1px',
                background: 'rgba(0,0,0,0.15)',
                transform: 'translateX(-50%)',
              }} />
            </div>
          </div>

          {/* NUMÉRO */}
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1rem',
              fontWeight: 600,
              color: 'rgba(255,255,255,0.55)',
              letterSpacing: '0.22em',
              marginBottom: '16px',
            }}>
              •••• •••• •••• 2024
            </div>

            {/* BOTTOM ROW */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <div style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.55rem',
                  fontWeight: 600,
                  color: 'rgba(255,255,255,0.35)',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  marginBottom: '3px',
                }}>
                  Titulaire
                </div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: '#fff',
                  letterSpacing: '0.05em',
                }}>
                  STANDEER AGENCY
                </div>
              </div>

              {/* Logo réseau (Visa style) */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '2px' }}>
                <div style={{ display: 'flex', gap: '-8px' }}>
                  <div style={{
                    width: '32px', height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(107,26,42,0.85)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    marginRight: '-12px',
                  }} />
                  <div style={{
                    width: '32px', height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(201,169,110,0.7)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── REFLET ── */}
        <div style={{
          position: 'absolute',
          top: 0, left: '-30%',
          width: '60%', height: '100%',
          background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.04) 50%, transparent 60%)',
          borderRadius: '20px',
          pointerEvents: 'none',
        }} />
      </motion.div>

      {/* ── OMBRE PORTÉE ANIMÉE ── */}
      <motion.div
        animate={{ opacity: [0.35, 0.55, 0.35], scaleX: [1, 0.88, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '-30px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '260px',
          height: '20px',
          borderRadius: '50%',
          background: 'rgba(107,26,42,0.5)',
          filter: 'blur(16px)',
          zIndex: -1,
        }}
      />
    </motion.div>
  )
}

/* ─────────────────────────────────────────
   DONNÉES TARIFS (PDF)
───────────────────────────────────────── */
const PACKS = [
  {
    icon: Zap,
    name: 'Essential',
    tagline: 'Pour démarrer efficacement',
    price: 499,
    maintenance: 30,
    popular: false,
    features: [
      '1 à 3 pages',
      'Design simple & soigné',
      'Version mobile responsive',
      'Formulaire de contact',
    ],
    cta: 'Choisir Essential',
  },
  {
    icon: Star,
    name: 'Extra',
    tagline: 'Le choix le plus populaire',
    price: 695,
    maintenance: 50,
    popular: true,
    features: [
      '5 pages',
      'Design professionnel',
      'Formulaire de contact pro',
      'Bouton WhatsApp intégré',
    ],
    cta: 'Choisir Extra',
  },
  {
    icon: Crown,
    name: 'Premium',
    tagline: 'L\'expérience sur-mesure',
    price: 999,
    maintenance: 80,
    popular: false,
    features: [
      'Site entièrement sur mesure',
      'Prise de rendez-vous en ligne',
      'Maintenance offerte 4 mois',
      'Assistance prioritaire',
    ],
    cta: 'Choisir Premium',
  },
]

const CONDITIONS = [
  { icon: '💳', text: '50% à la commande · 50% à la livraison' },
  { icon: '⚡', text: 'Livraison en 7 à 14 jours' },
  { icon: '🛡️', text: 'Maintenance : mises à jour, sécurité & support' },
  { icon: '📋', text: 'Devis valable 30 jours' },
]

/* ─────────────────────────────────────────
   SECTION PRICING
───────────────────────────────────────── */
export default function Pricing() {
  const ref     = useRef(null)
  const inView  = useInView(ref, { once: true, margin: '-80px' })
  const { isMobile, isTablet } = useBreakpoint()
  const pad = isMobile ? '80px 20px' : isTablet ? '100px 32px' : '140px 48px'

  return (
    <section
      id="tarifs"
      ref={ref}
      style={{ padding: pad, position: 'relative', overflow: 'hidden' }}
    >
      <div className="divider" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />

      {/* BG GLOW */}
      <div style={{
        position: 'absolute',
        top: '0', left: '50%',
        transform: 'translateX(-50%)',
        width: '1000px', height: '600px',
        background: 'radial-gradient(ellipse, rgba(107,26,42,0.09) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1160px', margin: '0 auto' }}>

        {/* ── HEADER + CARTE ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr auto',
          gap: '48px',
          alignItems: 'center',
          marginBottom: isMobile ? '52px' : '80px',
        }}>
          {/* TEXTE */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              style={{ marginBottom: '20px' }}
            >
              <span className="section-tag">Nos tarifs</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: 'clamp(2rem, 4.5vw, 3.6rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                marginBottom: '16px',
                lineHeight: 1.1,
              }}
            >
              Des offres{' '}
              <span className="gradient-text">claires</span>
              <br />et transparentes.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              style={{
                fontSize: '0.95rem',
                color: 'var(--text-secondary)',
                maxWidth: '440px',
                lineHeight: 1.85,
              }}
            >
              Choisissez le pack adapté à votre projet.
              Pas de surprise, pas de frais cachés.
              Chaque site est livré clé en main.
            </motion.p>
          </div>

          {/* CARTE FLOTTANTE */}
          {!isMobile && (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '40px 20px 60px',
              }}
            >
              <FloatingCard />
            </motion.div>
          )}
        </div>

        {/* ── CARDS PACKS ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
          gap: '16px',
          marginBottom: '52px',
        }}>
          {PACKS.map((pack, i) => {
            const Icon = pack.icon
            return (
              <motion.div
                key={pack.name}
                initial={{ opacity: 0, y: 36 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.65,
                  delay: i * 0.13 + 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  position: 'relative',
                  background: pack.popular
                    ? 'linear-gradient(160deg, #1A0508 0%, #2E0912 40%, #4A1020 100%)'
                    : 'var(--dark-card)',
                  border: '1px solid',
                  borderColor: pack.popular
                    ? 'rgba(160,48,74,0.5)'
                    : 'var(--dark-border)',
                  borderRadius: 'var(--radius-2xl)',
                  padding: '36px 32px 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: pack.popular
                    ? '0 32px 80px rgba(107,26,42,0.4), inset 0 1px 0 rgba(255,255,255,0.06)'
                    : 'none',
                  transform: pack.popular && !isMobile ? 'translateY(-8px)' : 'none',
                }}
              >
                {/* BADGE POPULAIRE */}
                {pack.popular && (
                  <div style={{
                    position: 'absolute',
                    top: '-14px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'linear-gradient(90deg, var(--gold) 0%, var(--gold-light) 100%)',
                    borderRadius: 'var(--radius-full)',
                    padding: '5px 16px',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.66rem',
                    fontWeight: 700,
                    color: '#1A0508',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    boxShadow: '0 4px 20px rgba(201,169,110,0.4)',
                  }}>
                    <Star size={10} fill="#1A0508" />
                    Le plus populaire
                  </div>
                )}

                {/* ICONE */}
                <div style={{
                  width: '44px', height: '44px',
                  borderRadius: 'var(--radius-lg)',
                  background: pack.popular
                    ? 'rgba(255,255,255,0.08)'
                    : 'rgba(107,26,42,0.1)',
                  border: `1px solid ${pack.popular ? 'rgba(255,255,255,0.12)' : 'rgba(107,26,42,0.2)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                }}>
                  <Icon
                    size={20}
                    color={pack.popular ? 'var(--gold)' : 'var(--bordeaux-glow)'}
                  />
                </div>

                {/* NOM + TAGLINE */}
                <div style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: pack.popular ? 'rgba(255,255,255,0.45)' : 'var(--text-muted)',
                  marginBottom: '6px',
                }}>
                  {pack.name}
                </div>
                <div style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.82rem',
                  color: pack.popular ? 'rgba(255,255,255,0.55)' : 'var(--text-secondary)',
                  marginBottom: '24px',
                  lineHeight: 1.5,
                }}>
                  {pack.tagline}
                </div>

                {/* PRIX */}
                <div style={{ marginBottom: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                    <span style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(2.4rem, 4vw, 3.2rem)',
                      fontWeight: 800,
                      color: pack.popular ? '#fff' : 'var(--text-primary)',
                      letterSpacing: '-0.04em',
                      lineHeight: 1,
                    }}>
                      {pack.price.toLocaleString('fr-FR')} €
                    </span>
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    color: pack.popular ? 'rgba(255,255,255,0.4)' : 'var(--text-muted)',
                    marginTop: '4px',
                  }}>
                    création du site · paiement en 2×
                  </div>
                </div>

                {/* MAINTENANCE */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 14px',
                  background: pack.popular ? 'rgba(255,255,255,0.06)' : 'var(--dark-card-2)',
                  border: `1px solid ${pack.popular ? 'rgba(255,255,255,0.08)' : 'var(--dark-border)'}`,
                  borderRadius: 'var(--radius-md)',
                  marginTop: '14px',
                  marginBottom: '28px',
                }}>
                  <Shield
                    size={14}
                    color={pack.popular ? 'var(--gold)' : 'var(--bordeaux-glow)'}
                    style={{ flexShrink: 0 }}
                  />
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.78rem',
                    color: pack.popular ? 'rgba(255,255,255,0.65)' : 'var(--text-secondary)',
                    fontWeight: 500,
                  }}>
                    Maintenance :{' '}
                    <strong style={{ color: pack.popular ? '#fff' : 'var(--text-primary)' }}>
                      {pack.maintenance} €/mois
                    </strong>
                  </span>
                </div>

                {/* SÉPARATEUR */}
                <div style={{
                  height: '1px',
                  background: pack.popular
                    ? 'rgba(255,255,255,0.08)'
                    : 'var(--dark-border)',
                  marginBottom: '24px',
                }} />

                {/* FEATURES */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  flex: 1,
                  marginBottom: '32px',
                }}>
                  {pack.features.map((f) => (
                    <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <div style={{
                        width: '20px', height: '20px',
                        borderRadius: 'var(--radius-sm)',
                        background: pack.popular
                          ? 'rgba(201,169,110,0.15)'
                          : 'rgba(107,26,42,0.1)',
                        border: `1px solid ${pack.popular ? 'rgba(201,169,110,0.3)' : 'rgba(107,26,42,0.25)'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: '1px',
                      }}>
                        <Check
                          size={11}
                          color={pack.popular ? 'var(--gold)' : 'var(--bordeaux-glow)'}
                        />
                      </div>
                      <span style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.88rem',
                        color: pack.popular ? 'rgba(255,255,255,0.8)' : 'var(--text-secondary)',
                        lineHeight: 1.5,
                      }}>
                        {f}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                {pack.popular ? (
                  <button
                    onClick={() => scrollTo('contact')}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      width: '100%',
                      padding: '15px',
                      background: 'linear-gradient(90deg, var(--gold) 0%, var(--gold-light) 100%)',
                      color: '#1A0508',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      border: 'none',
                      borderRadius: 'var(--radius-md)',
                      letterSpacing: '0.03em',
                      boxShadow: '0 8px 32px rgba(201,169,110,0.35)',
                      transition: 'opacity 0.2s, transform 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '0.9'
                      e.currentTarget.style.transform = 'translateY(-1px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '1'
                      e.currentTarget.style.transform = 'translateY(0)'
                    }}
                  >
                    <span>{pack.cta}</span>
                    <ArrowRight size={15} />
                  </button>
                ) : (
                  <button
                    onClick={() => scrollTo('contact')}
                    className="btn-outline"
                    style={{ justifyContent: 'center', width: '100%', padding: '14px' }}
                  >
                    <span>{pack.cta}</span>
                    <ArrowRight size={15} />
                  </button>
                )}
              </motion.div>
            )
          })}
        </div>

        {/* ── CONDITIONS ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          style={{
            background: 'var(--dark-card)',
            border: '1px solid var(--dark-border)',
            borderRadius: 'var(--radius-xl)',
            padding: isMobile ? '24px 20px' : '28px 40px',
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)',
            gap: '20px',
          }}
        >
          {CONDITIONS.map((c) => (
            <div key={c.text} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <span style={{ fontSize: '1rem', flexShrink: 0, marginTop: '1px' }}>{c.icon}</span>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.78rem',
                color: 'var(--text-secondary)',
                fontWeight: 500,
                lineHeight: 1.55,
              }}>
                {c.text}
              </span>
            </div>
          ))}
        </motion.div>

        {/* ── NOTE DEVIS ── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
          style={{
            textAlign: 'center',
            marginTop: '24px',
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
          }}
        >
          Un devis personnalisé est disponible sur demande pour tout projet sur-mesure.{' '}
          <button
            onClick={() => scrollTo('contact')}
            style={{
              background: 'none',
              border: 'none',
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              color: 'var(--bordeaux-glow)',
              fontWeight: 600,
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
            }}
          >
            Nous contacter
          </button>
        </motion.p>

      </div>
    </section>
  )
}