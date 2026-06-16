import { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { useTheme } from '@/hooks/useTheme';
import Navbar from '@/components/Navbar';
import { Target, Eye, Rocket } from 'lucide-react';

const values = [
  { icon: Target, title: 'MISSION', desc: 'To eliminate knowledge loss in organizations. Every decision, conversation, and document should be preserved and accessible—empowering teams to build on past learning instead of repeating it.' },
  { icon: Eye, title: 'VISION', desc: 'A world where organizational memory is as reliable as personal memory. Where joining a team means inheriting its full context, and where no insight is ever lost to time.' },
  { icon: Rocket, title: 'STORY', desc: 'FlowMind was born from a simple observation: teams spend more time searching for information than acting on it. Founded in 2024 and backed by Y Combinator, we are building the memory layer that every modern company needs.' },
];

export default function About() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const heroRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const ycRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(heroRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
      );

      const cards = valuesRef.current?.querySelectorAll('.value-card');
      if (cards) {
        gsap.fromTo(cards,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.12,
            scrollTrigger: { trigger: valuesRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
          }
        );
      }

      gsap.fromTo(ycRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1,
          scrollTrigger: { trigger: ycRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div style={{ backgroundColor: isDark ? '#2B2B32' : '#B8B9C2', minHeight: '100vh' }}>
      <Navbar />

      {/* Hero */}
      <div ref={heroRef} className="pt-32 pb-20 px-[6vw]">
        <span className="text-caption block mb-4" style={{ color: isDark ? 'rgba(230,231,235,0.5)' : 'rgba(20,20,25,0.5)' }}>
          ABOUT
        </span>
        <h1
          className="text-editorial text-4xl md:text-5xl lg:text-6xl mb-6 max-w-3xl"
          style={{ color: isDark ? '#E6E7EB' : '#141419' }}
        >
          Building the memory layer for modern teams
        </h1>
        <p
          className="text-base md:text-lg leading-relaxed max-w-2xl"
          style={{ color: isDark ? 'rgba(230,231,235,0.75)' : 'rgba(20,20,25,0.7)' }}
        >
          FlowMind is an AI-powered knowledge assistant that captures, organizes, and preserves your team's most valuable asset: institutional knowledge.
        </p>
      </div>

      {/* Values */}
      <div ref={valuesRef} className="px-[6vw] pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="value-card">
              <Icon
                size={28}
                className="mb-5"
                style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.5)' }}
              />
              <h3
                className="text-editorial text-sm mb-4"
                style={{ color: isDark ? '#E6E7EB' : '#141419' }}
              >
                {title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: isDark ? 'rgba(230,231,235,0.7)' : 'rgba(20,20,25,0.65)' }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* YC Section */}
      <div ref={ycRef} className="px-[6vw] pb-24">
        <div
          className="p-8 md:p-12 border text-center"
          style={{
            borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(20,20,25,0.12)',
            backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.5)',
          }}
        >
          <span
            className="text-editorial text-sm block mb-4"
            style={{ color: isDark ? '#E6E7EB' : '#141419' }}
          >
            BACKED BY Y COMBINATOR
          </span>
          <p
            className="text-sm leading-relaxed max-w-2xl mx-auto mb-8"
            style={{ color: isDark ? 'rgba(230,231,235,0.7)' : 'rgba(20,20,25,0.65)' }}
          >
            Y Combinator is the world's most prestigious startup accelerator. Being part of YC means access to unparalleled mentorship, network, and resources. It is a signal of quality that the world's best engineers, investors, and customers recognize and trust.
          </p>
          <Link
            to="/contact"
            className="inline-block text-sm font-medium px-6 py-3 border transition-all hover:opacity-80"
            style={{
              color: isDark ? '#E6E7EB' : '#141419',
              borderColor: isDark ? 'rgba(255,255,255,0.25)' : 'rgba(20,20,25,0.25)',
            }}
          >
            Join our team — We're hiring
          </Link>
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