import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, MousePointer2 } from 'lucide-react'
import { useBreakpoint } from '../hooks/useBreakpoint'
import { scrollTo } from '../utils/scroll'

const STATS = [
  { value: '120+', label: 'Projets livrés' },
  { value: '98%',  label: 'Clients satisfaits' },
  { value: '8 ans', label: "D'expertise" },
]

function hexAlpha(hex: string, a: number) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${a})`
}

/* ─────────────────────────────────────────────
   SNAKE CANVAS
───────────────────────────────────────────── */
function SnakeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })!
    const DPR = Math.min(window.devicePixelRatio, 1.5)

    const resize = () => {
      canvas.width  = canvas.offsetWidth  * DPR
      canvas.height = canvas.offsetHeight * DPR
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
    }
    resize()

    const SNAKES = [
      { offset: 0,   speed: 0.000005,  ampR: 0.38, freq: 0.65, thick: 5.5, alpha: 0.78, color: '#A0304A' },
      { offset: 2.3, speed: 0.0000035, ampR: 0.30, freq: 0.5,  thick: 2.2, alpha: 0.38, color: '#C9A96E' },
      { offset: 4.8, speed: 0.000007,  ampR: 0.44, freq: 0.82, thick: 1.2, alpha: 0.2,  color: '#8B2A3E' },
    ]
    const SEG = 100
    let t = 0, raf: number, last = 0
    const INTERVAL = 1000 / 24

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw)
      if (now - last < INTERVAL) return
      last = now
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)

      SNAKES.forEach((s) => {
        const amp = h * s.ampR
        const xs: number[] = [], ys: number[] = []
        for (let i = 0; i <= SEG; i++) {
          const prog  = i / SEG
          const x     = -w * 0.02 + prog * w * 1.04
          const angle = prog * Math.PI * s.freq * 2 + t * s.speed * 6000 + s.offset
          const y     = h * 0.5
            + Math.sin(angle) * amp
            + Math.sin(angle * 0.38 + t * s.speed * 1600 + s.offset) * amp * 0.42
            + Math.sin(angle * 0.16 + t * s.speed * 700) * amp * 0.18
          xs.push(x); ys.push(y)
        }
        const grad = ctx.createLinearGradient(0, 0, w, 0)
        grad.addColorStop(0,    hexAlpha(s.color, 0))
        grad.addColorStop(0.15, hexAlpha(s.color, s.alpha))
        grad.addColorStop(0.85, hexAlpha(s.color, s.alpha))
        grad.addColorStop(1,    hexAlpha(s.color, 0))
        ctx.beginPath()
        xs.forEach((x, i) => i === 0 ? ctx.moveTo(x, ys[i]) : ctx.lineTo(x, ys[i]))
        ctx.strokeStyle = grad
        ctx.lineWidth   = s.thick
        ctx.lineCap = ctx.lineJoin = 'round'
        ctx.stroke()

        if (s.thick > 5) {
          const halo = ctx.createLinearGradient(0, 0, w, 0)
          halo.addColorStop(0,    hexAlpha(s.color, 0))
          halo.addColorStop(0.15, hexAlpha(s.color, 0.07))
          halo.addColorStop(0.85, hexAlpha(s.color, 0.07))
          halo.addColorStop(1,    hexAlpha(s.color, 0))
          ctx.beginPath()
          xs.forEach((x, i) => i === 0 ? ctx.moveTo(x, ys[i]) : ctx.lineTo(x, ys[i]))
          ctx.strokeStyle = halo
          ctx.lineWidth   = s.thick * 6
          ctx.stroke()
        }
      })
      t++
    }
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
}

/* ─────────────────────────────────────────────
   MACBOOK MOCKUP
───────────────────────────────────────────── */
function MacbookMockup() {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>

      {/* ── ÉCRAN ── */}
      <div style={{
        width: '100%',
        background: 'linear-gradient(160deg, #2A2A2C 0%, #1C1C1E 60%, #141416 100%)',
        borderRadius: '14px 14px 0 0',
        padding: '10px 10px 0 10px',
        boxShadow: `
          0 -1px 0 rgba(255,255,255,0.12),
          inset 0 1px 0 rgba(255,255,255,0.06),
          0 40px 80px rgba(0,0,0,0.8),
          0 0 0 1px rgba(0,0,0,0.6)
        `,
        position: 'relative',
      }}>

        {/* Barre top avec caméra */}
        <div style={{
          height: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '2px',
        }}>
          {/* Caméra */}
          <div style={{
            width: '6px', height: '6px',
            borderRadius: '50%',
            background: '#2A2A2C',
            border: '1px solid rgba(255,255,255,0.08)',
            position: 'relative',
          }}>
            <div style={{
              position: 'absolute',
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '3px', height: '3px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.12)',
            }} />
          </div>
        </div>

        {/* Barre d'adresse du navigateur */}
        <div style={{
          background: '#1A1A1C',
          borderRadius: '8px 8px 0 0',
          padding: '8px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}>
          {/* Boutons traffic light */}
          <div style={{ display: 'flex', gap: '5px', flexShrink: 0 }}>
            {['#FF5F57', '#FFBD2E', '#28C840'].map((c, i) => (
              <div key={i} style={{
                width: '10px', height: '10px',
                borderRadius: '50%',
                background: c,
                boxShadow: `0 0 4px ${c}60`,
              }} />
            ))}
          </div>

          {/* Barre URL */}
          <div style={{
            flex: 1,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '5px',
            padding: '3px 10px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            {/* Cadenas */}
            <svg width="9" height="10" viewBox="0 0 9 10" fill="none">
              <rect x="1" y="4" width="7" height="6" rx="1" fill="rgba(255,255,255,0.3)" />
              <path d="M2.5 4V3a2 2 0 014 0v1" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />
            </svg>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.58rem',
              color: 'rgba(255,255,255,0.4)',
              letterSpacing: '0.01em',
            }}>
              stripe.com/fr
            </span>
          </div>
        </div>

        {/* IFRAME - site web réel */}
        <div style={{
          width: '100%',
          height: '340px',
          overflow: 'hidden',
          position: 'relative',
          background: '#fff',
        }}>
          <iframe
            src="https://stripe.com/fr"
            style={{
              width: '180%',
              height: '180%',
              border: 'none',
              transform: 'scale(0.556)',
              transformOrigin: 'top left',
              pointerEvents: 'auto',
            }}
            title="Stripe"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms"
          />

          {/* Fallback si iframe bloqué */}
          <noscript>
            <div style={{
              position: 'absolute', inset: 0,
              background: '#0A2540',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                stripe.com
              </span>
            </div>
          </noscript>
        </div>
      </div>

      {/* ── CHARNIÈRE ── */}
      <div style={{
        width: '100%',
        height: '5px',
        background: 'linear-gradient(180deg, #111113 0%, #2A2A2C 100%)',
        position: 'relative',
        zIndex: 2,
      }}>
        <div style={{
          position: 'absolute',
          left: '50%', top: '50%',
          transform: 'translate(-50%, -50%)',
          width: '60px', height: '2px',
          background: 'rgba(255,255,255,0.06)',
          borderRadius: '1px',
        }} />
      </div>

      {/* ── BASE / CLAVIER ── */}
      <div style={{
        width: '100%',
        background: 'linear-gradient(180deg, #2C2C2E 0%, #232325 40%, #1C1C1E 100%)',
        borderRadius: '0 0 12px 12px',
        padding: '10px 16px 14px',
        boxShadow: '0 8px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.07)',
        position: 'relative',
      }}>

        {/* Touches clavier simulées */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: '2px',
          marginBottom: '6px',
          opacity: 0.35,
        }}>
          {Array.from({ length: 48 }).map((_, i) => (
            <div key={i} style={{
              height: '5px',
              background: 'rgba(255,255,255,0.15)',
              borderRadius: '1px',
              boxShadow: 'inset 0 -1px 0 rgba(0,0,0,0.3)',
            }} />
          ))}
        </div>

        {/* Trackpad */}
        <div style={{
          width: '38%',
          height: '24px',
          margin: '4px auto 0',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '6px',
        }} />
      </div>

      {/* ── PIED ── */}
      <div style={{
        width: '90%',
        height: '4px',
        background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.4) 20%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.4) 80%, transparent)',
        borderRadius: '0 0 8px 8px',
        filter: 'blur(3px)',
        marginTop: '-2px',
      }} />
    </div>
  )
}

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
export default function Hero() {
  const { isMobile, isTablet } = useBreakpoint()

  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: isMobile
        ? '100px 20px 60px'
        : isTablet
        ? '120px 32px 80px'
        : '0 48px',
      overflow: 'hidden',
    }}>

      {/* COUCHE 0 — serpents */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, willChange: 'transform' }}>
        <SnakeCanvas />
      </div>

      {/* COUCHE 1 — voile */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 75% 65% at 28% 50%, rgba(8,8,8,0.25) 0%, rgba(8,8,8,0.82) 100%)',
      }} />

      {/* COUCHE 2 — grille */}
      <svg style={{ position: 'absolute', inset: 0, zIndex: 1, opacity: 0.03, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <defs>
          <pattern id="hg" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#A0304A" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hg)" />
      </svg>

      {/* COUCHE 3 — orbes */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.1, 0.18, 0.1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', top: '20%', right: '10%',
          width: '300px', height: '300px', borderRadius: '50%',
          background: 'var(--bordeaux)', filter: 'blur(80px)',
          zIndex: 1, pointerEvents: 'none',
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.05, 0.12, 0.05] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        style={{
          position: 'absolute', bottom: '15%', left: '5%',
          width: '240px', height: '240px', borderRadius: '50%',
          background: 'var(--gold)', filter: 'blur(100px)',
          zIndex: 1, pointerEvents: 'none',
        }}
      />

      {/* ── LAYOUT PRINCIPAL ── */}
      <div style={{
        position: 'relative',
        zIndex: 3,
        display: 'flex',
        flexDirection: isMobile || isTablet ? 'column' : 'row',
        alignItems: 'center',
        gap: isMobile ? '52px' : isTablet ? '48px' : '64px',
        width: '100%',
        maxWidth: '1300px',
      }}>

        {/* ── GAUCHE : TEXTE ── */}
        <div style={{ flex: '0 0 auto', maxWidth: isMobile || isTablet ? '100%' : '480px' }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{ marginBottom: '28px' }}
          >
            <span className="section-tag">Agence de création web · Paris</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(2.6rem, 5.5vw, 5.8rem)',
              fontWeight: 800,
              marginBottom: '24px',
              letterSpacing: '-0.03em',
            }}
          >
            <span className="gradient-text">Sites web</span>
            <br />
            <span style={{ color: 'rgba(240,234,234,0.5)', fontWeight: 300 }}>
              qui convertissent
            </span>
            <br />
            <span>{'& marquent.'}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            style={{
              fontSize: isMobile ? '0.95rem' : '1rem',
              color: 'var(--text-secondary)',
              maxWidth: '420px',
              lineHeight: 1.85,
              marginBottom: '40px',
            }}
          >
            Standeer conçoit des expériences digitales sur-mesure — design premium,
            développement rapide, résultats mesurables.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.95 }}
            style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}
          >
            <button className="btn-primary" onClick={() => scrollTo('realisations')}>
              <span>Voir nos réalisations</span>
              <ArrowRight size={15} />
            </button>
            <button className="btn-outline" onClick={() => scrollTo('contact')}>
              <span>Nous contacter</span>
            </button>
          </motion.div>
        </div>

        {/* ── DROITE : MACBOOK ── */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            flex: 1,
            minWidth: 0,
            maxWidth: isMobile ? '100%' : '620px',
            width: '100%',
            /* Légère inclinaison 3D permanente */
            transform: isMobile ? 'none' : 'perspective(1200px) rotateY(-6deg) rotateX(3deg)',
            transformOrigin: 'center center',
            transition: 'transform 0.6s ease',
            filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.7)) drop-shadow(0 0 40px rgba(107,26,42,0.25))',
          }}
          whileHover={{
            rotateY: -2,
            rotateX: 1,
            transition: { duration: 0.5 },
          } as any}
        >
          <MacbookMockup />
        </motion.div>
      </div>

      {/* ── STATS ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.2 }}
        style={{
          position: 'relative', zIndex: 3,
          display: 'flex',
          marginTop: isMobile ? '48px' : '64px',
          borderTop: '1px solid rgba(255,255,255,0.07)',
          paddingTop: '28px',
          maxWidth: isMobile ? '100%' : '520px',
          flexWrap: isMobile ? 'wrap' : 'nowrap',
          gap: isMobile ? '20px' : '0',
        }}
      >
        {STATS.map((s, i) => (
          <div
            key={s.label}
            style={{
              flex: isMobile ? '1 1 calc(33% - 10px)' : 1,
              paddingRight: !isMobile && i < STATS.length - 1 ? '28px' : '0',
              borderRight: !isMobile && i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none',
              paddingLeft: !isMobile && i > 0 ? '28px' : '0',
            }}
          >
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: isMobile ? '1.5rem' : '2rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
              lineHeight: 1,
            }}>
              {s.value}
            </div>
            <div style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.68rem',
              color: 'var(--text-muted)',
              marginTop: '6px',
              fontWeight: 500,
            }}>
              {s.label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* SCROLL HINT */}
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          style={{
            position: 'absolute', bottom: '36px', right: '48px',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: '8px', zIndex: 3,
          }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <MousePointer2 size={15} color="var(--bordeaux-glow)" />
          </motion.div>
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.58rem',
            letterSpacing: '0.2em',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            writingMode: 'vertical-rl',
          }}>
            Scroll
          </span>
        </motion.div>
      )}
    </section>
  )
}