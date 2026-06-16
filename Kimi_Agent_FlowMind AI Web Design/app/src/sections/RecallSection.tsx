import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '@/hooks/useTheme';

gsap.registerPlugin(ScrollTrigger);

export default function RecallSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    const title = titleRef.current;
    const body = bodyRef.current;
    const card = cardRef.current;
    if (!section || !photo || !title || !body || !card) return;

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
        { x: '30vw', rotateX: 75, opacity: 0 },
        { x: 0, rotateX: 0, opacity: 1, ease: 'power2.out' },
        0
      );
      scrollTl.fromTo(photo,
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', ease: 'none' },
        0.05
      );
      scrollTl.fromTo(body,
        { y: '8vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.10
      );
      // Card enters late (18-30%)
      scrollTl.fromTo(card,
        { scale: 0.92, y: '6vh', opacity: 0 },
        { scale: 1, y: 0, opacity: 1, ease: 'power2.out' },
        0.18
      );

      // SETTLE (30-70%): hold

      // EXIT (70-100%)
      scrollTl.fromTo(title,
        { x: 0, rotateX: 0, opacity: 1 },
        { x: '20vw', rotateX: -70, opacity: 0, ease: 'power2.in' },
        0.70
      );
      scrollTl.fromTo(card,
        { y: 0, opacity: 1 },
        { y: '8vh', opacity: 0, ease: 'power2.in' },
        0.72
      );
      scrollTl.fromTo(photo,
        { x: 0, opacity: 1 },
        { x: '-12vw', opacity: 0.35, ease: 'power2.in' },
        0.70
      );
      scrollTl.fromTo(body,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.70
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned"
      style={{ zIndex: 50, backgroundColor: isDark ? '#2B2B32' : '#B8B9C2' }}
    >
      {/* Photo - left */}
      <div
        ref={photoRef}
        className="absolute left-0 top-0 h-full cool-tint"
        style={{ width: '55vw', clipPath: 'inset(0 100% 0 0)' }}
      >
        <img
          src="/images/recall_model.jpg"
          alt="Recall knowledge"
          className="w-full h-full object-cover"
          style={{ filter: 'grayscale(100%) contrast(1.05)' }}
        />
      </div>

      {/* Title */}
      <h2
        ref={titleRef}
        className="text-editorial absolute"
        style={{
          left: '58vw',
          top: '14vh',
          fontSize: 'clamp(48px, 7vw, 120px)',
          color: isDark ? '#E6E7EB' : '#141419',
          perspective: '800px',
          transformOrigin: 'center bottom',
        }}
      >
        RECALL
      </h2>

      {/* Body */}
      <div
        ref={bodyRef}
        className="absolute"
        style={{
          left: '58vw',
          top: '28vh',
          width: '36vw',
        }}
      >
        <p
          className="text-sm md:text-base leading-relaxed"
          style={{ color: isDark ? 'rgba(230,231,235,0.8)' : 'rgba(20,20,25,0.72)' }}
        >
          Ask a question. Get the answer—with sources, dates, and the people involved. Built for teams that move fast.
        </p>
      </div>

      {/* UI Preview Card */}
      <div
        ref={cardRef}
        className="absolute"
        style={{
          left: '54vw',
          top: '46vh',
          width: '40vw',
          padding: '18px',
          backgroundColor: isDark ? 'rgba(50,50,58,0.95)' : 'rgba(255,255,255,0.92)',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(20,20,25,0.10)'}`,
        }}
      >
        <div className="text-caption mb-2" style={{ color: isDark ? 'rgba(230,231,235,0.5)' : 'rgba(20,20,25,0.45)' }}>
          QUERY
        </div>
        <div
          className="text-sm font-medium mb-4"
          style={{ color: isDark ? '#E6E7EB' : '#141419' }}
        >
          “Q2 pricing decision rationale”
        </div>
        <div
          className="text-caption mb-2"
          style={{ color: isDark ? 'rgba(230,231,235,0.5)' : 'rgba(20,20,25,0.45)' }}
        >
          RESULT
        </div>
        <div
          className="text-sm leading-relaxed"
          style={{ color: isDark ? 'rgba(230,231,235,0.75)' : 'rgba(20,20,25,0.65)' }}
        >
          Decision recorded May 12. Approved by Finance. Document + meeting notes attached.
        </div>
      </div>

      {/* Micro caption */}
      <div
        className="absolute left-[6vw] bottom-[4vh] text-caption"
        style={{ color: isDark ? 'rgba(230,231,235,0.45)' : 'rgba(20,20,25,0.4)' }}
      >
        Source-Backed Answers
      </div>
      <div
        className="absolute right-[6vw] bottom-[4vh] text-caption"
        style={{ color: isDark ? 'rgba(230,231,235,0.45)' : 'rgba(20,20,25,0.4)' }}
      >
        © 2026 FlowMind AI
      </div>
    </section>
  );
}