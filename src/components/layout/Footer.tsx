import { Link } from 'react-router-dom';
import { Linkedin, Facebook, Twitter } from 'lucide-react';
import LogoMark from '../ui/LogoMark';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#1A1A18', borderTop: '1px solid rgba(201,185,154,0.15)' }}>
      <div className="container-max" style={{ paddingTop: 80, paddingBottom: 40 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '30% 40% 30%',
          gap: 48,
        }}
        className="footer-grid">
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', marginBottom: 16 }}>
              <LogoMark size={24} fillColor="#2C4A3E" />
              <span style={{
                fontFamily: 'Libre Baskerville, Georgia, serif',
                fontStyle: 'italic',
                fontSize: '17px',
                color: '#FFFFFF',
              }}>
                Allure Properties Group
              </span>
            </Link>
            <p style={{ fontFamily: 'Outfit', fontSize: '13px', fontWeight: 300, color: '#8FA89F', lineHeight: 1.7, marginBottom: 24 }}>
              Precision property management and financial services for New Jersey communities since 2005.
            </p>
            <div style={{ display: 'flex', gap: 16 }}>
              {[Linkedin, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  style={{ color: '#5C5C5A', transition: 'color 200ms ease', display: 'flex' }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#C9B99A')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#5C5C5A')}
                  aria-label="Social media"
                >
                  <Icon size={18} strokeWidth={1} />
                </a>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }} className="footer-links-grid">
            <div>
              <p style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9B99A', marginBottom: 20 }}>
                Navigate
              </p>
              {[
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about' },
                { label: 'Services', href: '/services' },
                { label: 'Memberships', href: '/memberships' },
                { label: 'Contact', href: '/contact' },
                { label: 'Privacy', href: '#' },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  style={{
                    display: 'block',
                    fontFamily: 'Outfit',
                    fontSize: '13px',
                    fontWeight: 300,
                    color: '#5C5C5A',
                    textDecoration: 'none',
                    marginBottom: 10,
                    transition: 'color 200ms ease',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#FFFFFF')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#5C5C5A')}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div>
              <p style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9B99A', marginBottom: 20 }}>
                Services
              </p>
              {[
                'HOA Management',
                'Tenant Services',
                'Financial Reporting',
                'GAAP Compliance',
                'Reserve Studies',
              ].map((item) => (
                <Link
                  key={item}
                  to="/services"
                  style={{
                    display: 'block',
                    fontFamily: 'Outfit',
                    fontSize: '13px',
                    fontWeight: 300,
                    color: '#5C5C5A',
                    textDecoration: 'none',
                    marginBottom: 10,
                    transition: 'color 200ms ease',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#FFFFFF')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#5C5C5A')}
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9B99A', marginBottom: 20 }}>
              Contact
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                'PO Box 364, Hamburg NJ 07419',
                '1 Route 94, Suite B, Vernon NJ 07462',
                'Tel: 973.823.0593',
                'Fax: 973.209.0257',
                'manager@allurepropertiesgroup.com',
              ].map((item) => (
                <p key={item} style={{ fontFamily: 'Outfit', fontSize: '13px', fontWeight: 300, color: '#5C5C5A', lineHeight: 1.5, margin: 0 }}>
                  {item}
                </p>
              ))}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                <span style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  backgroundColor: '#C9B99A',
                  display: 'inline-block',
                  animation: 'pulse-dot 2s ease-in-out infinite',
                  flexShrink: 0,
                }} />
                <div>
                  <p style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#2C4A3E', margin: 0 }}>
                    Emergency
                  </p>
                  <p style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontSize: '18px', color: '#C9B99A', margin: 0 }}>
                    888.245.2440
                  </p>
                  <p style={{ fontFamily: 'Outfit', fontSize: '11px', fontWeight: 300, color: '#5C5C5A', margin: 0 }}>
                    24/7 Emergency Response
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: 48, paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontFamily: 'Outfit', fontSize: '11px', color: '#5C5C5A', letterSpacing: '0.06em', margin: 0 }}>
            © 2025 Allure Properties Group. All rights reserved.
          </p>
          <p style={{ fontFamily: 'Outfit', fontSize: '11px', color: '#5C5C5A', letterSpacing: '0.06em', margin: 0 }}>
            Built with intention.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 560px) {
          .footer-links-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
        }
      `}</style>
    </footer>
  );
}
