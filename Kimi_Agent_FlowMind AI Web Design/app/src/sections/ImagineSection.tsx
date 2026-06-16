import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '@/hooks/useTheme';

gsap.registerPlugin(ScrollTrigger);

export default function ImagineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLSpanElement>(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    const title = titleRef.current;
    const body = bodyRef.current;
    const chip = chipRef.current;
    if (!section || !photo || !title || !body || !chip) return;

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
        { x: '-25vw', rotateX: 75, opacity: 0 },
        { x: 0, rotateX: 0, opacity: 1, ease: 'power2.out' },
        0
      );
      scrollTl.fromTo(photo,
        { clipPath: 'inset(0 0 0 100%)' },
        { clipPath: 'inset(0 0 0 0)', ease: 'none' },
        0.05
      );
      scrollTl.fromTo(chip,
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'power2.out' },
        0.12
      );
      scrollTl.fromTo(body,
        { y: '6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.15
      );

      // SETTLE (30-70%): hold

      // EXIT (70-100%)
      scrollTl.fromTo(title,
        { x: 0, rotateX: 0, opacity: 1 },
        { x: '-18vw', rotateX: -70, opacity: 0, ease: 'power2.in' },
        0.70
      );
      scrollTl.fromTo(photo,
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0.35, ease: 'power2.in' },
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
      style={{ zIndex: 60, backgroundColor: isDark ? '#2B2B32' : '#B8B9C2' }}
    >
      {/* Photo - right */}
      <div
        ref={photoRef}
        className="absolute right-0 top-0 h-full cool-tint"
        style={{ width: '52vw', clipPath: 'inset(0 0 0 100%)' }}
      >
        <img
          src="/images/imagine_model.jpg"
          alt="Imagine possibilities"
          className="w-full h-full object-cover"
          style={{ filter: 'grayscale(100%) contrast(1.05)' }}
        />
      </div>

      {/* Title - left */}
      <h2
        ref={titleRef}
        className="text-editorial absolute"
        style={{
          left: '6vw',
          top: '14vh',
          fontSize: 'clamp(48px, 7vw, 120px)',
          color: isDark ? '#E6E7EB' : '#141419',
          perspective: '800px',
          transformOrigin: 'center bottom',
        }}
      >
        IMAGINE
      </h2>

      {/* Chip */}
      <span
        ref={chipRef}
        className="text-caption absolute px-3 py-1 border"
        style={{
          left: '6vw',
          top: '26vh',
          color: isDark ? '#E6E7EB' : '#141419',
          borderColor: isDark ? 'rgba(255,255,255,0.25)' : 'rgba(20,20,25,0.25)',
        }}
      >
        NEW
      </span>

      {/* Body - left */}
      <div
        ref={bodyRef}
        className="absolute"
        style={{
          left: '6vw',
          top: '32vh',
          width: '36vw',
        }}
      >
        <p
          className="text-sm md:text-base leading-relaxed mb-4"
          style={{ color: isDark ? 'rgba(230,231,235,0.8)' : 'rgba(20,20,25,0.72)' }}
        >
          Turn scattered notes into structured plans. FlowMind drafts summaries, proposals, and follow-ups—grounded in real history.
        </p>
        <p
          className="text-sm italic"
          style={{ color: isDark ? 'rgba(230,231,235,0.55)' : 'rgba(20,20,25,0.5)' }}
        >
          From memory to momentum.
        </p>
      </div>

      {/* Micro caption */}
      <div
        className="absolute left-[6vw] bottom-[4vh] text-caption"
        style={{ color: isDark ? 'rgba(230,231,235,0.45)' : 'rgba(20,20,25,0.4)' }}
      >
        Generative Drafts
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