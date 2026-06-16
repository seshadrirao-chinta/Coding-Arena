import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '@/hooks/useTheme';

gsap.registerPlugin(ScrollTrigger);

export default function ChapterSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    const title = titleRef.current;
    const subhead = subheadRef.current;
    const rule = ruleRef.current;
    if (!section || !photo || !title || !subhead || !rule) return;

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
        { x: '35vw', rotateX: 80, opacity: 0 },
        { x: 0, rotateX: 0, opacity: 1, ease: 'power2.out' },
        0.05
      );
      scrollTl.fromTo(subhead,
        { y: '4vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.15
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
        { x: '-12vw', opacity: 0.35, ease: 'power2.in' },
        0.70
      );
      scrollTl.fromTo(subhead,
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
      style={{ zIndex: 70, backgroundColor: isDark ? '#2B2B32' : '#B8B9C2' }}
    >
      {/* Photo - left */}
      <div
        ref={photoRef}
        className="absolute left-0 top-0 h-full cool-tint"
        style={{ width: '60vw', clipPath: 'inset(0 100% 0 0)' }}
      >
        <img
          src="/images/chapter_collage.jpg"
          alt="Chapter transition"
          className="w-full h-full object-cover"
          style={{ filter: 'grayscale(100%) contrast(1.05)' }}
        />
      </div>

      {/* Vertical Rule */}
      <div
        ref={ruleRef}
        className="absolute"
        style={{
          left: '62vw',
          top: '10vh',
          height: '80vh',
          width: '1px',
          backgroundColor: isDark ? 'rgba(230,231,235,0.15)' : 'rgba(20,20,25,0.18)',
          transformOrigin: 'top',
        }}
      />

      {/* Title - right, vertically centered */}
      <h2
        ref={titleRef}
        className="text-editorial absolute"
        style={{
          left: '64vw',
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: 'clamp(48px, 7vw, 120px)',
          color: isDark ? '#E6E7EB' : '#141419',
          perspective: '800px',
          transformOrigin: 'center bottom',
        }}
      >
        CHAPTER
      </h2>

      {/* Subhead */}
      <p
        ref={subheadRef}
        className="absolute text-sm md:text-base"
        style={{
          left: '64vw',
          top: '58vh',
          width: '30vw',
          color: isDark ? 'rgba(230,231,235,0.7)' : 'rgba(20,20,25,0.65)',
        }}
      >
        The next era of team memory starts here.
      </p>

      {/* Micro caption */}
      <div
        className="absolute left-[6vw] bottom-[4vh] text-caption"
        style={{ color: isDark ? 'rgba(230,231,235,0.45)' : 'rgba(20,20,25,0.4)' }}
      >
        Next Chapter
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