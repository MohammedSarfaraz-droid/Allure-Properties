import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { motion } from 'framer-motion';

const stats = [
  { number: '19+', label: 'Years of Excellence', sub: 'Est. 2005, NJ' },
  { number: '25+', label: 'Years Financial Expertise', sub: 'Full-Scope Reporting' },
  { number: 'GAAP', label: 'Compliant Reporting', sub: 'Monthly, Auditable' },
  { number: 'CAI', label: 'Certified Management', sub: 'Licensed Professionals' },
];

export default function StatisticsBar() {
  const [ref, isVisible] = useIntersectionObserver<HTMLElement>({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      style={{ backgroundColor: '#2C4A3E', padding: '120px 0' }}
      className="stats-section"
    >
      <div className="container-max">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 0,
          }}
          className="stats-grid"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                textAlign: 'center',
                padding: '0 40px',
                borderRight: i < stats.length - 1 ? '1px solid rgba(201,185,154,0.2)' : 'none',
              }}
            >
              <p style={{
                fontFamily: 'Libre Baskerville, Georgia, serif',
                fontStyle: 'italic',
                fontSize: 'clamp(56px, 6vw, 88px)',
                color: '#C9B99A',
                lineHeight: 1,
                marginBottom: 8,
              }}>
                {stat.number}
              </p>
              <p style={{ fontFamily: 'Outfit', fontSize: '11px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8FA89F', marginBottom: 4 }}>
                {stat.label}
              </p>
              <p style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 300, color: 'rgba(201,185,154,0.5)', letterSpacing: '0.08em' }}>
                {stat.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .stats-section {
            padding: 88px 0 !important;
          }
          .stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 32px 0 !important;
          }
          .stats-grid > div {
            border-right: none !important;
            padding: 0 20px !important;
          }
        }
        @media (max-width: 768px) {
          .stats-section {
            padding: 72px 0 !important;
          }
          .stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 28px 0 !important;
          }
          .stats-grid > div {
            border-right: none !important;
            padding: 0 12px !important;
          }
        }
      `}</style>
    </section>
  );
}
