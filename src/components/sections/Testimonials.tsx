import ScrollReveal from '../ui/ScrollReveal';

const testimonials = [
  {
    quote: 'Allure has managed our association for over seven years. Their financial reporting is more thorough than firms twice their size — and they still answer calls on Saturdays.',
    name: 'M. Thornton',
    role: 'HOA Board President, Sussex County',
  },
  {
    quote: 'The transition to Allure was seamless. They\'re organized, responsive, and every dollar is accounted for. We finally feel like someone\'s watching out for us.',
    name: 'D. Reyes',
    role: 'Property Owner, Vernon NJ',
  },
  {
    quote: 'GAAP-compliant books, certified managers, and they actually care about the community — not just the contract. Rare to find all three.',
    name: 'K. Walsh',
    role: 'Board Treasurer, Hamburg NJ',
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="container-max">
        <ScrollReveal>
          <h2 style={{
            fontFamily: 'Libre Baskerville, Georgia, serif',
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: 400,
            color: '#1A1A18',
            lineHeight: 1.1,
            marginBottom: 64,
          }}>
            What Our Communities Say.
          </h2>
        </ScrollReveal>

        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40, alignItems: 'start' }}
          className="testimonials-grid"
        >
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.15} direction="up">
              <article style={{ position: 'relative' }}>
                <span style={{
                  fontFamily: 'Libre Baskerville, Georgia, serif',
                  fontSize: '80px',
                  color: '#2C4A3E',
                  opacity: 0.12,
                  lineHeight: 1,
                  display: 'block',
                  marginBottom: -20,
                  userSelect: 'none',
                }}>
                  "
                </span>
                <blockquote style={{ margin: 0 }}>
                  <p style={{
                    fontFamily: 'Libre Baskerville, Georgia, serif',
                    fontStyle: 'italic',
                    fontSize: 'clamp(16px, 1.8vw, 22px)',
                    color: '#5C5C5A',
                    lineHeight: 1.6,
                    marginBottom: 24,
                  }}>
                    {t.quote}
                  </p>
                </blockquote>
                <div style={{ borderTop: '1px solid #DDD8CF', paddingTop: 16 }}>
                  <p style={{ fontFamily: 'Outfit', fontSize: '12px', fontWeight: 500, color: '#1A1A18', marginBottom: 4 }}>
                    {t.name}
                  </p>
                  <p style={{ fontFamily: 'Outfit', fontSize: '11px', fontWeight: 300, color: '#9C9C9A' }}>
                    {t.role}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .testimonials-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 28px !important;
          }
        }
        @media (max-width: 768px) {
          .testimonials-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .testimonials-grid blockquote p {
            font-size: 18px !important;
          }
        }
      `}</style>
    </section>
  );
}
