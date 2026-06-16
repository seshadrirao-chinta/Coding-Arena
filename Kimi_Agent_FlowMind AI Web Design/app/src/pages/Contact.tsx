import { useRef, useLayoutEffect, useState } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { useTheme } from '@/hooks/useTheme';
import Navbar from '@/components/Navbar';
import { Mail, Phone, MapPin, Clock, CheckCircle } from 'lucide-react';

export default function Contact() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(heroRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
      );

      gsap.fromTo(infoRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.2 }
      );

      const fields = formRef.current?.querySelectorAll('.form-field');
      if (fields) {
        gsap.fromTo(fields,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.06, duration: 0.5, ease: 'power2.out', delay: 0.3 }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div style={{ backgroundColor: isDark ? '#2B2B32' : '#B8B9C2', minHeight: '100vh' }}>
      <Navbar />

      {/* Hero */}
      <div ref={heroRef} className="pt-32 pb-12 px-[6vw]">
        <span className="text-caption block mb-4" style={{ color: isDark ? 'rgba(230,231,235,0.5)' : 'rgba(20,20,25,0.5)' }}>
          CONTACT
        </span>
        <h1
          className="text-editorial text-4xl md:text-5xl mb-4"
          style={{ color: isDark ? '#E6E7EB' : '#141419' }}
        >
          Let's talk
        </h1>
        <p
          className="text-base max-w-xl"
          style={{ color: isDark ? 'rgba(230,231,235,0.7)' : 'rgba(20,20,25,0.65)' }}
        >
          Whether you want a demo, have questions, or are ready to get started—we're here to help.
        </p>
      </div>

      {/* Content */}
      <div className="px-[6vw] pb-24">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Contact Info */}
          <div ref={infoRef} className="lg:w-[35%]">
            <div className="space-y-8">
              <div>
                <h3
                  className="text-editorial text-xs mb-4"
                  style={{ color: isDark ? '#E6E7EB' : '#141419' }}
                >
                  CONTACT INFO
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Mail size={18} style={{ color: isDark ? 'rgba(230,231,235,0.5)' : 'rgba(20,20,25,0.45)' }} />
                    <span className="text-sm" style={{ color: isDark ? 'rgba(230,231,235,0.8)' : 'rgba(20,20,25,0.7)' }}>
                      hello@flowmind.ai
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone size={18} style={{ color: isDark ? 'rgba(230,231,235,0.5)' : 'rgba(20,20,25,0.45)' }} />
                    <span className="text-sm" style={{ color: isDark ? 'rgba(230,231,235,0.8)' : 'rgba(20,20,25,0.7)' }}>
                      +1 (555) 000-0000
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <MapPin size={18} style={{ color: isDark ? 'rgba(230,231,235,0.5)' : 'rgba(20,20,25,0.45)' }} />
                    <span className="text-sm" style={{ color: isDark ? 'rgba(230,231,235,0.8)' : 'rgba(20,20,25,0.7)' }}>
                      San Francisco, CA
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Clock size={18} style={{ color: isDark ? 'rgba(230,231,235,0.5)' : 'rgba(20,20,25,0.45)' }} />
                    <span className="text-sm" style={{ color: isDark ? 'rgba(230,231,235,0.8)' : 'rgba(20,20,25,0.7)' }}>
                      Mon–Fri, 9am–6pm PT
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3
                  className="text-editorial text-xs mb-4"
                  style={{ color: isDark ? '#E6E7EB' : '#141419' }}
                >
                  RESPONSE TIME
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: isDark ? 'rgba(230,231,235,0.7)' : 'rgba(20,20,25,0.65)' }}
                >
                  We typically respond within 2 business hours for demo requests and within 24 hours for general inquiries.
                </p>
              </div>

              {/* YC Badge */}
              <div
                className="inline-flex items-center gap-3 px-4 py-3 border"
                style={{ borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(20,20,25,0.15)' }}
              >
                <span className="text-caption" style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.55)' }}>
                  BACKED BY
                </span>
                <span
                  className="text-editorial text-sm"
                  style={{ color: isDark ? '#E6E7EB' : '#141419' }}
                >
                  Y COMBINATOR
                </span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="lg:w-[65%] space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="form-field">
                <label className="text-caption block mb-2" style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.55)' }}>
                  NAME
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 text-sm bg-transparent border outline-none transition-colors"
                  style={{
                    color: isDark ? '#E6E7EB' : '#141419',
                    borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(20,20,25,0.2)',
                  }}
                />
              </div>
              <div className="form-field">
                <label className="text-caption block mb-2" style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.55)' }}>
                  WORK EMAIL
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 text-sm bg-transparent border outline-none transition-colors"
                  style={{
                    color: isDark ? '#E6E7EB' : '#141419',
                    borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(20,20,25,0.2)',
                  }}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="form-field">
                <label className="text-caption block mb-2" style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.55)' }}>
                  COMPANY
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 text-sm bg-transparent border outline-none transition-colors"
                  style={{
                    color: isDark ? '#E6E7EB' : '#141419',
                    borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(20,20,25,0.2)',
                  }}
                />
              </div>
              <div className="form-field">
                <label className="text-caption block mb-2" style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.55)' }}>
                  TEAM SIZE
                </label>
                <select
                  className="w-full px-4 py-3 text-sm bg-transparent border outline-none transition-colors"
                  style={{
                    color: isDark ? '#E6E7EB' : '#141419',
                    borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(20,20,25,0.2)',
                  }}
                >
                  <option value="">Select team size</option>
                  <option value="1-10">1-10</option>
                  <option value="11-50">11-50</option>
                  <option value="51-200">51-200</option>
                  <option value="201-1000">201-1000</option>
                  <option value="1000+">1000+</option>
                </select>
              </div>
            </div>
            <div className="form-field">
              <label className="text-caption block mb-2" style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.55)' }}>
                INTERESTED IN
              </label>
              <select
                className="w-full px-4 py-3 text-sm bg-transparent border outline-none transition-colors"
                style={{
                  color: isDark ? '#E6E7EB' : '#141419',
                  borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(20,20,25,0.2)',
                }}
              >
                <option value="">Select an option</option>
                <option value="demo">Product demo</option>
                <option value="trial">Free trial</option>
                <option value="enterprise">Enterprise plan</option>
                <option value="partnership">Partnership</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-field">
              <label className="text-caption block mb-2" style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.55)' }}>
                MESSAGE
              </label>
              <textarea
                rows={5}
                className="w-full px-4 py-3 text-sm bg-transparent border outline-none transition-colors resize-none"
                style={{
                  color: isDark ? '#E6E7EB' : '#141419',
                  borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(20,20,25,0.2)',
                }}
              />
            </div>
            <div className="form-field">
              <button
                type="submit"
                className="text-sm font-medium px-8 py-3 border transition-all hover:opacity-80 flex items-center gap-2"
                style={{
                  color: isDark ? '#E6E7EB' : '#141419',
                  borderColor: isDark ? 'rgba(255,255,255,0.3)' : 'rgba(20,20,25,0.3)',
                }}
              >
                {submitted ? (
                  <>
                    <CheckCircle size={16} />
                    Message sent!
                  </>
                ) : (
                  'Send message'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer
        className="px-[6vw] py-10 border-t"
        style={{
          borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(20,20,25,0.1)',
        }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex flex-wrap gap-6">
            {['Product', 'Security', 'Pricing', 'Privacy', 'Terms'].map(label => (
              <Link
                key={label}
                to={label === 'Product' ? '/product' : label === 'Security' ? '/product#security' : label === 'Pricing' ? '/pricing' : '#'}
                className="text-sm transition-opacity hover:opacity-70"
                style={{ color: isDark ? 'rgba(230,231,235,0.7)' : 'rgba(20,20,25,0.65)' }}
              >
                {label}
              </Link>
            ))}
          </div>
          <div
            className="text-caption"
            style={{ color: isDark ? 'rgba(230,231,235,0.45)' : 'rgba(20,20,25,0.4)' }}
          >
            © 2026 FlowMind AI — Backed by Y Combinator
          </div>
        </div>
      </footer>
    </div>
  );
}