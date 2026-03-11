import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { useBreakpoint } from '../hooks/useBreakpoint'

interface ContactProps {
  selectedOffer: string
  setSelectedOffer: (v: string) => void
}

export default function Contact({ selectedOffer, setSelectedOffer }: ContactProps) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { isMobile, isTablet } = useBreakpoint()
  const { t } = useLanguage()

  const OFFERS = ['Essential', 'Extra', 'Premium', t('contact.offers.custom')]

  const OFFER_DETAILS: Record<string, { price: string; color: string }> = {
    'Essential':           { price: '499 €',    color: 'var(--text-secondary)' },
    'Extra':               { price: '695 €',    color: 'var(--bordeaux-glow)' },
    'Premium':             { price: '999 €',    color: 'var(--gold)' },
    [t('contact.offers.custom')]: { price: t('contact.offers.quote'), color: 'var(--text-muted)' },
  }

  const SERVICES_LIST = [
    t('contact.service.1'), 
    t('contact.service.2'), 
    t('contact.service.3'), 
    t('contact.service.4'), 
    t('contact.service.5')
  ]

  const INFOS = [
    { icon: Mail,   label: t('contact.info.1.label'),   value: 'standeer.pro@gmail.com' },
    { icon: Phone,  label: t('contact.info.2.label'),   value: '+33 1 23 45 67 89' },
    { icon: MapPin, label: t('contact.info.3.label'),   value: 'Paris, France' },
  ]

  const pad = isMobile ? '80px 20px' : isTablet ? '100px 32px' : '140px 48px'

  const [form, setForm] = useState({ name: '', email: '', company: '', message: '', service: '' })
  const [sent, setSent] = useState(false)

  const offerRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (selectedOffer && offerRef.current) {
      setTimeout(() => {
        offerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 300)
    }
  }, [selectedOffer])

  const handleSubmit = () => {
    if (!form.name || !form.email || !selectedOffer) return
    setSent(true)
  }

  return (
    <section id="contact" ref={ref} style={{ padding: pad, position: 'relative', overflow: 'hidden' }}>
      <div className="divider" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
      <div style={{ position: 'absolute', bottom: '-100px', right: '-100px', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(107,26,42,0.12) 0%, transparent 65%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 1.4fr', gap: isMobile ? '48px' : '80px', alignItems: 'start' }}>

          {/* GAUCHE */}
          <div style={{ position: isMobile ? 'static' : 'sticky', top: '120px' }}>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} style={{ marginBottom: '20px' }}>
              <span className="section-tag">{t('contact.tag')}</span>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: '20px' }}>
              {t('contact.title1')}
              <span className="gradient-text"> {t('contact.title2')}</span>
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }} style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: '36px' }}>
              {t('contact.desc')}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {INFOS.map((info) => {
                const Icon = info.icon
                return (
                  <div key={info.label} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 18px', background: 'var(--dark-card)', border: '1px solid var(--dark-border)', borderRadius: 'var(--radius-lg)' }}>
                    <div style={{ width: '34px', height: '34px', borderRadius: 'var(--radius-md)', background: 'rgba(107,26,42,0.1)', border: '1px solid rgba(107,26,42,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={15} color="var(--bordeaux-glow)" />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '2px' }}>{info.label}</div>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.86rem', fontWeight: 500, color: 'var(--text-primary)' }}>{info.value}</div>
                    </div>
                  </div>
                )
              })}
            </motion.div>
          </div>

          {/* DROITE — FORMULAIRE */}
          <motion.div
            initial={{ opacity: 0, x: isMobile ? 0 : 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ background: 'var(--dark-card)', border: '1px solid rgba(107,26,42,0.3)', borderRadius: 'var(--radius-2xl)', padding: isMobile ? '48px 24px' : '72px 48px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}
              >
                <div style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-full)', background: 'rgba(107,26,42,0.15)', border: '1px solid rgba(107,26,42,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CheckCircle2 size={26} color="var(--bordeaux-glow)" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, letterSpacing: '-0.03em' }}>{t('contact.success.title')}</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', maxWidth: '300px', lineHeight: 1.75 }}>
                  {t('contact.success.desc1')} <strong>{form.name}</strong>{t('contact.success.desc2')}{' '}
                  <strong style={{ color: 'var(--text-primary)' }}>{selectedOffer}</strong>.
                </p>
              </motion.div>
            ) : (
              <div style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', borderRadius: 'var(--radius-2xl)', padding: isMobile ? '28px 20px' : '44px 40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

                {/* NOM + EMAIL */}
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '14px' }}>
                  <FormField label={t('contact.form.name')} placeholder={t('contact.form.name.ph')} value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                  <FormField label="Email *" placeholder="jean@company.com" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                </div>

                {/* ENTREPRISE */}
                <FormField label={t('contact.form.company')} placeholder={t('contact.form.company.ph')} value={form.company} onChange={(v) => setForm({ ...form, company: v })} />

                {/* TYPE DE PROJET */}
                <div>
                  <label style={labelStyle}>{t('contact.form.type')}</label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
                    {SERVICES_LIST.map((s) => (
                      <button key={s} onClick={() => setForm({ ...form, service: s })} style={{ fontFamily: 'var(--font-body)', fontSize: '0.76rem', fontWeight: 600, padding: '6px 14px', borderRadius: 'var(--radius-full)', border: '1px solid', borderColor: form.service === s ? 'var(--bordeaux-glow)' : 'var(--dark-border)', background: form.service === s ? 'rgba(160,48,74,0.12)' : 'transparent', color: form.service === s ? 'var(--text-primary)' : 'var(--text-muted)', transition: 'all 0.2s ease', cursor: 'pointer' }}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* OFFRE CHOISIE */}
                <div ref={offerRef}>
                  <label style={labelStyle}>{t('contact.form.offer')}</label>
                  {!selectedOffer && (
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', color: 'var(--bordeaux-glow)', marginTop: '6px', marginBottom: '2px' }}>
                      {t('contact.form.offer.alert')}
                    </p>
                  )}
                  <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)', gap: '10px', marginTop: '10px' }}>
                    {OFFERS.map((offer) => {
                      const isSelected = selectedOffer === offer
                      const detail = OFFER_DETAILS[offer]
                      return (
                        <button
                          key={offer}
                          onClick={() => setSelectedOffer(offer)}
                          style={{
                            fontFamily: 'var(--font-body)',
                            padding: '12px 8px',
                            borderRadius: 'var(--radius-lg)',
                            border: '1px solid',
                            borderColor: isSelected ? 'var(--bordeaux-glow)' : 'var(--dark-border)',
                            background: isSelected ? 'rgba(160,48,74,0.1)' : 'var(--dark-card-2)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '5px',
                            transition: 'all 0.2s ease',
                            position: 'relative',
                            overflow: 'hidden',
                            cursor: 'pointer'
                          }}
                        >
                          {isSelected && (
                            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'var(--bordeaux-glow)' }} />
                          )}
                          <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.82rem', fontWeight: 700, color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                            {offer}
                          </span>
                          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', fontWeight: 600, color: isSelected ? detail.color : 'var(--text-muted)' }}>
                            {detail.price}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* MESSAGE */}
                <div>
                  <label style={{ ...labelStyle, display: 'block', marginBottom: '8px' }}>{t('contact.form.message')}</label>
                  <textarea
                    placeholder={t('contact.form.message.ph')}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                  />
                </div>

                {/* SUBMIT */}
                <button
                  className="btn-primary"
                  onClick={handleSubmit}
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    padding: '15px',
                    fontSize: '0.88rem',
                    borderRadius: 'var(--radius-lg)',
                    opacity: !form.name || !form.email || !selectedOffer ? 0.45 : 1,
                    transition: 'opacity 0.2s',
                    cursor: !form.name || !form.email || !selectedOffer ? 'not-allowed' : 'pointer',
                  }}
                >
                  <span>{t('contact.form.btn')}</span>
                  <ArrowRight size={16} />
                </button>

                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.6 }}>
                  {t('contact.form.footer')}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

const labelStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontSize: '0.72rem',
  fontWeight: 600,
  color: 'var(--text-muted)',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
}

function FormField({ label, placeholder, value, onChange, type = 'text' }: {
  label: string; placeholder: string; value: string
  onChange: (v: string) => void; type?: string
}) {
  return (
    <div>
      <label style={{ ...labelStyle, display: 'block', marginBottom: '8px' }}>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}