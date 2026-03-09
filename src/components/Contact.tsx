import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react'

const BUDGETS = ['< 2 000 €', '2 000 – 5 000 €', '5 000 – 10 000 €', '10 000 €+']
const SERVICES_LIST = ['Site Vitrine', 'E-commerce', 'Application Web', 'Refonte', 'UI/UX Design']

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [form, setForm] = useState({
    name: '', email: '', company: '', message: '', budget: '', service: '',
  })
  const [sent, setSent] = useState(false)

  const handleSubmit = () => {
    if (!form.name || !form.email) return
    setSent(true)
  }

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: '140px 48px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="divider" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />

      {/* BG */}
      <div style={{
        position: 'absolute', bottom: '-100px', right: '-100px',
        width: '700px', height: '700px',
        background: 'radial-gradient(circle, rgba(107,26,42,0.12) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.4fr',
          gap: '80px',
          alignItems: 'start',
        }}>

          {/* LEFT */}
          <div style={{ position: 'sticky', top: '120px' }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              style={{ marginBottom: '20px' }}
            >
              <span className="section-tag">Parlons-nous</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 3.2rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                marginBottom: '24px',
              }}
            >
              Démarrons votre
              <span className="gradient-text"> projet ensemble.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                fontSize: '0.95rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.85,
                marginBottom: '48px',
              }}
            >
              Décrivez-nous votre projet en quelques mots.
              Nous vous répondons sous 48h avec une première analyse gratuite.
            </motion.p>

            {/* INFOS */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              {[
                { icon: Mail, label: 'Email', value: 'santadeer.pro@gmail.com' },
                { icon: Phone, label: 'Téléphone', value: '+33 6  25 46 93 08' },
                { icon: MapPin, label: 'Adresse', value: 'Paris, France' },
              ].map((info) => {
                const Icon = info.icon
                return (
                  <div
                    key={info.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '16px 20px',
                      background: 'var(--dark-card)',
                      border: '1px solid var(--dark-border)',
                      borderRadius: 'var(--radius-lg)',
                    }}
                  >
                    <div style={{
                      width: '36px', height: '36px',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(107,26,42,0.1)',
                      border: '1px solid rgba(107,26,42,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={16} color="var(--bordeaux-glow)" />
                    </div>
                    <div>
                      <div style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        color: 'var(--text-muted)',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: '2px',
                      }}>
                        {info.label}
                      </div>
                      <div style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.88rem',
                        fontWeight: 500,
                        color: 'var(--text-primary)',
                      }}>
                        {info.value}
                      </div>
                    </div>
                  </div>
                )
              })}
            </motion.div>
          </div>

          {/* RIGHT — FORM */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  background: 'var(--dark-card)',
                  border: '1px solid rgba(107,26,42,0.3)',
                  borderRadius: 'var(--radius-2xl)',
                  padding: '80px 48px',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '16px',
                }}
              >
                <div style={{
                  width: '64px', height: '64px',
                  borderRadius: 'var(--radius-full)',
                  background: 'rgba(107,26,42,0.15)',
                  border: '1px solid rgba(107,26,42,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '8px',
                }}>
                  <CheckCircle2 size={28} color="var(--bordeaux-glow)" />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.8rem',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: 'var(--text-primary)',
                }}>
                  Message envoyé !
                </h3>
                <p style={{
                  fontSize: '0.95rem',
                  color: 'var(--text-secondary)',
                  maxWidth: '320px',
                  lineHeight: 1.75,
                }}>
                  Merci {form.name}. Nous vous répondrons sous 48h avec une analyse personnalisée.
                </p>
              </motion.div>
            ) : (
              <div style={{
                background: 'var(--dark-card)',
                border: '1px solid var(--dark-border)',
                borderRadius: 'var(--radius-2xl)',
                padding: '48px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              }}>
                {/* ROW 1 */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <FormField
                    label="Nom complet"
                    placeholder="Jean Dupont"
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                  />
                  <FormField
                    label="Email"
                    placeholder="jean@company.com"
                    type="email"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                  />
                </div>

                {/* ROW 2 */}
                <FormField
                  label="Entreprise (optionnel)"
                  placeholder="Nom de votre société"
                  value={form.company}
                  onChange={(v) => setForm({ ...form, company: v })}
                />

                {/* SERVICE SELECTOR */}
                <div>
                  <label style={labelStyle}>Type de projet</label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
                    {SERVICES_LIST.map((s) => (
                      <button
                        key={s}
                        onClick={() => setForm({ ...form, service: s })}
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          padding: '7px 16px',
                          borderRadius: 'var(--radius-full)',
                          border: '1px solid',
                          borderColor: form.service === s ? 'var(--bordeaux-glow)' : 'var(--dark-border)',
                          background: form.service === s ? 'rgba(160,48,74,0.12)' : 'transparent',
                          color: form.service === s ? 'var(--text-primary)' : 'var(--text-muted)',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* BUDGET SELECTOR */}
                <div>
                  <label style={labelStyle}>Budget estimé</label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
                    {BUDGETS.map((b) => (
                      <button
                        key={b}
                        onClick={() => setForm({ ...form, budget: b })}
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          padding: '7px 16px',
                          borderRadius: 'var(--radius-full)',
                          border: '1px solid',
                          borderColor: form.budget === b ? 'var(--bordeaux-glow)' : 'var(--dark-border)',
                          background: form.budget === b ? 'rgba(160,48,74,0.12)' : 'transparent',
                          color: form.budget === b ? 'var(--text-primary)' : 'var(--text-muted)',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* MESSAGE */}
                <div>
                  <label style={labelStyle}>Votre projet</label>
                  <textarea
                    placeholder="Décrivez votre projet, vos objectifs, vos délais..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    style={{
                      ...inputStyle,
                      resize: 'none',
                      marginTop: '10px',
                      fontFamily: 'var(--font-body)',
                    }}
                  />
                </div>

                {/* SUBMIT */}
                <button
                  className="btn-primary"
                  onClick={handleSubmit}
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    padding: '16px',
                    fontSize: '0.88rem',
                    borderRadius: 'var(--radius-lg)',
                    marginTop: '4px',
                  }}
                >
                  <span>Envoyer le projet</span>
                  <ArrowRight size={16} />
                </button>

                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  textAlign: 'center',
                  lineHeight: 1.6,
                }}>
                  Réponse garantie sous 48h · Premier audit offert · Sans engagement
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
  fontSize: '0.75rem',
  fontWeight: 600,
  color: 'var(--text-muted)',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  display: 'block',
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'var(--dark-card-2)',
  border: '1px solid var(--dark-border)',
  borderRadius: 'var(--radius-md)',
  padding: '12px 16px',
  color: 'var(--text-primary)',
  fontSize: '0.9rem',
  outline: 'none',
  transition: 'border-color 0.2s',
  display: 'block',
}

function FormField({
  label, placeholder, value, onChange, type = 'text',
}: {
  label: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  type?: string
}) {
  const [focused, setFocused] = useState(false)

  return (
    <div>
      <label style={{ ...labelStyle, marginBottom: '10px' }}>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          ...inputStyle,
          borderColor: focused ? 'var(--bordeaux-glow)' : 'var(--dark-border)',
          marginTop: '10px',
        }}
      />
    </div>
  )
}