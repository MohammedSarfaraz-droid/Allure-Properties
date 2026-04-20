import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import ScrollReveal from '../ui/ScrollReveal';

const blocks = [
  {
    num: '01',
    title: '19+ Years of Industry Experience.',
    body: 'Nearly two decades of navigating New Jersey\'s property management landscape means we\'ve developed systems, relationships, and judgment that newer firms simply cannot replicate.',
    bg: '#2C4A3E',
    titleColor: '#FFFFFF',
    bodyColor: '#8FA89F',
    ruleColor: '#C9B99A',
    numColor: 'rgba(255,255,255,0.06)',
    image: null,
  },
  {
    num: '02',
    title: 'Certified & Licensed Management.',
    body: 'CAI membership and IREM affiliation aren\'t just credentials on a wall — they represent continuing education, ethical standards, and professional accountability.',
    bg: '#FFFFFF',
    titleColor: '#1A1A18',
    bodyColor: '#5C5C5A',
    ruleColor: '#2C4A3E',
    numColor: 'rgba(26,26,24,0.04)',
    image: null,
    border: '1px solid #DDD8CF',
  },
  {
    num: '03',
    title: 'GAAP-Grade Financial Reporting.',
    body: 'Our financial statements follow Generally Accepted Accounting Principles — producing reports that satisfy auditors, inform boards, and protect communities.',
    bg: '#F5F3EE',
    titleColor: '#1A1A18',
    bodyColor: '#5C5C5A',
    ruleColor: '#C9B99A',
    numColor: 'rgba(26,26,24,0.04)',
    image: null,
    border: '1px solid #DDD8CF',
  },
  {
    num: '04',
    title: 'Community-First Philosophy.',
    body: 'Behind every HOA are real residents — families, retirees, neighbors. We never lose sight of that. Every decision we make is filtered through the lens of community wellbeing.',
    bg: 'transparent',
    titleColor: '#FFFFFF',
    bodyColor: 'rgba(255,255,255,0.7)',
    ruleColor: '#FFFFFF',
    numColor: 'rgba(255,255,255,0.06)',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  },
];

export default function WhyChooseUs() {
  const [ref, isVisible] = useIntersectionObserver<HTMLElement>({ threshold: 0.1 });

  return (
    <section className="section-padding" style={{ backgroundColor: '#F5F3EE' }}>
      <div className="container-max">
        <ScrollReveal>
          <p className="overline" style={{ marginBottom: 16 }}>Why Allure</p>
          <h2 style={{
            fontFamily: 'Libre Baskerville, Georgia, serif',
            fontSize: 'clamp(36px, 4.5vw, 56px)',
            fontWeight: 400,
            color: '#1A1A18',
            lineHeight: 1.1,
            maxWidth: 700,
          }}>
            Built on Credentials. Proven by Results.
          </h2>
        </ScrollReveal>

        <div
          ref={ref}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', marginTop: 64 }}
          className="why-grid"
        >
          {blocks.map((block, i) => (
            <motion.div
              key={block.num}
              initial={{ opacity: 0, x: 40 }}
              animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                height: 360,
                backgroundColor: block.bg,
                border: block.border || 'none',
                padding: 40,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {block.image && (
                <>
                  <img
                    src={block.image}
                    alt="Professional team"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                    loading="lazy"
                  />
                  <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(44,74,62,0.65)' }} />
                </>
              )}
              <span style={{
                position: 'absolute',
                top: -10,
                right: -10,
                fontFamily: 'Libre Baskerville, Georgia, serif',
                fontSize: '72px',
                color: block.numColor,
                lineHeight: 1,
                pointerEvents: 'none',
                userSelect: 'none',
              }}>
                {block.num}
              </span>
              <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{
                  fontFamily: 'Libre Baskerville, Georgia, serif',
                  fontStyle: 'italic',
                  fontSize: '26px',
                  color: block.titleColor,
                  lineHeight: 1.3,
                  marginBottom: 16,
                  flex: 1,
                }}>
                  {block.title}
                </h3>
                <p style={{ fontFamily: 'Outfit', fontSize: '14px', fontWeight: 300, color: block.bodyColor, lineHeight: 1.8, marginBottom: 24 }}>
                  {block.body}
                </p>
                <div style={{ height: 1, backgroundColor: block.ruleColor, width: '100%' }} />
              </div>
              <div style={{
                position: 'absolute',
                top: '50%',
                left: 0,
                right: 0,
                height: 1,
                backgroundColor: '#C9B99A',
                opacity: 0.25,
                pointerEvents: 'none',
              }} />
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .why-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 768px) {
          .why-grid {
            grid-template-columns: 1fr !important;
            margin-top: 40px !important;
          }
          .why-grid > div {
            height: auto !important;
            min-height: 320px !important;
            padding: 28px 24px !important;
          }
        }
      `}</style>
    </section>
  );
}
