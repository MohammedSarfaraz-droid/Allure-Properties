import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

const associations = [
  {
    name: 'CAI',
    full: 'Community Associations Institute',
    desc: 'The leading organization for HOA management professionals, providing education, advocacy, and best practices for community associations nationwide.',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'IREM',
    full: 'Institute of Real Estate Management',
    desc: 'A global community of real estate managers dedicated to ethical business practices, maximizing the value of investment real estate, and promoting superior management.',
    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'NJAA',
    full: 'New Jersey Apartment Association',
    desc: 'New Jersey\'s primary advocacy organization for the apartment housing industry, representing rental housing professionals across the state.',
    logo: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'NJ Cooperators',
    full: 'The NJ Cooperator Community',
    desc: 'Connecting condominium and cooperative housing professionals with the resources, information, and community they need to excel.',
    logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
];

export default function MembershipsSection() {
  const [ref, isVisible] = useIntersectionObserver<HTMLElement>({ threshold: 0.1 });

  return (
    <section style={{ backgroundColor: '#2C4A3E', padding: '120px 0' }} className="memberships-home-section">
      <div className="container-max">
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9B99A', marginBottom: 16 }}>
            Trusted by Industry
          </p>
          <h2 style={{
            fontFamily: 'Libre Baskerville, Georgia, serif',
            fontSize: 'clamp(36px, 4.5vw, 52px)',
            fontWeight: 400,
            color: '#FFFFFF',
            lineHeight: 1.1,
          }}>
            Our Professional Affiliations.
          </h2>
          <p style={{ fontFamily: 'Outfit', fontSize: '15px', fontWeight: 300, color: '#8FA89F', marginTop: 16, lineHeight: 1.7 }}>
            Every affiliation represents a commitment to ongoing education and professional accountability.
          </p>
        </div>

        <div
          ref={ref}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}
          className="memberships-grid"
        >
          {associations.map((assoc, i) => (
            <motion.div
              key={assoc.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              style={{
                backgroundColor: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(201,185,154,0.15)',
                padding: '40px 32px',
                cursor: 'pointer',
                transition: 'background-color 300ms ease, border-color 300ms ease',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.backgroundColor = 'rgba(255,255,255,0.10)';
                el.style.borderColor = 'rgba(201,185,154,0.4)';
                const img = el.querySelector('img') as HTMLElement;
                if (img) img.style.opacity = '1';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.backgroundColor = 'rgba(255,255,255,0.06)';
                el.style.borderColor = 'rgba(201,185,154,0.15)';
                const img = el.querySelector('img') as HTMLElement;
                if (img) img.style.opacity = '0.5';
              }}
            >
              <div style={{ height: 36, marginBottom: 20, display: 'flex', alignItems: 'center' }}>
                <p style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontSize: '24px', fontWeight: 400, color: 'rgba(255,255,255,0.7)', margin: 0 }}>
                  {assoc.name}
                </p>
              </div>
              <p style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8FA89F', marginBottom: 16 }}>
                {assoc.full}
              </p>
              <p style={{ fontFamily: 'Outfit', fontSize: '13px', fontWeight: 300, color: 'rgba(201,185,154,0.6)', lineHeight: 1.7 }}>
                {assoc.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <p style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontStyle: 'italic', fontSize: '20px', color: 'rgba(201,185,154,0.6)', maxWidth: 500, margin: '0 auto', lineHeight: 1.6 }}>
            "Membership is not a marketing badge — it is a daily professional commitment."
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .memberships-home-section {
            padding: 96px 0 !important;
          }
          .memberships-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 768px) {
          .memberships-home-section {
            padding: 72px 0 !important;
          }
          .memberships-grid {
            grid-template-columns: 1fr !important;
          }
          .memberships-grid > div {
            padding: 28px 24px !important;
          }
        }
      `}</style>
    </section>
  );
}
