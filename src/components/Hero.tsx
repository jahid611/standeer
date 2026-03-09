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
   OPTIMISATIONS :
   • 1 seul gradient par serpent (pas par segment)
   • 1 seul beginPath() par serpent
   • 24 fps au lieu de 60 fps
   • devicePixelRatio plafonné à 1.5
   • 100 segments au lieu de 800
   • Pas de shadowBlur (très coûteux)
   • Pas de canvas particules séparé
───────────────────────────────────────────── */
function SnakeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: true })!

    /* DPR plafonné — évite de render en 3× sur Retina */
    const DPR = Math.min(window.devicePixelRatio, 1.5)

    const resize = () => {
      canvas.width  = canvas.offsetWidth  * DPR
      canvas.height = canvas.offsetHeight * DPR
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
    }
    resize()

    /* 3 serpents seulement (était 5) */
    const SNAKES = [
      {
        offset: 0,
        speed:  0.000005,  // extrêmement lent
        ampR:   0.38,
        freq:   0.65,
        thick:  5.5,
        alpha:  0.78,
        color:  '#A0304A',
      },
      {
        offset: 2.3,
        speed:  0.0000035,
        ampR:   0.30,
        freq:   0.5,
        thick:  2.2,
        alpha:  0.38,
        color:  '#C9A96E',
      },
      {
        offset: 4.8,
        speed:  0.000007,
        ampR:   0.44,
        freq:   0.82,
        thick:  1.2,
        alpha:  0.2,
        color:  '#8B2A3E',
      },
    ]

    /* 100 segments = courbe lisse + ultra rapide à calculer */
    const SEG = 100

    let t = 0
    let raf: number
    let last = 0
    /* 24 fps = chaque frame ~41ms — imperceptible visuellement */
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

        /* ── calcul des points ── */
        const xs: number[] = []
        const ys: number[] = []

        for (let i = 0; i <= SEG; i++) {
          const prog  = i / SEG
          const x     = -w * 0.02 + prog * w * 1.04
          const angle =
            prog * Math.PI * s.freq * 2 +
            t    * s.speed * 6000 +
            s.offset

          const y =
            h * 0.5 +
            Math.sin(angle) * amp +
            Math.sin(angle * 0.38 + t * s.speed * 1600 + s.offset) * amp * 0.42 +
            Math.sin(angle * 0.16 + t * s.speed * 700)              * amp * 0.18

          xs.push(x)
          ys.push(y)
        }

        /* ── 1 gradient horizontal par serpent (pas par segment) ── */
        const grad = ctx.createLinearGradient(0, 0, w, 0)
        grad.addColorStop(0,    hexAlpha(s.color, 0))
        grad.addColorStop(0.15, hexAlpha(s.color, s.alpha))
        grad.addColorStop(0.85, hexAlpha(s.color, s.alpha))
        grad.addColorStop(1,    hexAlpha(s.color, 0))

        /* ── 1 seul path pour tout le serpent ── */
        ctx.beginPath()
        for (let i = 0; i <= SEG; i++) {
          i === 0
            ? ctx.moveTo(xs[i], ys[i])
            : ctx.lineTo(xs[i], ys[i])
        }
        ctx.strokeStyle = grad
        ctx.lineWidth   = s.thick
        ctx.lineCap     = 'round'
        ctx.lineJoin    = 'round'
        ctx.stroke()

        /* ── halo doux (pas de shadowBlur — on fake avec lineWidth) ── */
        if (s.thick > 5) {
          const halo = ctx.createLinearGradient(0, 0, w, 0)
          halo.addColorStop(0,    hexAlpha(s.color, 0))
          halo.addColorStop(0.15, hexAlpha(s.color, 0.07))
          halo.addColorStop(0.85, hexAlpha(s.color, 0.07))
          halo.addColorStop(1,    hexAlpha(s.color, 0))

          ctx.beginPath()
          for (let i = 0; i <= SEG; i++) {
            i === 0
              ? ctx.moveTo(xs[i], ys[i])
              : ctx.lineTo(xs[i], ys[i])
          }
          ctx.strokeStyle = halo
          ctx.lineWidth   = s.thick * 6
          ctx.stroke()
        }
      })

      t++
    }

    raf = requestAnimationFrame(draw)

    const onResize = () => resize()
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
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

      {/* ── COUCHE 0 : SERPENTS full-width ── */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        /* GPU compositing — évite les repaints sur le DOM */
        willChange: 'transform',
      }}>
        <SnakeCanvas />
      </div>

      {/* ── COUCHE 1 : voile sombre pour lisibilité ── */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        background:
          'radial-gradient(ellipse 75% 65% at 28% 50%, rgba(8,8,8,0.3) 0%, rgba(8,8,8,0.78) 100%)',
        pointerEvents: 'none',
      }} />

      {/* ── COUCHE 2 : grille SVG décorative ── */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          opacity: 0.035,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="hg" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#A0304A" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hg)" />
      </svg>

      {/* ── COUCHE 3 : orbes CSS purs (aucun canvas) ── */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.12, 0.2, 0.12] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', top: '20%', right: '15%',
          width: '340px', height: '340px',
          borderRadius: '50%',
          background: 'var(--bordeaux)',
          filter: 'blur(80px)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.07, 0.14, 0.07] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        style={{
          position: 'absolute', bottom: '15%', left: '8%',
          width: '260px', height: '260px',
          borderRadius: '50%',
          background: 'var(--gold)',
          filter: 'blur(100px)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* ── CONTENU ── */}
      <div style={{ position: 'relative', zIndex: 3, maxWidth: '800px' }}>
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
            fontSize: 'clamp(2.8rem, 7vw, 6.8rem)',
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
            fontSize: isMobile ? '0.95rem' : '1.05rem',
            color: 'var(--text-secondary)',
            maxWidth: '480px',
            lineHeight: 1.85,
            marginBottom: '44px',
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

      {/* ── STATS ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.2 }}
        style={{
          position: 'relative', zIndex: 3,
          display: 'flex',
          marginTop: isMobile ? '48px' : '80px',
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
              borderRight:  !isMobile && i < STATS.length - 1
                ? '1px solid rgba(255,255,255,0.07)'
                : 'none',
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

      {/* ── SCROLL HINT ── */}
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