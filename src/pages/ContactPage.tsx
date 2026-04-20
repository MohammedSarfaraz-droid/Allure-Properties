import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail } from 'lucide-react';
import ScrollReveal from '../components/ui/ScrollReveal';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  community: string;
  message: string;
}

function FormField({
  label,
  type = 'text',
  placeholder,
  register,
  name,
  multiline = false,
}: {
  label: string;
  type?: string;
  placeholder: string;
  register: ReturnType<typeof useForm<FormData>>['register'];
  name: keyof FormData;
  multiline?: boolean;
}) {
  const inputStyle: React.CSSProperties = {
    width: '100%',
    fontFamily: 'Outfit, system-ui, sans-serif',
    fontSize: '15px',
    fontWeight: 300,
    color: '#1A1A18',
    backgroundColor: 'transparent',
    border: 'none',
    borderBottom: '1px solid #DDD8CF',
    padding: '12px 0',
    outline: 'none',
    resize: 'none',
    transition: 'border-color 300ms ease',
  };

  return (
    <div style={{ marginBottom: 32 }}>
      <label style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#9C9C9A', display: 'block', marginBottom: 8 }}>
        {label}
      </label>
      {multiline ? (
        <textarea
          {...register(name)}
          placeholder={placeholder}
          rows={4}
          style={{ ...inputStyle, display: 'block' }}
          onFocus={(e) => { (e.target as HTMLElement).style.borderBottomColor = '#2C4A3E'; }}
          onBlur={(e) => { (e.target as HTMLElement).style.borderBottomColor = '#DDD8CF'; }}
        />
      ) : (
        <input
          {...register(name)}
          type={type}
          placeholder={placeholder}
          style={{ ...inputStyle, display: 'block' }}
          onFocus={(e) => { (e.target as HTMLElement).style.borderBottomColor = '#2C4A3E'; }}
          onBlur={(e) => { (e.target as HTMLElement).style.borderBottomColor = '#DDD8CF'; }}
        />
      )}
    </div>
  );
}

export default function ContactPage() {
  const { register, handleSubmit, formState: { isSubmitting, isSubmitSuccessful }, reset } = useForm<FormData>();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1000));
    console.log(data);
    reset();
  };

  return (
    <main>
      <div style={{ paddingTop: 72 }}>
        <section className="section-padding">
          <div className="container-max">
            <ScrollReveal>
              <p className="overline" style={{ marginBottom: 16 }}>Get in Touch</p>
              <h1 style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 400, color: '#1A1A18', lineHeight: 1.1, marginBottom: 64 }}>
                Contact Our Team.
              </h1>
            </ScrollReveal>

            <div style={{ display: 'grid', gridTemplateColumns: '58% 42%', gap: 64 }} className="contact-grid">
              <ScrollReveal>
                <div style={{ backgroundColor: '#FFFFFF', padding: 48, border: '1px solid #DDD8CF' }} className="contact-form-card">
                  {isSubmitSuccessful ? (
                    <div style={{ textAlign: 'center', padding: '40px 0' }}>
                      <p style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontStyle: 'italic', fontSize: '28px', color: '#2C4A3E', marginBottom: 16 }}>
                        Thank you.
                      </p>
                      <p style={{ fontFamily: 'Outfit', fontSize: '15px', fontWeight: 300, color: '#5C5C5A' }}>
                        We'll be in touch within one business day.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)}>
                      <FormField label="Full Name" placeholder="Your full name" register={register} name="fullName" />
                      <FormField label="Email Address" type="email" placeholder="your@email.com" register={register} name="email" />
                      <FormField label="Phone Number" type="tel" placeholder="(973) 000-0000" register={register} name="phone" />
                      <FormField label="Community / Property" placeholder="Community or property name" register={register} name="community" />
                      <FormField label="Message" placeholder="How can we help?" register={register} name="message" multiline />
                      <button
                        type="submit"
                        className="btn-forest"
                        disabled={isSubmitting}
                        style={{ width: '100%', padding: '16px', marginTop: 8 }}
                      >
                        {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                      </button>
                    </form>
                  )}
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <div>
                  <p className="overline" style={{ marginBottom: 16 }}>Reach Us</p>
                  <h2 style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontSize: 'clamp(32px, 3.5vw, 44px)', color: '#1A1A18', lineHeight: 1.2, marginBottom: 40 }}>
                    We're Here for You.
                  </h2>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 40 }}>
                    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                      <MapPin size={16} strokeWidth={1} color="#2C4A3E" style={{ marginTop: 2, flexShrink: 0 }} />
                      <div>
                        <p style={{ fontFamily: 'Outfit', fontSize: '13px', fontWeight: 300, color: '#5C5C5A', lineHeight: 1.6 }}>PO Box 364, Hamburg NJ 07419 (Mailing)</p>
                        <p style={{ fontFamily: 'Outfit', fontSize: '13px', fontWeight: 300, color: '#5C5C5A', lineHeight: 1.6 }}>1 Route 94, Suite B, Vernon NJ 07462 (Office)</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                      <Phone size={16} strokeWidth={1} color="#2C4A3E" style={{ flexShrink: 0 }} />
                      <div>
                        <p style={{ fontFamily: 'Outfit', fontSize: '13px', fontWeight: 300, color: '#5C5C5A' }}>973.823.0593 (Office) · 973.209.0257 (Fax)</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                      <Mail size={16} strokeWidth={1} color="#2C4A3E" style={{ flexShrink: 0 }} />
                      <p style={{ fontFamily: 'Outfit', fontSize: '13px', fontWeight: 300, color: '#5C5C5A' }}>manager@allurepropertiesgroup.com</p>
                    </div>
                  </div>

                  <div style={{ backgroundColor: '#F5F3EE', padding: '24px', marginBottom: 40, display: 'flex', alignItems: 'center', gap: 16 }} className="contact-emergency-card">
                    <span style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: '#C9B99A',
                      display: 'inline-block',
                      animation: 'pulse-dot 2s ease-in-out infinite',
                      flexShrink: 0,
                    }} />
                    <div>
                      <p style={{ fontFamily: 'Outfit', fontSize: '10px', fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#2C4A3E', marginBottom: 4 }}>
                        24/7 Emergency
                      </p>
                      <p style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontSize: 'clamp(24px, 3vw, 36px)', color: '#1A1A18', lineHeight: 1 }}>
                        888.245.2440
                      </p>
                    </div>
                  </div>

                  <div style={{ aspectRatio: '3/4', maxHeight: 320, overflow: 'hidden', border: '1px solid #C9B99A', boxShadow: '4px 4px 0 rgba(201,185,154,0.2)' }}>
                    <img
                      src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
                      alt="Office building exterior"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      loading="lazy"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .contact-form-card {
            padding: 36px !important;
          }
        }
        @media (max-width: 768px) {
          .contact-form-card {
            padding: 24px !important;
          }
          .contact-emergency-card {
            align-items: flex-start !important;
          }
        }
        @media (max-width: 480px) {
          .contact-form-card {
            padding: 20px 16px !important;
          }
        }
      `}</style>
    </main>
  );
}
