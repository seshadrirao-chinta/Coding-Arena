import { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '@/hooks/useTheme';

gsap.registerPlugin(ScrollTrigger);

const letters = ['F', 'L', 'O', 'W'];

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const copyRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const panel = panelRef.current;
    const photo = photoRef.current;
    const letterEls = lettersRef.current.filter(Boolean);
    const copy = copyRef.current;
    if (!section || !panel || !photo || letterEls.length === 0 || !copy) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation
      const tl = gsap.timeline();

      tl.fromTo(panel,
        { x: '-60vw' },
        { x: 0, duration: 0.9, ease: 'power3.out' }
      )
      .fromTo(photo,
        { scale: 1.08, opacity: 0.7 },
        { scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out' },
        0
      )
      .fromTo(letterEls,
        { y: 60, rotateX: 55, opacity: 0 },
        { y: 0, rotateX: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.06 },
        0.3
      )
      .fromTo(copy,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
        0.75
      );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset to visible state when scrolling back to top
            gsap.set(panel, { x: 0 });
            gsap.set(photo, { scale: 1, y: 0, opacity: 1 });
            gsap.set(letterEls, { x: 0, rotateX: 0, opacity: 1 });
            gsap.set(copy, { opacity: 1 });
          },
        },
      });

      // ENTRANCE (0-30%): subtle parallax only
      scrollTl.fromTo(photo,
        { y: 0 },
        { y: '-2vh', ease: 'none' },
        0
      );

      // SETTLE (30-70%): hold

      // EXIT (70-100%)
      scrollTl.fromTo(letterEls,
        { x: 0, rotateX: 0, opacity: 1 },
        { x: '28vw', rotateX: -70, opacity: 0, ease: 'power2.in', stagger: 0.02 },
        0.70
      );
      scrollTl.fromTo(panel,
        { x: 0 },
        { x: '-60vw', ease: 'power2.in' },
        0.70
      );
      scrollTl.fromTo(copy,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.70
      );
      scrollTl.fromTo(photo,
        { opacity: 1 },
        { opacity: 0.3, ease: 'power2.in' },
        0.85
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned"
      style={{ zIndex: 10, backgroundColor: isDark ? '#2B2B32' : '#B8B9C2' }}
    >
      {/* Photo Background (right half) */}
      <div
        ref={photoRef}
        className="absolute inset-0"
        style={{ opacity: 0 }}
      >
        <img
          src="/images/hero_model.jpg"
          alt="Editorial portrait"
          className="w-full h-full object-cover"
          style={{ filter: 'grayscale(100%) contrast(1.05)' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(60,70,100,0.12)', mixBlendMode: 'multiply' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(0,0,0,0.08)' }}
        />
      </div>

      {/* Gray Panel (left half) */}
      <div
        ref={panelRef}
        className="absolute left-0 top-0 w-1/2 h-full"
        style={{
          backgroundColor: isDark ? '#2B2B32' : '#B8B9C2',
          transform: 'translateX(-60vw)',
        }}
      />

      {/* Giant Wordmark */}
      <div
        className="absolute flex gap-[1vw]"
        style={{
          left: '6vw',
          top: '50%',
          transform: 'translateY(-50%)',
          perspective: '800px',
        }}
      >
        {letters.map((letter, i) => (
          <span
            key={letter}
            ref={el => { lettersRef.current[i] = el; }}
            className="text-editorial inline-block"
            style={{
              fontSize: 'clamp(72px, 10vw, 168px)',
              fontWeight: 700,
              color: isDark ? '#E6E7EB' : '#141419',
              lineHeight: 1,
              transformOrigin: 'center bottom',
            }}
          >
            {letter}
          </span>
        ))}
      </div>

      {/* Copy + CTAs */}
      <div
        ref={copyRef}
        className="absolute"
        style={{
          left: '6vw',
          bottom: '18vh',
          width: '38vw',
          opacity: 0,
        }}
      >
        <p
          className="text-sm md:text-base leading-relaxed mb-6"
          style={{ color: isDark ? 'rgba(230,231,235,0.8)' : 'rgba(20,20,25,0.75)' }}
        >
          Your company's knowledge—preserved, connected, and always within reach.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/contact"
            className="text-sm font-medium px-6 py-3 border transition-all hover:opacity-80"
            style={{
              color: isDark ? '#E6E7EB' : '#141419',
              borderColor: isDark ? 'rgba(255,255,255,0.25)' : 'rgba(20,20,25,0.3)',
            }}
          >
            Request a demo
          </Link>
          <Link
            to="/product"
            className="text-sm font-medium px-6 py-3 transition-all hover:opacity-70"
            style={{ color: isDark ? 'rgba(230,231,235,0.7)' : 'rgba(20,20,25,0.6)' }}
          >
            Watch overview →
          </Link>
        </div>
      </div>

      {/* Micro caption - bottom left */}
      <div
        className="absolute left-[6vw] bottom-[4vh] text-caption"
        style={{ color: isDark ? 'rgba(230,231,235,0.45)' : 'rgba(20,20,25,0.4)' }}
      >
        AI Knowledge Layer v3.2.1
      </div>

      {/* Copyright - bottom right */}
      <div
        className="absolute right-[6vw] bottom-[4vh] text-caption"
        style={{ color: isDark ? 'rgba(230,231,235,0.45)' : 'rgba(20,20,25,0.4)' }}
      >
        © 2026 FlowMind AI
      </div>
    </section>
  );
}