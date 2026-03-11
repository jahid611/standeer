import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote, ExternalLink } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { useBreakpoint } from '../hooks/useBreakpoint'

// Fonction utilitaire pour boucler le carrousel à l'infini
const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

const variants = {
  enter: (direction: number) => {
    return { x: direction > 0 ? 1000 : -1000, opacity: 0, scale: 0.95 };
  },
  center: { zIndex: 1, x: 0, opacity: 1, scale: 1 },
  exit: (direction: number) => {
    return { zIndex: 0, x: direction < 0 ? 1000 : -1000, opacity: 0, scale: 0.95 };
  }
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

export default function Realisations() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { isMobile, isTablet } = useBreakpoint()
  const { t } = useLanguage()

  const [[page, direction], setPage] = useState([0, 0])

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection])
  }

  // 5 Projets : 1 Iframe (Koto) + 4 Images locales
  const PROJECTS = [
    {
      id: 1,
      title: t('realisations.p1.title'),
      desc: t('realisations.p1.desc'),
      image: '', 
      iframeUrl: 'https://koto.studio/',
      link: 'https://koto.studio/',
      offer: 'Extra',
      client: {
        name: 'Elena R.',
        company: 'Koto Studio',
        photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop',
        rating: 5,
        quote: t('realisations.p1.quote')
      }
    },
    {
      id: 2,
      title: t('realisations.p2.title'),
      desc: t('realisations.p2.desc'),
      image: '/rejouice.png',
      iframeUrl: '',
      link: 'https://www.rejouice.com/',
      offer: 'Premium',
      client: {
        name: 'Julien M.',
        company: 'Rejouice',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
        rating: 5,
        quote: t('realisations.p2.quote')
      }
    },
    {
      id: 3,
      title: t('realisations.p3.title'),
      desc: t('realisations.p3.desc'),
      image: '/exoape.png',
      iframeUrl: '',
      link: 'https://www.exoape.com/',
      offer: 'Extra',
      client: {
        name: 'Sarah K.',
        company: 'Exo Ape',
        photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop',
        rating: 5,
        quote: t('realisations.p3.quote')
      }
    },
    {
      id: 4,
      title: t('realisations.p4.title'),
      desc: t('realisations.p4.desc'),
      image: '/locomotive.png',
      iframeUrl: '',
      link: 'https://locomotive.ca/',
      offer: 'Premium',
      client: {
        name: 'Kim L.',
        company: 'Locomotive',
        photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
        rating: 5,
        quote: t('realisations.p4.quote')
      }
    },
    {
      id: 5,
      title: t('realisations.p5.title'),
      desc: t('realisations.p5.desc'),
      image: '/ochi.png',
      iframeUrl: '',
      link: 'https://ochi.design/',
      offer: 'Essential',
      client: {
        name: 'Maria S.',
        company: 'Ochi Design',
        photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
        rating: 5,
        quote: t('realisations.p5.quote')
      }
    }
  ]

  const projectIndex = wrap(0, PROJECTS.length, page)
  const currentProject = PROJECTS[projectIndex]

  const getOfferStyle = (offer: string) => {
    switch (offer) {
      case 'Premium': return { bg: 'rgba(201,169,110,0.15)', color: 'var(--gold)', border: 'rgba(201,169,110,0.3)' }
      case 'Extra': return { bg: 'rgba(160,48,74,0.15)', color: 'var(--bordeaux-glow)', border: 'rgba(160,48,74,0.3)' }
      default: return { bg: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', border: 'rgba(255,255,255,0.1)' }
    }
  }

  const pad = isMobile ? '80px 20px' : isTablet ? '100px 32px' : '140px 48px'

  return (
    <section id="realisations" ref={ref} style={{ padding: pad, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '20%', right: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(107,26,42,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div className="divider" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* HEADER */}
        <div style={{ marginBottom: isMobile ? '40px' : '64px', display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'flex-end', gap: '24px' }}>
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} style={{ marginBottom: '20px' }}>
              <span className="section-tag">{t('realisations.tag')}</span>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} style={{ fontSize: 'clamp(2rem, 4.5vw, 3.6rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              {t('realisations.title1')} <span className="gradient-text">{t('realisations.title2')}</span>
            </motion.h2>
          </div>
          
          {!isMobile && (
            <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }} style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => paginate(-1)} style={controlBtnStyle}>
                <ChevronLeft size={24} />
              </button>
              <button onClick={() => paginate(1)} style={controlBtnStyle}>
                <ChevronRight size={24} />
              </button>
            </motion.div>
          )}
        </div>

        {/* CARROUSEL */}
        <div style={{ position: 'relative', height: isMobile ? '850px' : isTablet ? '650px' : '500px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={page}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x);
                if (swipe < -swipeConfidenceThreshold) { paginate(1); } 
                else if (swipe > swipeConfidenceThreshold) { paginate(-1); }
              }}
              style={{
                position: 'absolute', width: '100%', height: '100%',
                display: 'grid', gridTemplateColumns: isMobile || isTablet ? '1fr' : '1.1fr 0.9fr', gap: '32px',
              }}
            >
              
              {/* IMAGE / IFRAME DU PROJET */}
              <div style={{ 
                position: 'relative', borderRadius: 'var(--radius-2xl)', overflow: 'hidden', 
                background: 'var(--dark-card)', border: '1px solid var(--dark-border)',
                height: isMobile || isTablet ? '300px' : '100%'
              }}>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(8,8,8,0.8) 0%, transparent 50%)', zIndex: 1, pointerEvents: 'none' }} />
                
                <div style={{ width: '100%', height: '100%', background: 'linear-gradient(45deg, #1a1a1a, #2a2a2a)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  {currentProject.iframeUrl ? (
                    <iframe
                      src={currentProject.iframeUrl}
                      style={{ width: '100%', height: '100%', border: 'none', pointerEvents: 'none' }}
                      title={currentProject.title}
                      scrolling="no"
                    />
                  ) : (
                    <img 
                      src={currentProject.image} 
                      alt={currentProject.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  )}
                </div>
                
                <div style={{ position: 'absolute', bottom: '24px', left: '24px', zIndex: 2 }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', marginBottom: '8px' }}>
                    {currentProject.title}
                  </h3>
                  <a href={currentProject.link} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', padding: '6px 14px', borderRadius: 'var(--radius-full)', color: '#fff', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', textDecoration: 'none' }}>
                    Voir le site <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              {/* DETAILS & AVIS CLIENT */}
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '24px' }}>
                
                <div className="card" style={{ padding: '32px', borderRadius: 'var(--radius-xl)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>
                      Le projet
                    </div>
                    <div style={{ 
                      background: getOfferStyle(currentProject.offer).bg, 
                      color: getOfferStyle(currentProject.offer).color, 
                      border: `1px solid ${getOfferStyle(currentProject.offer).border}`,
                      padding: '4px 12px', borderRadius: 'var(--radius-full)',
                      fontFamily: 'var(--font-body)', fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em'
                    }}>
                      Offre {currentProject.offer}
                    </div>
                  </div>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {currentProject.desc}
                  </p>
                </div>

                <div className="card" style={{ padding: '32px', borderRadius: 'var(--radius-xl)', position: 'relative', overflow: 'hidden' }}>
                  <Quote size={80} color="var(--bordeaux-glow)" style={{ position: 'absolute', top: '-10px', right: '-10px', opacity: 0.1 }} />
                  
                  <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                    {[...Array(currentProject.client.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="var(--gold)" color="var(--gold)" />
                    ))}
                  </div>
                  
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.6, marginBottom: '24px', fontStyle: 'italic' }}>
                    "{currentProject.client.quote}"
                  </p>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--dark-card-2)', border: '1px solid var(--dark-border)', overflow: 'hidden' }}>
                      <img src={currentProject.client.photo} alt={currentProject.client.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {currentProject.client.name}
                      </div>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {currentProject.client.company}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CONTROLES MOBILE */}
        {isMobile && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '24px' }}>
            <button onClick={() => paginate(-1)} style={controlBtnStyle}>
              <ChevronLeft size={24} />
            </button>
            <button onClick={() => paginate(1)} style={controlBtnStyle}>
              <ChevronRight size={24} />
            </button>
          </div>
        )}

      </div>
    </section>
  )
}

const controlBtnStyle: React.CSSProperties = {
  width: '48px', height: '48px', borderRadius: '50%',
  background: 'var(--dark-card)', border: '1px solid var(--dark-border)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: 'var(--text-primary)', cursor: 'pointer',
  transition: 'all 0.2s ease',
  boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
}