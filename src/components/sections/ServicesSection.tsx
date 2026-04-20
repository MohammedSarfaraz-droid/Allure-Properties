import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ScrollReveal from '../ui/ScrollReveal';

export default function ServicesSection() {
  const [hoveredPanel, setHoveredPanel] = useState<string | null>(null);

  return (
    <section className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="container-max">
        <ScrollReveal>
          <p className="overline" style={{ marginBottom: 16 }}>What We Do</p>
          <h2 style={{
            fontFamily: 'Libre Baskerville, Georgia, serif',
            fontSize: 'clamp(40px, 5vw, 60px)',
            fontWeight: 400,
            color: '#1A1A18',
            lineHeight: 1.1,
            maxWidth: 600,
          }}>
            Two Disciplines. One Trusted Partner.
          </h2>
        </ScrollReveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gridTemplateRows: 'auto auto',
            gap: 0,
            marginTop: 80,
          }}
          className="services-grid"
        >
          <ScrollReveal
            className="services-feature-panel"
            style={{ gridColumn: 1, gridRow: '1 / 3', position: 'relative', overflow: 'hidden', height: 640 } as React.CSSProperties}
          >
            <div
              style={{ position: 'relative', height: '100%', overflow: 'hidden', cursor: 'pointer' }}
              onMouseEnter={() => setHoveredPanel('property')}
              onMouseLeave={() => setHoveredPanel(null)}
            >
              <motion.img
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80"
                alt="Luxury residential community"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                animate={{ scale: hoveredPanel === 'property' ? 1.04 : 1 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                loading="lazy"
                srcSet="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80 800w, https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80 1600w"
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to bottom, transparent 40%, rgba(26,26,24,0.78) 100%)',
              }} />
              <motion.div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  backgroundColor: '#C9B99A',
                  transformOrigin: 'left',
                }}
                animate={{ scaleX: hoveredPanel === 'property' ? 1 : 0 }}
                transition={{ duration: 0.6 }}
              />
              <div className="services-feature-copy" style={{ position: 'absolute', bottom: 0, left: 0, padding: 40 }}>
                <p style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9B99A', marginBottom: 12 }}>
                  Property Management
                </p>
                <h3 style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(24px, 3vw, 36px)', color: '#FFFFFF', marginBottom: 12, lineHeight: 1.2 }}>
                  HOA, Tenant & Community Management.
                </h3>
                <p style={{ fontFamily: 'Outfit', fontSize: '14px', fontWeight: 300, color: 'rgba(255,255,255,0.7)', marginBottom: 20, lineHeight: 1.6 }}>
                  Full-service management for residential associations, tenant relations, and community operations.
                </p>
                <Link
                  to="/services"
                  style={{
                    fontFamily: 'Outfit', fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase',
                    color: hoveredPanel === 'property' ? '#C9B99A' : '#FFFFFF',
                    textDecoration: 'none',
                    transition: 'color 200ms ease',
                  }}
                >
                  Learn More →
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} style={{ gridColumn: 2, gridRow: 1 } as React.CSSProperties}>
            <motion.div
              className="services-side-card"
              style={{
                backgroundColor: '#2C4A3E',
                height: 300,
                padding: 40,
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                borderLeft: `2px solid ${hoveredPanel === 'financial' ? '#C9B99A' : 'transparent'}`,
                transition: 'border-color 300ms ease',
              }}
              animate={{ y: hoveredPanel === 'financial' ? -4 : 0 }}
              transition={{ duration: 0.3 }}
              onMouseEnter={() => setHoveredPanel('financial')}
              onMouseLeave={() => setHoveredPanel(null)}
            >
              <span style={{
                position: 'absolute',
                top: -20,
                right: -10,
                fontFamily: 'Libre Baskerville, Georgia, serif',
                fontSize: '160px',
                color: 'rgba(255,255,255,0.04)',
                lineHeight: 1,
                pointerEvents: 'none',
                userSelect: 'none',
              }}>
                25
              </span>
              <p style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9B99A', marginBottom: 16, position: 'relative', zIndex: 1 }}>
                Financial Services
              </p>
              <h3 style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontSize: 'clamp(20px, 2.5vw, 28px)', color: '#FFFFFF', marginBottom: 12, lineHeight: 1.2, position: 'relative', zIndex: 1 }}>
                Precision Reporting.
              </h3>
              <p style={{ fontFamily: 'Outfit', fontSize: '14px', fontWeight: 300, color: '#8FA89F', marginBottom: 20, position: 'relative', zIndex: 1, lineHeight: 1.6 }}>
                GAAP-compliant monthly financials and audit-ready documentation.
              </p>
              <Link
                to="/services"
                style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#FFFFFF', textDecoration: 'none', position: 'relative', zIndex: 1 }}
              >
                Explore →
              </Link>
            </motion.div>
          </ScrollReveal>

          <ScrollReveal delay={0.15} style={{ gridColumn: 2, gridRow: 2 } as React.CSSProperties}>
            <motion.div
              className="services-side-card"
              style={{
                backgroundColor: '#F5F3EE',
                height: 340,
                padding: 40,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'background-color 300ms ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(44,74,62,0.06)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = '#F5F3EE'; }}
            >
              <p style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(20px, 2.5vw, 28px)', color: '#2C4A3E', marginBottom: 16 }}>
                GAAP Compliant
              </p>
              <div style={{ width: 40, height: 1, backgroundColor: '#C9B99A', marginBottom: 16 }} />
              <p style={{ fontFamily: 'Outfit', fontSize: '11px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9C9C9A', marginBottom: 16 }}>
                CAI · IREM · NJAA
              </p>
              <p style={{ fontFamily: 'Outfit', fontSize: '14px', fontWeight: 300, color: '#5C5C5A', lineHeight: 1.7, maxWidth: 260 }}>
                Multi-organization affiliations ensuring the highest professional standards in every engagement.
              </p>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .services-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: unset !important;
          }
          .services-feature-panel {
            height: 480px !important;
          }
          .services-grid > div:nth-child(2),
          .services-grid > div:nth-child(3) {
            grid-column: 1 !important;
            grid-row: unset !important;
          }
        }
        @media (max-width: 768px) {
          .services-feature-panel {
            height: 380px !important;
          }
          .services-feature-copy {
            padding: 24px !important;
          }
          .services-side-card {
            height: auto !important;
            min-height: 260px !important;
            padding: 28px 24px !important;
          }
        }
        @media (max-width: 480px) {
          .services-feature-panel {
            height: 340px !important;
          }
          .services-feature-copy {
            padding: 20px 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
