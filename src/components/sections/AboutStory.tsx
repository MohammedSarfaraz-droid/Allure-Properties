import { Link } from 'react-router-dom';
import ScrollReveal from '../ui/ScrollReveal';

export default function AboutStory() {
  return (
    <section className="section-padding" style={{ backgroundColor: '#F5F3EE', overflow: 'hidden' }}>
      <div className="container-max">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gridTemplateRows: 'auto auto',
            gap: '0 24px',
            position: 'relative',
          }}
          className="about-grid"
        >
          <ScrollReveal
            className="about-img"
            style={{
              gridColumn: '1 / 8',
              gridRow: '1 / 3',
              position: 'relative',
              zIndex: 1,
            } as React.CSSProperties}
          >
            <div style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80"
                alt="Modern residential community exterior"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                loading="lazy"
                srcSet="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80 800w, https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80 1600w"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal
            delay={0.2}
            style={{
              gridColumn: '5 / 13',
              gridRow: 2,
              position: 'relative',
              zIndex: 2,
              marginTop: '-80px',
              backgroundColor: '#FFFFFF',
              padding: '56px 48px',
              boxShadow: '0 4px 48px rgba(26,26,24,0.08)',
            } as React.CSSProperties}
            className="about-card"
          >
            <p className="overline" style={{ marginBottom: 16 }}>Our Foundation</p>
            <h2 style={{
              fontFamily: 'Libre Baskerville, Georgia, serif',
              fontSize: 'clamp(28px, 3vw, 40px)',
              fontWeight: 400,
              color: '#1A1A18',
              lineHeight: 1.2,
              marginBottom: 24,
            }}>
              You Deserve Transparent, Expert Management.
            </h2>
            <p style={{ fontFamily: 'Outfit', fontSize: '16px', fontWeight: 300, color: '#5C5C5A', lineHeight: 1.9, marginBottom: 16 }}>
              Since 2005, Allure Properties Group has provided New Jersey communities with management services grounded in trust, rigor, and genuine care. Our 19+ years of experience means we've seen every challenge — and we've built systems to handle them all.
            </p>
            <p style={{ fontFamily: 'Outfit', fontSize: '16px', fontWeight: 300, color: '#5C5C5A', lineHeight: 1.9, marginBottom: 28 }}>
              As CAI and IREM-affiliated professionals, we deliver GAAP-compliant financial reporting that keeps boards informed and auditors confident. Every ledger, every report, every line item — exactly as it should be.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 28 }}>
              {['CAI Member', 'IREM Affiliated', 'GAAP Compliant'].map((badge) => (
                <span key={badge} style={{
                  border: '1px solid rgba(44,74,62,0.2)',
                  color: '#2C4A3E',
                  fontFamily: 'Outfit',
                  fontSize: '10px',
                  fontWeight: 500,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  padding: '6px 14px',
                }}>
                  {badge}
                </span>
              ))}
            </div>
            <Link
              to="/about"
              style={{
                fontFamily: 'Outfit',
                fontSize: '14px',
                fontWeight: 400,
                color: '#2C4A3E',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                transition: 'gap 200ms ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.gap = '8px'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.gap = '4px'; }}
            >
              Our Full Story <span>→</span>
            </Link>
          </ScrollReveal>

          <ScrollReveal
            delay={0.15}
            style={{
              gridColumn: '1 / 4',
              gridRow: 2,
              position: 'relative',
              zIndex: 3,
              marginTop: 'auto',
              alignSelf: 'end',
            } as React.CSSProperties}
            className="about-year"
          >
            <div style={{
              backgroundColor: '#2C4A3E',
              padding: 24,
              textAlign: 'center',
            }}>
              <p style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontSize: '48px', color: '#C9B99A', margin: 0, lineHeight: 1 }}>
                2005
              </p>
              <p style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8FA89F', marginTop: 8 }}>
                Founded
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .about-grid {
            display: flex !important;
            flex-direction: column !important;
            gap: 0 !important;
          }
          .about-card {
            margin-top: 0 !important;
            grid-column: unset !important;
          }
          .about-year {
            display: none !important;
          }
        }
        @media (max-width: 768px) {
          .about-card {
            padding: 32px 24px !important;
          }
        }
        @media (max-width: 480px) {
          .about-card {
            padding: 24px 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
