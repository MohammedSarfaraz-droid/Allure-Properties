import ScrollReveal from '../ui/ScrollReveal';

export default function BrandPhilosophy() {
  return (
    <section style={{ backgroundColor: '#FFFFFF', padding: '80px 0' }}>
      <div className="container-max" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <ScrollReveal>
          <p style={{
            fontFamily: 'Libre Baskerville, Georgia, serif',
            fontStyle: 'italic',
            fontSize: 'clamp(22px, 3vw, 36px)',
            color: '#5C5C5A',
            maxWidth: 760,
            lineHeight: 1.5,
            textAlign: 'center',
          }}>
            "We manage the properties our clients trust most — and account for every dollar with the precision of a fiduciary, not just a vendor."
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div style={{ width: 40, height: 1, backgroundColor: '#C9B99A', marginTop: 32 }} />
        </ScrollReveal>
      </div>
    </section>
  );
}
