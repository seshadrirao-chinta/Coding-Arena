import { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '@/hooks/useTheme';
import Navbar from '@/components/Navbar';
import {
  Search, FileText, Network, Lightbulb, Puzzle, ShieldCheck,
  BarChart3, Users, MessageSquare, Headphones, Settings, Zap
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: Search, title: 'AI Search', desc: 'Find anything across all your company documents, meetings, and emails with semantic search powered by state-of-the-art language models.' },
  { icon: FileText, title: 'Meeting Summaries', desc: 'Automatic transcription and summarization of every meeting. Key decisions, action items, and context—preserved without effort.' },
  { icon: Network, title: 'Knowledge Graph', desc: 'Your company knowledge visualized as an interconnected graph. See relationships between people, projects, documents, and decisions.' },
  { icon: Lightbulb, title: 'Smart Recommendations', desc: 'FlowMind surfaces relevant documents and context before you even search—based on what you are working on right now.' },
  { icon: Puzzle, title: 'Multi-tool Integrations', desc: 'Connect Slack, Google Drive, Notion, Jira, GitHub, Microsoft Teams, and 50+ more tools in minutes.' },
  { icon: Users, title: 'Team Memory', desc: 'New team members get up to speed in days, not months. Your institutional knowledge stays when people move on.' },
  { icon: ShieldCheck, title: 'Enterprise Security', desc: 'SOC 2 Type II certified, GDPR compliant, end-to-end encryption, and role-based access controls.' },
  { icon: BarChart3, title: 'Analytics', desc: 'Understand how knowledge flows through your organization. Identify gaps, bottlenecks, and opportunities.' },
];

const useCases = [
  { icon: Zap, title: 'Engineering Teams', desc: 'Preserve technical decisions, architecture discussions, and incident post-mortems. Never rebuild lost context.' },
  { icon: MessageSquare, title: 'Product Teams', desc: 'Keep user research, feature specs, and roadmap decisions connected and discoverable.' },
  { icon: Headphones, title: 'Customer Support', desc: 'Instant access to past tickets, solutions, and product knowledge. Resolve issues faster.' },
  { icon: Settings, title: 'Operations', desc: 'Document processes, SOPs, and vendor relationships. Maintain continuity across team changes.' },
];

export default function Product() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const usecasesRef = useRef<HTMLDivElement>(null);
  const securityRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(heroRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
      );

      const featureCards = featuresRef.current?.querySelectorAll('.feature-card');
      if (featureCards) {
        gsap.fromTo(featureCards,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.08,
            scrollTrigger: { trigger: featuresRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
          }
        );
      }

      const usecaseCards = usecasesRef.current?.querySelectorAll('.usecase-card');
      if (usecaseCards) {
        gsap.fromTo(usecaseCards,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.1,
            scrollTrigger: { trigger: usecasesRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
          }
        );
      }

      gsap.fromTo(securityRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1,
          scrollTrigger: { trigger: securityRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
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
        <div className="max-w-4xl">
          <span className="text-caption block mb-4" style={{ color: isDark ? 'rgba(230,231,235,0.5)' : 'rgba(20,20,25,0.5)' }}>
            PRODUCT
          </span>
          <h1
            className="text-editorial text-4xl md:text-5xl lg:text-6xl mb-6"
            style={{ color: isDark ? '#E6E7EB' : '#141419' }}
          >
            Your team's collective memory
          </h1>
          <p
            className="text-base md:text-lg leading-relaxed max-w-2xl mb-8"
            style={{ color: isDark ? 'rgba(230,231,235,0.75)' : 'rgba(20,20,25,0.7)' }}
          >
            FlowMind captures, organizes, and preserves every important conversation, document, and decision—so your team can focus on moving forward, not searching backward.
          </p>
          <Link
            to="/contact"
            className="inline-block text-sm font-medium px-6 py-3 border transition-all hover:opacity-80"
            style={{
              color: isDark ? '#E6E7EB' : '#141419',
              borderColor: isDark ? 'rgba(255,255,255,0.25)' : 'rgba(20,20,25,0.25)',
            }}
          >
            Request a demo
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div ref={featuresRef} className="px-[6vw] pb-24">
        <h2
          className="text-editorial text-2xl md:text-3xl mb-12"
          style={{ color: isDark ? '#E6E7EB' : '#141419' }}
        >
          FEATURES
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="feature-card p-6 border transition-all hover:border-opacity-40"
              style={{
                borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(20,20,25,0.12)',
                backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.5)',
              }}
            >
              <Icon
                size={24}
                className="mb-4"
                style={{ color: isDark ? 'rgba(230,231,235,0.7)' : 'rgba(20,20,25,0.6)' }}
              />
              <h3
                className="text-editorial text-sm mb-3"
                style={{ color: isDark ? '#E6E7EB' : '#141419' }}
              >
                {title}
              </h3>
              <p
                className="text-xs leading-relaxed"
                style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.6)' }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Use Cases */}
      <div id="usecases" ref={usecasesRef} className="px-[6vw] pb-24">
        <h2
          className="text-editorial text-2xl md:text-3xl mb-12"
          style={{ color: isDark ? '#E6E7EB' : '#141419' }}
        >
          USE CASES
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {useCases.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="usecase-card flex gap-5 p-6 border transition-all hover:border-opacity-40"
              style={{
                borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(20,20,25,0.12)',
                backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.5)',
              }}
            >
              <Icon
                size={24}
                className="flex-shrink-0 mt-1"
                style={{ color: isDark ? 'rgba(230,231,235,0.7)' : 'rgba(20,20,25,0.6)' }}
              />
              <div>
                <h3
                  className="text-editorial text-sm mb-2"
                  style={{ color: isDark ? '#E6E7EB' : '#141419' }}
                >
                  {title}
                </h3>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.6)' }}
                >
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div id="security" ref={securityRef} className="px-[6vw] pb-24">
        <div
          className="p-8 md:p-12 border"
          style={{
            borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(20,20,25,0.12)',
            backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.5)',
          }}
        >
          <ShieldCheck size={32} className="mb-4" style={{ color: isDark ? 'rgba(230,231,235,0.7)' : 'rgba(20,20,25,0.6)' }} />
          <h2
            className="text-editorial text-2xl md:text-3xl mb-4"
            style={{ color: isDark ? '#E6E7EB' : '#141419' }}
          >
            SECURITY
          </h2>
          <p
            className="text-sm leading-relaxed max-w-3xl mb-8"
            style={{ color: isDark ? 'rgba(230,231,235,0.75)' : 'rgba(20,20,25,0.7)' }}
          >
            Enterprise-grade security is not an afterthought—it's foundational. FlowMind is built with security and privacy at every layer.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'SOC 2 Type II', desc: 'Independently audited security controls' },
              { title: 'End-to-End Encryption', desc: 'Your data is encrypted at rest and in transit' },
              { title: 'Role-Based Access', desc: 'Granular permissions and team controls' },
            ].map(item => (
              <div key={item.title}>
                <h4 className="text-editorial text-xs mb-2" style={{ color: isDark ? '#E6E7EB' : '#141419' }}>
                  {item.title}
                </h4>
                <p className="text-xs" style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.6)' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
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