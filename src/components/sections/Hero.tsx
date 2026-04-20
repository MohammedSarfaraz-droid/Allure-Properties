import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Hero() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) setScrolled(true);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      aria-label="Hero"
      style={{
        height: '100vh',
        minHeight: 700,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <motion.div
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        animate={{ clipPath: 'inset(0% 0 0 0)' }}
        transition={{ duration: 1.0, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          position: 'relative',
          borderRight: '1px solid #C9B99A',
          overflow: 'hidden',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
          alt="Stone estate building facade"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          srcSet="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80 800w, https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80 1600w"
        />
      </motion.div>

      <div
        className="hero-content"
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: '0 48px 80px 48px',
          backgroundColor: '#F5F3EE',
          position: 'relative',
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="overline"
          style={{ marginBottom: 24 }}
        >
          Property &amp; Financial Management · Est. 2005
        </motion.p>

        <div style={{ marginBottom: 32 }}>
          {['The Standard', 'of Excellence.'].map((line, i) => (
            <motion.div
              key={line}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <h1
                className="hero-title"
                style={{
                  fontFamily: 'Libre Baskerville, Georgia, serif',
                  fontStyle: 'italic',
                  fontSize: 'clamp(52px, 6vw, 96px)',
                  fontWeight: 400,
                  color: '#1A1A18',
                  lineHeight: 1.0,
                  letterSpacing: '-0.03em',
                  marginLeft: i === 1 ? 48 : 0,
                  margin: 0,
                  marginBottom: 4,
                  display: 'block',
                }}
              >
                {line}
              </h1>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          <div style={{ height: 1, backgroundColor: '#C9B99A', marginBottom: 16 }} />
          <p style={{ fontFamily: 'Outfit', fontSize: '12px', fontWeight: 300, color: '#5C5C5A', letterSpacing: '0.1em', marginBottom: 48 }}>
            19+ Years · New Jersey · GAAP Compliant
          </p>
          <Link
            to="/services"
            className="btn-forest"
            style={{ padding: '14px 36px', display: 'inline-block', textDecoration: 'none' }}
          >
            Explore Our Work
          </Link>
        </motion.div>

        {!scrolled && (
          <div
            style={{
              position: 'absolute',
              bottom: 32,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span style={{ fontFamily: 'Outfit', fontSize: '10px', letterSpacing: '0.2em', color: '#9C9C9A', textTransform: 'uppercase' }}>
              Scroll
            </span>
            <div style={{ width: 1, height: 32, backgroundColor: '#C9B99A', animation: 'line-pulse 2s ease-in-out infinite' }} />
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateRows: '60% 40%', overflow: 'hidden' }}>
        <motion.div
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.0, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          style={{ overflow: 'hidden' }}
        >
          <img
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80"
            alt="Luxury residential architecture"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            srcSet="https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80 800w, https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1600&q=80 1600w"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{
            backgroundColor: '#2C4A3E',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <span style={{
            fontFamily: 'Libre Baskerville, Georgia, serif',
            fontSize: 'clamp(48px, 5vw, 72px)',
            color: '#C9B99A',
            lineHeight: 1,
          }}>
            19+
          </span>
          <span style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8FA89F' }}>
            Years of Excellence
          </span>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          section[aria-label="Hero"] {
            grid-template-columns: 1fr 1fr !important;
            height: auto !important;
            min-height: 760px !important;
          }
          section[aria-label="Hero"] > div:first-child {
            display: none !important;
          }
          .hero-content {
            padding: 0 32px 56px 32px !important;
          }
        }
        @media (max-width: 768px) {
          section[aria-label="Hero"] {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          section[aria-label="Hero"] > div:last-child {
            display: none !important;
          }
          .hero-content {
            padding: 96px 24px 40px 24px !important;
          }
          .hero-title {
            margin-left: 0 !important;
          }
        }
        @media (max-width: 480px) {
          .hero-content {
            padding: 88px 16px 32px 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
