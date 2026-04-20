import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import ScrollReveal from '../components/ui/ScrollReveal';

const propertyServices = [
  {
    name: 'HOA Management',
    body: 'Comprehensive homeowners association management including board support, rule enforcement, meeting facilitation, record-keeping, and vendor coordination. We handle every aspect of association operations so boards can focus on governance.',
  },
  {
    name: 'Tenant Management',
    body: 'Full-scope tenant relations management including lease administration, rent collection, maintenance requests, renewal coordination, and move-in/move-out processing. Professional and responsive at every touchpoint.',
  },
  {
    name: 'Maintenance Coordination',
    body: 'Proactive and reactive maintenance management with our vetted network of licensed contractors. We handle work orders, vendor scheduling, quality inspections, and cost tracking — keeping properties at their best.',
  },
  {
    name: 'Community Management',
    body: 'End-to-end community operations management for condominium associations, townhome communities, and planned developments. Common area oversight, amenity management, and resident communications included.',
  },
  {
    name: 'Vendor Relations',
    body: 'Curated vendor relationships built over 19+ years in New Jersey. We negotiate competitive contracts, verify insurance and licensing, and hold vendors accountable to quality and timeline standards.',
  },
  {
    name: 'Emergency Response',
    body: 'True 24/7 emergency response through our dedicated emergency line (888.245.2440). Water intrusion, HVAC failures, security issues — we respond with urgency and coordinate resolution from the first call.',
  },
];

const financialServices = [
  {
    name: 'Monthly Financial Reporting',
    body: 'GAAP-compliant monthly financial packages including balance sheets, income statements, cash flow statements, and budget variance reports. Delivered on time, every month, formatted for board review and auditor submission.',
  },
  {
    name: 'Annual Budget Preparation',
    body: 'Detailed annual budget preparation incorporating historical expenditure analysis, anticipated cost changes, reserve funding requirements, and community goals. Presented with full supporting documentation.',
  },
  {
    name: 'GAAP Compliance',
    body: 'All financial records maintained in strict accordance with Generally Accepted Accounting Principles. Our GAAP compliance ensures financial statements are accurate, consistent, and auditable at any time.',
  },
  {
    name: 'Reserve Fund Studies',
    body: 'Coordination and analysis of reserve fund studies to ensure communities maintain adequate capital reserves. We translate study results into funding plans that protect property values and prevent special assessments.',
  },
  {
    name: 'Financial Consulting',
    body: 'Advisory services for complex financial situations including delinquency strategies, special assessment planning, line of credit evaluation, and capital improvement financing. Practical guidance grounded in experience.',
  },
];

function AccordionItem({ name, body }: { name: string; body: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        borderBottom: '1px solid #DDD8CF',
        borderLeft: `3px solid ${open ? '#2C4A3E' : 'transparent'}`,
        transition: 'border-color 300ms ease, background-color 300ms ease',
        backgroundColor: open ? 'rgba(44,74,62,0.04)' : 'transparent',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        if (!open) (e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(44,74,62,0.02)';
      }}
      onMouseLeave={(e) => {
        if (!open) (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '24px 24px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontSize: 'clamp(18px, 2vw, 22px)', color: '#1A1A18', lineHeight: 1.3 }}>
          {name}
        </span>
        {open
          ? <Minus size={18} strokeWidth={1} color="#2C4A3E" />
          : <Plus size={18} strokeWidth={1} color="#2C4A3E" />
        }
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ fontFamily: 'Outfit', fontSize: '15px', fontWeight: 300, color: '#5C5C5A', lineHeight: 1.8, padding: '0 24px 24px' }}>
              {body}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ServicesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <div style={{ paddingTop: 72 }} className="services-page-root">
        <section style={{ backgroundColor: '#2C4A3E', padding: '120px 0', textAlign: 'center' }} className="services-hero-band">
          <div className="container-max">
            <ScrollReveal>
              <h1 style={{
                fontFamily: 'Libre Baskerville, Georgia, serif',
                fontStyle: 'italic',
                fontSize: 'clamp(48px, 7vw, 80px)',
                color: '#C9B99A',
                fontWeight: 400,
                lineHeight: 1.1,
              }}>
                Property Management.
              </h1>
            </ScrollReveal>
          </div>
        </section>

        <section className="section-padding" style={{ backgroundColor: '#F5F3EE' }}>
          <div className="container-max" style={{ maxWidth: 860, margin: '0 auto' }}>
            <ScrollReveal>
              <p style={{ fontFamily: 'Outfit', fontSize: '16px', fontWeight: 300, color: '#5C5C5A', lineHeight: 1.9, marginBottom: 48 }}>
                Our property management services cover every dimension of community operations — from board governance and vendor relations to maintenance coordination and 24/7 emergency response. With 19+ years of New Jersey experience, we know what communities need before they ask.
              </p>
            </ScrollReveal>
            {propertyServices.map((s) => (
              <AccordionItem key={s.name} name={s.name} body={s.body} />
            ))}
          </div>
        </section>

        <section style={{ backgroundColor: '#F5F3EE', padding: '120px 0', textAlign: 'center' }} className="services-divider-band">
          <div className="container-max">
            <ScrollReveal>
              <h2 style={{
                fontFamily: 'Libre Baskerville, Georgia, serif',
                fontStyle: 'italic',
                fontSize: 'clamp(48px, 7vw, 80px)',
                color: '#1A1A18',
                fontWeight: 400,
                lineHeight: 1.1,
              }}>
                Financial Services.
              </h2>
            </ScrollReveal>
          </div>
        </section>

        <section className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
          <div className="container-max" style={{ maxWidth: 860, margin: '0 auto' }}>
            <ScrollReveal>
              <p style={{ fontFamily: 'Outfit', fontSize: '16px', fontWeight: 300, color: '#5C5C5A', lineHeight: 1.9, marginBottom: 48 }}>
                Our financial services division brings 25+ years of accounting expertise to every community we serve. GAAP-compliant reporting, auditable records, and proactive financial planning — the standard every board deserves.
              </p>
            </ScrollReveal>
            {financialServices.map((s) => (
              <AccordionItem key={s.name} name={s.name} body={s.body} />
            ))}
          </div>
        </section>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .services-page-root {
            padding-top: 64px !important;
          }
          .services-hero-band,
          .services-divider-band {
            padding: 88px 0 !important;
          }
        }
        @media (max-width: 480px) {
          .services-hero-band,
          .services-divider-band {
            padding: 72px 0 !important;
          }
        }
      `}</style>
    </main>
  );
}
