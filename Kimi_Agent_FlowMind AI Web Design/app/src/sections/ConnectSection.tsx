import { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ConnectSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const primaryPhotoRef = useRef<HTMLDivElement>(null);
  const secondaryPhotoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const primaryPhoto = primaryPhotoRef.current;
    const secondaryPhoto = secondaryPhotoRef.current;
    const title = titleRef.current;
    const cta = ctaRef.current;
    if (!section || !primaryPhoto || !secondaryPhoto || !title || !cta) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(title,
        { x: '45vw', rotateX: 85, opacity: 0 },
        { x: 0, rotateX: 0, opacity: 1, ease: 'power2.out' },
        0
      );
      scrollTl.fromTo(primaryPhoto,
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', ease: 'none' },
        0.05
      );
      scrollTl.fromTo(secondaryPhoto,
        { y: '18vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.10
      );
      scrollTl.fromTo(cta,
        { y: '6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.12
      );

      // SETTLE (30-70%): secondary photo ambient float
      // handled by CSS animation

      // EXIT (70-100%)
      scrollTl.fromTo(title,
        { x: 0, rotateX: 0, opacity: 1 },
        { x: '20vw', rotateX: -70, opacity: 0, ease: 'power2.in' },
        0.70
      );
      scrollTl.fromTo(primaryPhoto,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0.25, ease: 'power2.in' },
        0.70
      );
      scrollTl.fromTo(secondaryPhoto,
        { opacity: 1 },
        { opacity: 0.25, ease: 'power2.in' },
        0.70
      );
      scrollTl.fromTo(cta,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.78
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned"
      style={{ zIndex: 80, backgroundColor: '#2B2B32' }}
    >
      {/* Primary Photo - left */}
      <div
        ref={primaryPhotoRef}
        className="absolute left-0 top-0 h-full cool-tint"
        style={{ width: '55vw', clipPath: 'inset(0 100% 0 0)' }}
      >
        <img
          src="/images/connect_primary.jpg"
          alt="Connect with FlowMind"
          className="w-full h-full object-cover"
          style={{ filter: 'grayscale(100%) contrast(1.05)' }}
        />
      </div>

      {/* Secondary Photo Card */}
      <div
        ref={secondaryPhotoRef}
        className="absolute cool-tint"
        style={{
          left: '28vw',
          top: '54vh',
          width: '26vw',
          height: '38vh',
          border: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <img
          src="/images/connect_secondary.jpg"
          alt="Team collaboration"
          className="w-full h-full object-cover"
          style={{ filter: 'grayscale(100%) contrast(1.05)' }}
        />
      </div>

      {/* Title */}
      <h2
        ref={titleRef}
        className="text-editorial absolute"
        style={{
          left: '60vw',
          top: '14vh',
          fontSize: 'clamp(48px, 7vw, 120px)',
          color: '#E6E7EB',
          perspective: '800px',
          transformOrigin: 'center bottom',
        }}
      >
        CONNECT
      </h2>

      {/* CTA Block */}
      <div
        ref={ctaRef}
        className="absolute"
        style={{
          left: '60vw',
          top: '30vh',
          width: '34vw',
        }}
      >
        <p
          className="text-sm md:text-base leading-relaxed mb-6"
          style={{ color: 'rgba(230,231,235,0.75)' }}
        >
          Ready to preserve what matters? Let's build your team's memory layer.
        </p>
        <div className="flex flex-wrap gap-4 mb-6">
          <Link
            to="/contact"
            className="text-sm font-medium px-6 py-3 border transition-all hover:bg-white hover:bg-opacity-10"
            style={{
              color: '#E6E7EB',
              borderColor: 'rgba(255,255,255,0.25)',
            }}
          >
            Request a demo
          </Link>
          <Link
            to="/contact"
            className="text-sm font-medium px-6 py-3 transition-all hover:opacity-70"
            style={{ color: 'rgba(230,231,235,0.7)' }}
          >
            Talk to our team →
          </Link>
        </div>
        <p className="text-caption" style={{ color: 'rgba(230,231,235,0.45)' }}>
          SOC 2 Type II • GDPR • Custom retention
        </p>
      </div>

      {/* Micro caption */}
      <div className="absolute left-[6vw] bottom-[4vh] text-caption" style={{ color: 'rgba(230,231,235,0.4)' }}>
        Get Started
      </div>
      <div className="absolute right-[6vw] bottom-[4vh] text-caption" style={{ color: 'rgba(230,231,235,0.4)' }}>
        © 2026 FlowMind AI
      </div>
    </section>
  );
}