import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { motion } from 'framer-motion';

const panels = [
  {
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    caption: 'Premier Interiors',
    phrase: 'Where residents feel at home.',
    alt: 'Luxury apartment lobby marble interior',
  },
  {
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80',
    caption: 'Direct Service',
    phrase: 'Management that listens first.',
    alt: 'Property manager meeting with residents',
  },
  {
    img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
    caption: 'Financial Rigor',
    phrase: 'Every dollar accounted for.',
    alt: 'Financial advisor reviewing documents',
  },
  {
    img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80',
    caption: 'Community Life',
    phrase: 'Cultivating spaces worth living in.',
    alt: 'Residential community garden courtyard',
  },
];

export default function ImageMagazineSpread() {
  const [ref, isVisible] = useIntersectionObserver<HTMLElement>({ threshold: 0.1 });

  return (
    <section ref={ref} style={{ width: '100%' }}>
      <div
        style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}
        className="magazine-grid"
      >
        {panels.map((panel, i) => (
          <motion.div
            key={panel.caption}
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={isVisible ? { clipPath: 'inset(0 0 0% 0)' } : { clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, delay: i * 0.16, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div style={{ height: 420, overflow: 'hidden' }}>
              <img
                src={panel.img}
                alt={panel.alt}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                loading="lazy"
                srcSet={`${panel.img.replace('w=800', 'w=800')} 800w, ${panel.img.replace('w=800', 'w=1200')} 1200w`}
              />
            </div>
            <div style={{ backgroundColor: '#FFFFFF', padding: '16px 20px 20px' }}>
              <p style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 400, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#9C9C9A', marginBottom: 6 }}>
                {panel.caption}
              </p>
              <p style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontStyle: 'italic', fontSize: '18px', color: '#1A1A18', lineHeight: 1.4 }}>
                {panel.phrase}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .magazine-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 768px) {
          .magazine-grid {
            grid-template-columns: 1fr !important;
          }
          .magazine-grid > div div[style*="height: 420px"] {
            height: 280px !important;
          }
        }
      `}</style>
    </section>
  );
}
