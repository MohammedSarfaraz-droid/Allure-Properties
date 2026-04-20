import { useEffect } from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from '../components/ui/ScrollReveal';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const milestones = [
  { year: '2005', event: 'Founded in Hamburg, NJ with a commitment to transparent, resident-first property management.' },
  { year: '2008', event: 'Achieved CAI membership, formalizing our commitment to community association excellence.' },
  { year: '2012', event: 'Expanded financial services division with full GAAP-compliant reporting for all managed properties.' },
  { year: '2016', event: 'IREM affiliation established, deepening our real estate management expertise and ethics standards.' },
  { year: '2019', event: 'Opened Vernon office at 1 Route 94, expanding our physical presence to better serve northern NJ communities.' },
  { year: '2024', event: '19+ years of uninterrupted service, managing communities across Sussex County and beyond.' },
];

const values = [
  {
    heading: 'Integrity Above All.',
    body: 'Every financial report we produce is accurate, complete, and delivered on time. We don\'t manage the numbers — we report them honestly, every time.',
    img: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80',
    imgAlt: 'Professional team at work',
    reverse: false,
  },
  {
    heading: 'Community as Partnership.',
    body: 'We view every HOA board and property owner as a long-term partner — not a contract to manage. Our relationships last because we earn them, every year.',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    imgAlt: 'Residential community exterior',
    reverse: true,
  },
  {
    heading: 'Excellence Without Compromise.',
    body: 'Whether it\'s responding to emergencies at 2am or preparing a reserve study months in advance, our standard doesn\'t flex based on what\'s convenient.',
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80',
    imgAlt: 'Luxury property exterior',
    reverse: false,
  },
];

