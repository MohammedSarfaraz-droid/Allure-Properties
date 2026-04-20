import { Link } from 'react-router-dom';
import ScrollReveal from '../ui/ScrollReveal';

export default function ClosingCTA() {
  return (
    <section className="section-padding" style={{ backgroundColor: '#F5F3EE', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url(https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.06,
        pointerEvents: 'none',
      }} />
      <div className="container-max" style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <ScrollReveal>
          <p className="overline" style={{ marginBottom: 24 }}>Begin Your Journey</p>
          <h2 style={{
            fontFamily: 'Libre Baskerville, Georgia, serif',
            fontStyle: 'italic',
            fontSize: 'clamp(40px, 6vw, 72px)',
            fontWeight: 400,
            color: '#1A1A18',
            lineHeight: 1.1,
            maxWidth: 700,
          }}>
            Let's Build Something Excellent Together.
          </h2>
          <p style={{ fontFamily: 'Outfit', fontSize: '16px', fontWeight: 300, color: '#5C5C5A', maxWidth: 520, margin: '20px auto 0', lineHeight: 1.9 }}>
            Whether you're seeking a new management partner for your community or need expert financial oversight, Allure Properties Group is ready.
          </p>
          <Link
            to="/contact"
            className="btn-forest"
            style={{ padding: '16px 48px', display: 'inline-block', textDecoration: 'none', marginTop: 48 }}
          >
            Request a Consultation
          </Link>
          <p style={{ fontFamily: 'Outfit', fontSize: '13px', color: '#9C9C9A', marginTop: 24, letterSpacing: '0.06em' }}>
            973.823.0593 · manager@allurepropertiesgroup.com
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
