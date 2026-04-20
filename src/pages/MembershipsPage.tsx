import { useEffect } from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';

const associations = [
  {
    name: 'Community Associations Institute',
    abbr: 'CAI',
    paragraphs: [
      'The Community Associations Institute is the leading authority on community association governance and management, serving homeowners, volunteers, and professionals across the United States. As a CAI member, Allure Properties Group demonstrates its commitment to the highest professional standards in HOA and condominium management.',
      'Our CAI membership connects us to a network of best practices, continuing education, and professional resources that directly benefit the communities we serve. From fair housing compliance to reserve funding strategies, CAI keeps our team current on every dimension of responsible community management.',
    ],
    pullQuote: 'CAI membership means we\'re held to standards that protect communities — not just serve them.',
    bg: '#F5F3EE',
  },
  {
    name: 'Institute of Real Estate Management',
    abbr: 'IREM',
    paragraphs: [
      'IREM is a global community of real estate managers committed to ethical business practices and superior property performance. IREM-affiliated professionals operate under a Code of Professional Ethics and engage in ongoing education to maintain their affiliation standing.',
      'For Allure Properties Group, IREM affiliation represents our commitment to managing real estate assets with the discipline and accountability that property owners deserve. Every IREM-affiliated professional on our team is held to standards that transcend local norms.',
    ],
    pullQuote: 'IREM affiliation isn\'t honorary — it requires ongoing education and ethical accountability.',
    bg: '#FFFFFF',
  },
  {
    name: 'New Jersey Apartment Association',
    abbr: 'NJAA',
    paragraphs: [
      'The New Jersey Apartment Association represents the rental housing industry in New Jersey, advocating for property owners and managers at the state and local level. NJAA membership keeps Allure current on legislative changes, regulatory updates, and industry best practices specific to New Jersey.',
      'Our NJAA membership ensures that every tenant management engagement we handle is grounded in full compliance with New Jersey landlord-tenant law — protecting both property owners and residents.',
    ],
    pullQuote: 'New Jersey has some of the most complex landlord-tenant law in the country. NJAA keeps us sharp.',
    bg: '#F5F3EE',
  },
  {
    name: 'The NJ Cooperator',
    abbr: 'NJ Cooperators',
    paragraphs: [
      'The NJ Cooperator serves condominium and cooperative housing professionals across New Jersey, providing education, connections, and industry resources. Our participation in the Cooperator community deepens our expertise in condominium governance and cooperative housing management.',
      'Condominium and co-op management carries unique legal, financial, and governance complexities. Our connection to the Cooperator community ensures our team has the specialized knowledge these property types demand.',
    ],
    pullQuote: 'Condominiums and cooperatives require specialized expertise — the Cooperator community keeps ours sharp.',
    bg: '#FFFFFF',
  },
];

export default function MembershipsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <div style={{ paddingTop: 72 }} className="memberships-page-root">
        <section style={{ backgroundColor: '#2C4A3E', padding: '80px 0' }} className="memberships-hero-band">
          <div className="container-max">
            <ScrollReveal>
              <p style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9B99A', marginBottom: 20 }}>
                Professional Affiliations
              </p>
              <h1 style={{
                fontFamily: 'Libre Baskerville, Georgia, serif',
                fontSize: 'clamp(40px, 5.5vw, 72px)',
                fontWeight: 400,
                color: '#FFFFFF',
                lineHeight: 1.1,
              }}>
                Industry Standards We Uphold.
              </h1>
            </ScrollReveal>
          </div>
        </section>

        {associations.map((assoc) => (
          <section key={assoc.abbr} className="section-padding" style={{ backgroundColor: assoc.bg }}>
            <div className="container-max" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <ScrollReveal>
                <div style={{ marginBottom: 24 }}>
                  <span style={{ fontFamily: 'Outfit', fontSize: '11px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9C9C9A' }}>
                    Member
                  </span>
                </div>
                <h2 style={{
                  fontFamily: 'Libre Baskerville, Georgia, serif',
                  fontSize: 'clamp(32px, 4vw, 48px)',
                  color: '#1A1A18',
                  lineHeight: 1.2,
                  marginBottom: 40,
                  maxWidth: 600,
                }}>
                  {assoc.name}
                </h2>

                <div style={{ maxWidth: 600, margin: '0 auto' }}>
                  {assoc.paragraphs.map((para, i) => (
                    <p key={i} style={{ fontFamily: 'Outfit', fontSize: '16px', fontWeight: 300, color: '#5C5C5A', lineHeight: 1.9, marginBottom: 20, textAlign: 'left' }}>
                      {para}
                    </p>
                  ))}

                  <div style={{
                    borderLeft: '3px solid #C9B99A',
                    paddingLeft: 24,
                    margin: '40px 0',
                    textAlign: 'left',
                    maxWidth: 480,
                  }} className="memberships-quote-block">
                    <p style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontStyle: 'italic', fontSize: '24px', color: '#5C5C5A', lineHeight: 1.5, margin: 0 }}>
                      "{assoc.pullQuote}"
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .memberships-page-root {
            padding-top: 64px !important;
          }
          .memberships-hero-band {
            padding: 64px 0 !important;
          }
          .memberships-quote-block {
            padding-left: 16px !important;
            margin: 28px 0 !important;
          }
        }
      `}</style>
    </main>
  );
}
