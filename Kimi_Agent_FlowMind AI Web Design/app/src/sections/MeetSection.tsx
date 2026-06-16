import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '@/hooks/useTheme';

gsap.registerPlugin(ScrollTrigger);

export default function MeetSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    const title = titleRef.current;
    const body = bodyRef.current;
    const rule = ruleRef.current;
    if (!section || !photo || !title || !body || !rule) return;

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
      scrollTl.fromTo(photo,
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', ease: 'none' },
        0
      );
      scrollTl.fromTo(title,
        { y: '12vh', rotateX: 75, opacity: 0 },
        { y: 0, rotateX: 0, opacity: 1, ease: 'power2.out' },
        0.05
      );
      scrollTl.fromTo(body,
        { x: '6vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.12
      );
      scrollTl.fromTo(rule,
        { scaleY: 0 },
        { scaleY: 1, ease: 'power2.out' },
        0.08
      );

      // SETTLE (30-70%): hold

      // EXIT (70-100%)
      scrollTl.fromTo(title,
        { x: 0, rotateX: 0, opacity: 1 },
        { x: '22vw', rotateX: -70, opacity: 0, ease: 'power2.in' },
        0.70
      );
      scrollTl.fromTo(photo,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0.35, ease: 'power2.in' },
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
      style={{ zIndex: 20, backgroundColor: isDark ? '#2B2B32' : '#B8B9C2' }}
    >
      {/* Photo - left */}
      <div
        ref={photoRef}
        className="absolute left-0 top-0 h-full cool-tint"
        style={{ width: '52vw', clipPath: 'inset(0 100% 0 0)' }}
      >
        <img
          src="/images/meet_model.jpg"
          alt="Meet FlowMind"
          className="w-full h-full object-cover"
          style={{ filter: 'grayscale(100%) contrast(1.05)' }}
        />
      </div>

      {/* Vertical Rule */}
      <div
        ref={ruleRef}
        className="absolute"
        style={{
          left: '55vw',
          top: '12vh',
          height: '76vh',
          width: '1px',
          backgroundColor: isDark ? 'rgba(230,231,235,0.15)' : 'rgba(20,20,25,0.18)',
          transformOrigin: 'top',
        }}
      />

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
        MEET
      </h2>

      {/* Body */}
      <div
        ref={bodyRef}
        className="absolute"
        style={{
          left: '58vw',
          top: '28vh',
          width: '34vw',
        }}
      >
        <p
          className="text-sm md:text-base leading-relaxed mb-8"
          style={{ color: isDark ? 'rgba(230,231,235,0.8)' : 'rgba(20,20,25,0.72)' }}
        >
          FlowMind captures conversations, documents, and decisions—then organizes them into a living knowledge graph your team can actually use.
        </p>
        <ul className="space-y-3">
          {['Automatic meeting memory', 'Document understanding', 'Contextual answers'].map(item => (
            <li
              key={item}
              className="text-caption flex items-center gap-3"
              style={{ color: isDark ? 'rgba(230,231,235,0.6)' : 'rgba(20,20,25,0.55)' }}
            >
              <span style={{ color: isDark ? '#E6E7EB' : '#141419' }}>—</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Micro caption */}
      <div
        className="absolute left-[6vw] bottom-[4vh] text-caption"
        style={{ color: isDark ? 'rgba(230,231,235,0.45)' : 'rgba(20,20,25,0.4)' }}
      >
        Memory Architecture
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