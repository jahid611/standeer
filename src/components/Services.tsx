import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Globe, Smartphone, Zap, BarChart3, Palette, ArrowUpRight, CheckCircle2, ChevronRight } from 'lucide-react'
import { useBreakpoint } from '../hooks/useBreakpoint'
import { scrollTo } from '../utils/scroll'

const SERVICES = [
  {
    icon: Globe, number: '01', title: 'Sites Vitrine Premium',
    desc: "L'art de la première impression. Nous fusionnons esthétique haute couture et performance brute pour transformer votre présence en un outil de conversion redoutable.",
    details: ['Expérience immersive', 'SEO sémantique avancé', 'Vitesse de chargement < 1s'],
    tags: ['Next.js', 'Framer Motion', 'Copywriting'],
    accent: 'rgba(107,26,42,0.2)'
  },
  {
    icon: Smartphone, number: '02', title: 'Écosystèmes Web',
    desc: "Au-delà du site, nous bâtissons des outils métier complexes. Des architectures robustes conçues pour gérer des flux de données massifs tout en restant fluides.",
    details: ['Dashboards sur-mesure', 'Sécurité bancaire', 'Architecture scalable'],
    tags: ['SaaS', 'TypeScript', 'Node.js'],
    accent: 'rgba(30,58,138,0.1)'
  },
  {
    icon: Zap, number: '03', title: 'Performance & Audit',
    desc: "Le web ne pardonne pas la lenteur. Nous injectons de l'adrénaline dans votre code existant pour atteindre le score parfait de 100/100 sur Google Lighthouse.",
    details: ['Optimisation Core Web Vitals', 'Nettoyage de dette technique', 'Mise en cache edge'],
    tags: ['Performance', 'Scalability', 'Infrastructure'],
    accent: 'rgba(234,179,8,0.08)'
  },
  {
    icon: BarChart3, number: '04', title: 'E-commerce de Luxe',
    desc: "Vendre est une science, rassurer est un art. Nous créons des parcours d'achat sans friction où chaque clic est une invitation à la découverte du produit.",
    details: ['Headless Commerce', 'Multi-devises & Langues', 'Logistique intégrée'],
    tags: ['Shopify Plus', 'Stripe', 'Conversion UX'],
    accent: 'rgba(16,185,129,0.08)'
  },
  {
    icon: Palette, number: '05', title: 'Direction Artistique',
    desc: "Nous ne dessinons pas des boutons, nous créons des émotions. Un langage visuel unique qui impose votre marque comme une évidence dans votre secteur.",
    details: ['Design System complet', 'Motion Design exclusif', 'Prototype haute fidélité'],
    tags: ['Figma', 'Branding', 'Interaction'],
    accent: 'rgba(139,92,246,0.1)'
  },
]

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { isMobile, isTablet } = useBreakpoint()

  return (
    <section id="services" ref={ref} style={{ 
      padding: isMobile ? '80px 20px' : '140px 48px', 
      position: 'relative', 
      background: 'var(--dark-bg)',
      zIndex: 1 
    }}>
      {/* BACKGROUND ELEMENTS DE PROFONDEUR */}
      <div style={{
        position: 'absolute', top: '10%', right: '-5%',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(107,26,42,0.05) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none', zIndex: -1
      }} />

      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        
        {/* HEADER AVEC TYPOGRAPHIE DENSE */}
        <div style={{ marginBottom: isMobile ? '60px' : '100px' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}
          >
            <div style={{ width: '40px', height: '1px', background: 'var(--bordeaux-glow)' }} />
            <span className="section-tag" style={{ margin: 0 }}>Expertises & Solutions</span>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1.2fr 0.8fr', gap: '40px', alignItems: 'flex-end' }}>
            <motion.h2
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 0.95, margin: 0 }}
            >
              Propulser votre vision <br />
              <span className="gradient-text" style={{ fontStyle: 'italic', fontWeight: 700 }}>au-delà des standards.</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.6, borderLeft: '1px solid var(--dark-border)', paddingLeft: '24px' }}
            >
              Nous ne sommes pas de simples exécutants. Nous sommes vos partenaires architectes, transformant des concepts abstraits en infrastructures digitales dominantes.
            </motion.p>
          </div>
        </div>

        {/* GRILLE DE SERVICES AVEC CARTES INTERACTIVES */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
          gap: '24px',
        }}>
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.number} service={s} index={i} inView={inView} />
          ))}

          {/* CTA CARD ENRICHIE */}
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
              Un besoin spécifique ?
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: 1.6 }}>
              Chaque défi est unique. Nous concevons des solutions hybrides qui ne rentrent dans aucune case.
            </p>
            <button
              className="btn-primary"
              onClick={() => scrollTo('contact')}
              style={{ width: '100%', justifyContent: 'center', gap: '12px' }}
            >
              <span>Démarrer la stratégie</span>
              <ChevronRight size={18} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service, index, inView }: { service: typeof SERVICES[0]; index: number; inView: boolean }) {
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
      {/* INDICE NUMÉRIQUE EN FILIGRANE */}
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

      {/* LISTE DE POINTS FORTS (DENSITÉ INFORMATIVE) */}
      <div style={{ marginBottom: '32px' }}>
        {service.details.map((detail, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <CheckCircle2 size={14} color="var(--bordeaux-glow)" />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>{detail}</span>
          </div>
        ))}
      </div>

      {/* TAGS EN BAS */}
      <div style={{ marginTop: 'auto', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {service.tags.map((tag) => (
          <span key={tag} style={{ 
            fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-primary)', 
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', 
            borderRadius: '4px', padding: '4px 10px', textTransform: 'uppercase', letterSpacing: '0.05em'
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* OVERLAY DE HOVER SUBTIL */}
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