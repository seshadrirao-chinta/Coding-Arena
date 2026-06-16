import { useRef, useLayoutEffect, useState } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { useTheme } from '@/hooks/useTheme';
import Navbar from '@/components/Navbar';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'STARTER',
    description: 'For small teams getting started',
    monthlyPrice: 49,
    yearlyPrice: 39,
    features: [
      'Up to 25 team members',
      '5 integrations',
      '30-day search history',
      'Meeting summaries',
      'Basic analytics',
      'Email support',
    ],
    cta: 'Start free trial',
  },
  {
    name: 'GROWTH',
    description: 'For growing companies',
    monthlyPrice: 149,
    yearlyPrice: 119,
    popular: true,
    features: [
      'Up to 150 team members',
      'Unlimited integrations',
      'Unlimited search history',
      'Advanced meeting insights',
      'Knowledge graph visualization',
      'Priority support',
      'SSO authentication',
      'Custom retention policies',
    ],
    cta: 'Start free trial',
  },
  {
    name: 'ENTERPRISE',
    description: 'For large organizations',
    monthlyPrice: null,
    yearlyPrice: null,
    features: [
      'Unlimited team members',
      'Unlimited integrations',
      'Unlimited search history',
      'Advanced analytics & reports',
      'Custom AI model training',
      'Dedicated success manager',
      'SOC 2 & GDPR compliance',
      'On-premise deployment option',
      'SLA guarantee',
    ],
    cta: 'Contact sales',
  },
];

export default function Pricing() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [isYearly, setIsYearly] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(heroRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
      );

      const cards = cardsRef.current?.querySelectorAll('.pricing-card');
      if (cards) {
        gsap.fromTo(cards,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.12, duration: 0.6, ease: 'power2.out',
            delay: 0.3,
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div style={{ backgroundColor: isDark ? '#2B2B32' : '#B8B9C2', minHeight: '100vh' }}>
      <Navbar />

      {/* Hero */}
      <div ref={heroRef} className="pt-32 pb-12 px-[6vw] text-center">
        <span className="text-caption block mb-4" style={{ color: isDark ? 'rgba(230,231,235,0.5)' : 'rgba(20,20,25,0.5)' }}>
          PRICING
        </span>
        <h1
          className="text-editorial text-4xl md:text-5xl mb-4"
          style={{ color: isDark ? '#E6E7EB' : '#141419' }}
        >
          Simple, transparent pricing
        </h1>
        <p
          className="text-base max-w-xl mx-auto mb-8"
          style={{ color: isDark ? 'rgba(230,231,235,0.7)' : 'rgba(20,20,25,0.65)' }}
        >
          Start free for 14 days. No credit card required.
        </p>

        {/* Toggle */}
        <div className="inline-flex items-center gap-4 p-1 border" style={{ borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(20,20,25,0.2)' }}>
          <button
            onClick={() => setIsYearly(false)}
            className="text-sm px-4 py-2 transition-all"
            style={{
              backgroundColor: !isYearly ? (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(20,20,25,0.1)') : 'transparent',
              color: isDark ? '#E6E7EB' : '#141419',
            }}
          >
            Monthly
          </button>
          <button
            onClick={() => setIsYearly(true)}
            className="text-sm px-4 py-2 transition-all"
            style={{
              backgroundColor: isYearly ? (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(20,20,25,0.1)') : 'transparent',
              color: isDark ? '#E6E7EB' : '#141419',
            }}
          >
            Yearly <span className="text-caption" style={{ color: isDark ? 'rgba(230,231,235,0.5)' : 'rgba(20,20,25,0.5)' }}>(Save 20%)</span>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div ref={cardsRef} className="px-[6vw] pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map(plan => (
            <div
              key={plan.name}
              className="pricing-card p-8 border transition-all hover:border-opacity-40 relative"
              style={{
                borderColor: plan.popular
                  ? (isDark ? 'rgba(230,231,235,0.35)' : 'rgba(20,20,25,0.35)')
                  : (isDark ? 'rgba(255,255,255,0.12)' : 'rgba(20,20,25,0.12)'),
                backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.5)',
              }}
            >
              {plan.popular && (
                <span
                  className="absolute -top-3 left-1/2 -translate-x-1/2 text-caption px-3 py-1"
                  style={{
                    backgroundColor: isDark ? '#E6E7EB' : '#141419',
                    color: isDark ? '#141419' : '#E6E7EB',
                  }}
                >
                  MOST POPULAR
                </span>
              )}
              <h3
                className="text-editorial text-lg mb-2"
                style={{ color: isDark ? '#E6E7EB' : '#141419' }}
              >
                {plan.name}
              </h3>
              <p
                className="text-xs mb-6"
                style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.55)' }}
              >
                {plan.description}
              </p>
              <div className="mb-8">
                {plan.monthlyPrice ? (
                  <>
                    <span
                      className="text-editorial text-4xl"
                      style={{ color: isDark ? '#E6E7EB' : '#141419' }}
                    >
                      ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span
                      className="text-xs ml-2"
                      style={{ color: isDark ? 'rgba(230,231,235,0.5)' : 'rgba(20,20,25,0.5)' }}
                    >
                      /user/month
                    </span>
                  </>
                ) : (
                  <span
                    className="text-editorial text-4xl"
                    style={{ color: isDark ? '#E6E7EB' : '#141419' }}
                  >
                    Custom
                  </span>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map(feature => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-xs"
                    style={{ color: isDark ? 'rgba(230,231,235,0.75)' : 'rgba(20,20,25,0.7)' }}
                  >
                    <Check size={14} className="flex-shrink-0 mt-0.5" style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.5)' }} />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="block text-center text-sm font-medium px-6 py-3 border transition-all hover:opacity-80"
                style={{
                  color: isDark ? '#E6E7EB' : '#141419',
                  borderColor: isDark ? 'rgba(255,255,255,0.25)' : 'rgba(20,20,25,0.25)',
                }}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="px-[6vw] pb-24">
        <h2
          className="text-editorial text-2xl md:text-3xl mb-10 text-center"
          style={{ color: isDark ? '#E6E7EB' : '#141419' }}
        >
          FREQUENTLY ASKED QUESTIONS
        </h2>
        <div className="max-w-3xl mx-auto space-y-6">
          {[
            { q: 'How does the 14-day free trial work?', a: 'Start any plan free for 14 days. No credit card required. Full access to all features. Cancel anytime.' },
            { q: 'Can I change plans later?', a: 'Yes, upgrade or downgrade at any time. Changes take effect on your next billing cycle.' },
            { q: 'What integrations are supported?', a: 'We support 50+ integrations including Slack, Google Drive, Notion, Jira, GitHub, Microsoft Teams, Salesforce, and more.' },
            { q: 'Is my data secure?', a: 'Absolutely. We are SOC 2 Type II certified, GDPR compliant, and use end-to-end encryption for all data.' },
            { q: 'Do you offer on-premise deployment?', a: 'Yes, our Enterprise plan includes on-premise deployment options for organizations with strict data residency requirements.' },
          ].map(({ q, a }) => (
            <div
              key={q}
              className="border-b pb-6"
              style={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(20,20,25,0.1)' }}
            >
              <h3
                className="text-sm font-medium mb-2"
                style={{ color: isDark ? '#E6E7EB' : '#141419' }}
              >
                {q}
              </h3>
              <p
                className="text-xs leading-relaxed"
                style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.6)' }}
              >
                {a}
              </p>
            </div>
          ))}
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