function MilestoneItem({ year, event, delay }: { year: string; event: string; delay: number }) {
  const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="milestone-row"
      style={{ display: 'grid', gridTemplateColumns: '1fr 40px 1fr', gap: '0 24px', alignItems: 'center', marginBottom: 48 }}
    >
      <div style={{ textAlign: 'right' }}>
        <span style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontSize: 'clamp(32px, 4vw, 48px)', color: '#2C4A3E', lineHeight: 1 }}>
          {year}
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: 1, flex: 1, backgroundColor: '#C9B99A' }} />
        <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#2C4A3E', flexShrink: 0, margin: '8px 0' }} />
        <div style={{ width: 1, flex: 1, backgroundColor: '#C9B99A' }} />
      </div>
      <div>
        <p style={{ fontFamily: 'Outfit', fontSize: '15px', fontWeight: 300, color: '#5C5C5A', lineHeight: 1.7 }}>
          {event}
        </p>
      </div>
    </motion.div>
  );
}

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <section className="about-hero" style={{ position: 'relative', height: '55vh', minHeight: 480, overflow: 'hidden', paddingTop: 108 }}>
        <img
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80"
          alt="New Jersey estate property aerial view"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          srcSet="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80 800w, https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80 1600w"
        />
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(245,243,238,0.82)' }} />
        <div className="container-max about-hero-inner" style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', alignItems: 'flex-end', paddingBottom: '14%' }}>
          <div>
            <p className="overline" style={{ marginBottom: 20 }}>Our Story</p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                fontFamily: 'Libre Baskerville, Georgia, serif',
                fontStyle: 'italic',
                fontSize: 'clamp(52px, 8vw, 104px)',
                fontWeight: 400,
                color: '#1A1A18',
                lineHeight: 1.0,
                letterSpacing: '-0.03em',
                margin: 0,
              }}
            >
              Founded on Purpose.
            </motion.h1>
          </div>
        </div>
      </section>

      <section style={{ padding: '120px 0' }}>
        <div className="container-max">
          <div style={{ maxWidth: 680, margin: '0 auto' }}>
            {[
              'Allure Properties Group was founded in 2005 in Hamburg, New Jersey by professionals who believed that property management could — and should — be done with the rigor of a financial institution and the heart of a neighbor.',
              'Our mission has never changed: deliver the quality of management that property owners and community residents deserve, without compromise. That means transparent reporting, certified professionals, and a phone that\'s always answered.',
              'The GAAP-compliant financial reporting that defines our work wasn\'t born from regulatory pressure — it came from our belief that every dollar entrusted to us should be traceable, explainable, and defensible in any audit.',
              'CAI membership and IREM affiliation aren\'t marketing credentials. They represent ongoing education, ethical accountability, and a connection to the broader community of professionals who take this work seriously.',
              'Today, Allure manages communities across Sussex County and beyond. But the ethos is the same as it was in 2005: do the right thing, every time, for every community — because the people who live there deserve nothing less.',
            ].map((para, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <p style={{ fontFamily: 'Outfit', fontSize: '18px', fontWeight: 300, color: '#5C5C5A', lineHeight: 1.9, marginBottom: 28 }}>
                  {para}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0 120px', backgroundColor: '#F5F3EE' }}>
        <div className="container-max">
          <ScrollReveal>
            <h2 style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontSize: 'clamp(28px, 3.5vw, 44px)', color: '#1A1A18', marginBottom: 64, textAlign: 'center' }}>
              Our Journey
            </h2>
          </ScrollReveal>
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            {milestones.map((m, i) => (
              <MilestoneItem key={m.year} year={m.year} event={m.event} delay={i * 0.05} />
            ))}
          </div>
        </div>
      </section>

      {values.map((val, i) => (
        <section key={val.heading} className="section-padding" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F5F3EE' }}>
          <div className="container-max">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: val.reverse ? '1fr 1fr' : '1fr 1fr',
                gap: 64,
                alignItems: 'center',
              }}
              className="values-grid"
            >
              {val.reverse ? (
                <>
                  <ScrollReveal delay={0.1}>
                    <p className="overline" style={{ marginBottom: 16 }}>Our Values</p>
                    <h3 style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontSize: 'clamp(28px, 3vw, 36px)', color: '#1A1A18', lineHeight: 1.2, marginBottom: 20 }}>
                      {val.heading}
                    </h3>
                    <p style={{ fontFamily: 'Outfit', fontSize: '16px', fontWeight: 300, color: '#5C5C5A', lineHeight: 1.9 }}>
                      {val.body}
                    </p>
                  </ScrollReveal>
                  <ScrollReveal>
                    <div style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
                      <img src={val.img} alt={val.imgAlt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                    </div>
                  </ScrollReveal>
                </>
              ) : (
                <>
                  <ScrollReveal>
                    <div style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
                      <img src={val.img} alt={val.imgAlt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                    </div>
                  </ScrollReveal>
                  <ScrollReveal delay={0.1}>
                    <p className="overline" style={{ marginBottom: 16 }}>Our Values</p>
                    <h3 style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontSize: 'clamp(28px, 3vw, 36px)', color: '#1A1A18', lineHeight: 1.2, marginBottom: 20 }}>
                      {val.heading}
                    </h3>
                    <p style={{ fontFamily: 'Outfit', fontSize: '16px', fontWeight: 300, color: '#5C5C5A', lineHeight: 1.9 }}>
                      {val.body}
                    </p>
                  </ScrollReveal>
                </>
              )}
            </div>
          </div>
        </section>
      ))}

      <style>{`
        @media (max-width: 1024px) {
          .about-hero {
            min-height: 420px !important;
            padding-top: 80px !important;
          }
          .about-hero-inner {
            padding-bottom: 64px !important;
          }
        }
        @media (max-width: 768px) {
          .about-hero {
            height: 42vh !important;
            min-height: 320px !important;
            padding-top: 56px !important;
          }
          .about-hero-inner {
            align-items: flex-start !important;
            justify-content: flex-start !important;
            padding-top: 24px !important;
            padding-bottom: 24px !important;
          }
          .about-hero-inner > div {
            max-width: 560px !important;
          }
          .milestone-row {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
            margin-bottom: 36px !important;
          }
          .milestone-row > div:first-child {
            text-align: left !important;
          }
          .milestone-row > div:nth-child(2) {
            display: none !important;
          }
          .values-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 480px) {
          .about-hero {
            height: 38vh !important;
            min-height: 280px !important;
            padding-top: 52px !important;
          }
          .about-hero-inner {
            padding-top: 12px !important;
            padding-bottom: 16px !important;
          }
        }
      `}</style>
    </main>
  );
}
