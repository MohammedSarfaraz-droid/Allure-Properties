import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Menu } from 'lucide-react';
import LogoMark from '../ui/LogoMark';

const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Memberships', href: '/memberships' },
  { label: 'Contact', href: '/contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          transition: 'background 300ms ease, border-color 300ms ease, backdrop-filter 300ms ease',
          backgroundColor: scrolled ? 'rgba(245,243,238,0.97)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid #DDD8CF' : '1px solid transparent',
        }}
      >
        <div className="container-max nav-shell" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
            <LogoMark size={24} fillColor="#2C4A3E" />
            <span className="brand-text" style={{
              fontFamily: 'Libre Baskerville, Georgia, serif',
              fontStyle: 'italic',
              fontSize: '17px',
              color: '#1A1A18',
              letterSpacing: '-0.01em',
              whiteSpace: 'nowrap',
            }}>
              Allure Properties Group
            </span>
          </Link>

          <nav style={{ display: 'flex', alignItems: 'center', gap: 40 }} className="hidden-mobile">
            {navLinks.map((link) => (
              <Link key={link.href} to={link.href} className="nav-link" style={{ textDecoration: 'none' }}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
            <Link
              to="/contact"
              className="hidden-mobile"
              style={{
                fontFamily: 'Outfit, system-ui, sans-serif',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#2C4A3E',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                transition: 'color 200ms ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = '#1A1A18';
                const arrow = e.currentTarget.querySelector('.cta-arrow') as HTMLElement;
                if (arrow) arrow.style.transform = 'translateX(4px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = '#2C4A3E';
                const arrow = e.currentTarget.querySelector('.cta-arrow') as HTMLElement;
                if (arrow) arrow.style.transform = 'translateX(0)';
              }}
            >
              Schedule a Call
              <span className="cta-arrow" style={{ transition: 'transform 200ms ease', display: 'inline-block' }}>→</span>
            </Link>

            <button
              onClick={() => setMobileOpen(true)}
              className="show-mobile"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
              aria-label="Open menu"
            >
              <Menu size={18} strokeWidth={1} color="#1A1A18" />
            </button>
          </div>
        </div>
      </header>

      <style>{`
        @media (max-width: 768px) {
          .nav-shell {
            height: 64px !important;
          }
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (max-width: 480px) {
          .brand-text {
            display: inline !important;
            font-size: 13px !important;
            line-height: 1.1 !important;
            white-space: normal !important;
            max-width: 150px !important;
          }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: '#F5F3EE',
              zIndex: 2000,
              display: 'flex',
              flexDirection: 'column',
              padding: '20px',
              borderLeft: '3px solid #2C4A3E',
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 56 }}>
              <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
                <LogoMark size={24} fillColor="#2C4A3E" />
                <span style={{
                  fontFamily: 'Libre Baskerville, Georgia, serif',
                  fontStyle: 'italic',
                  fontSize: '17px',
                  color: '#1A1A18',
                }}>
                  Allure Properties Group
                </span>
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
                aria-label="Close menu"
              >
                <X size={18} strokeWidth={1} color="#1A1A18" />
              </button>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[{ label: 'Home', href: '/' }, ...navLinks].map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                >
                  <Link
                    to={link.href}
                    style={{
                      fontFamily: 'Libre Baskerville, Georgia, serif',
                      fontStyle: 'italic',
                      fontSize: 'clamp(32px, 9vw, 52px)',
                      color: '#1A1A18',
                      textDecoration: 'none',
                      display: 'block',
                      lineHeight: 1.2,
                      padding: '8px 0',
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div style={{ marginTop: 'auto' }}>
              <p style={{ fontFamily: 'Outfit', fontSize: '12px', fontWeight: 300, color: '#9C9C9A', letterSpacing: '0.08em' }}>
                973.823.0593 · manager@allurepropertiesgroup.com
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
