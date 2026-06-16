import { useRef, useLayoutEffect, useState } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '@/hooks/useTheme';
import { Mail, MapPin, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ContactFooter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [submitted, setSubmitted] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const left = leftRef.current;
    const form = formRef.current;
    const footer = footerRef.current;
    if (!section || !left || !form || !footer) return;

    const ctx = gsap.context(() => {
      // Flowing section - reveal on scroll
      gsap.fromTo(left,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 45%',
            scrub: true,
          },
        }
      );

      const formFields = form.querySelectorAll('.form-field');
      gsap.fromTo(formFields,
        { y: 24, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.08,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 40%',
            scrub: true,
          },
        }
      );

      gsap.fromTo(footer,
        { opacity: 0 },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: footer,
            start: 'top 90%',
            end: 'top 70%',
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div ref={sectionRef}>
      {/* Contact Section */}
      <section
        className="min-h-screen px-[6vw] py-[12vh]"
        style={{ backgroundColor: isDark ? '#2B2B32' : '#B8B9C2' }}
      >
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left Column */}
          <div ref={leftRef} className="lg:w-[40%]">
            <h2
              className="text-editorial text-3xl md:text-4xl lg:text-5xl mb-6"
              style={{ color: isDark ? '#E6E7EB' : '#141419' }}
            >
              Let's build your team memory.
            </h2>
            <p
              className="text-sm md:text-base leading-relaxed mb-10"
              style={{ color: isDark ? 'rgba(230,231,235,0.75)' : 'rgba(20,20,25,0.7)' }}
            >
              Tell us what you're working with. We'll recommend a rollout plan, security setup, and onboarding timeline.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <Mail size={18} style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.5)' }} />
                <span className="text-sm" style={{ color: isDark ? 'rgba(230,231,235,0.8)' : 'rgba(20,20,25,0.7)' }}>
                  hello@flowmind.ai
                </span>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={18} style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.5)' }} />
                <span className="text-sm" style={{ color: isDark ? 'rgba(230,231,235,0.8)' : 'rgba(20,20,25,0.7)' }}>
                  +1 (555) 000-0000
                </span>
              </div>
              <div className="flex items-center gap-4">
                <MapPin size={18} style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.5)' }} />
                <span className="text-sm" style={{ color: isDark ? 'rgba(230,231,235,0.8)' : 'rgba(20,20,25,0.7)' }}>
                  San Francisco, CA
                </span>
              </div>
            </div>

            {/* YC Badge */}
            <div
              className="mt-10 inline-flex items-center gap-3 px-4 py-3 border"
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

          {/* Right Column - Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="lg:w-[60%] space-y-5"
          >
            <div className="form-field">
              <label className="text-caption block mb-2" style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.55)' }}>
                NAME
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 text-sm bg-transparent border outline-none transition-colors focus:border-opacity-60"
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
                className="w-full px-4 py-3 text-sm bg-transparent border outline-none transition-colors focus:border-opacity-60"
                style={{
                  color: isDark ? '#E6E7EB' : '#141419',
                  borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(20,20,25,0.2)',
                }}
              />
            </div>
            <div className="form-field">
              <label className="text-caption block mb-2" style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.55)' }}>
                COMPANY
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 text-sm bg-transparent border outline-none transition-colors focus:border-opacity-60"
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
                className="w-full px-4 py-3 text-sm bg-transparent border outline-none transition-colors focus:border-opacity-60"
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
            <div className="form-field">
              <label className="text-caption block mb-2" style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.55)' }}>
                MESSAGE
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 text-sm bg-transparent border outline-none transition-colors focus:border-opacity-60 resize-none"
                style={{
                  color: isDark ? '#E6E7EB' : '#141419',
                  borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(20,20,25,0.2)',
                }}
              />
            </div>
            <div className="form-field">
              <button
                type="submit"
                className="text-sm font-medium px-8 py-3 border transition-all hover:opacity-80"
                style={{
                  color: isDark ? '#E6E7EB' : '#141419',
                  borderColor: isDark ? 'rgba(255,255,255,0.3)' : 'rgba(20,20,25,0.3)',
                }}
              >
                {submitted ? 'Message sent!' : 'Send message'}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer
        ref={footerRef}
        className="px-[6vw] py-10 border-t"
        style={{
          backgroundColor: isDark ? '#2B2B32' : '#B8B9C2',
          borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(20,20,25,0.1)',
        }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex flex-wrap gap-6">
            {[
              { label: 'Product', href: '/product' },
              { label: 'Security', href: '/product#security' },
              { label: 'Pricing', href: '/pricing' },
              { label: 'Privacy', href: '#' },
              { label: 'Terms', href: '#' },
            ].map(link => (
              <Link
                key={link.label}
                to={link.href}
                className="text-sm transition-opacity hover:opacity-70"
                style={{ color: isDark ? 'rgba(230,231,235,0.7)' : 'rgba(20,20,25,0.65)' }}
              >
                {link.label}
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