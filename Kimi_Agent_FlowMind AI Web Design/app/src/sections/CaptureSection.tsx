import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CaptureSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    const title = titleRef.current;
    const body = bodyRef.current;
    const label = labelRef.current;
    if (!section || !photo || !title || !body || !label) return;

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
        { x: '40vw', rotateX: 80, opacity: 0 },
        { x: 0, rotateX: 0, opacity: 1, ease: 'power2.out' },
        0
      );
      scrollTl.fromTo(photo,
        { clipPath: 'inset(0 0 0 100%)' },
        { clipPath: 'inset(0 0 0 0%)', ease: 'none' },
        0.05
      );
      scrollTl.fromTo(body,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.15
      );
      scrollTl.fromTo(label,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, ease: 'power2.out' },
        0.18
      );

      // SETTLE (30-70%): subtle scale on photo
      scrollTl.fromTo(photo.querySelector('img'),
        { scale: 1 },
        { scale: 1.02, ease: 'none' },
        0.30
      );

      // EXIT (70-100%)
      scrollTl.fromTo(title,
        { x: 0, rotateX: 0, opacity: 1 },
        { x: '18vw', rotateX: -70, opacity: 0, ease: 'power2.in' },
        0.70
      );
      scrollTl.fromTo(photo,
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0.35, ease: 'power2.in' },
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
      style={{ zIndex: 30, backgroundColor: '#2B2B32' }}
    >
      {/* Photo - left */}
      <div
        ref={photoRef}
        className="absolute left-0 top-0 h-full cool-tint"
        style={{ width: '55vw', clipPath: 'inset(0 0 0 100%)' }}
      >
        <img
          src="/images/capture_model.jpg"
          alt="Capture knowledge"
          className="w-full h-full object-cover"
          style={{ filter: 'grayscale(100%) contrast(1.05)' }}
        />
      </div>

      {/* Label */}
      <span
        ref={labelRef}
        className="text-caption absolute"
        style={{
          left: '58vw',
          top: '12vh',
          color: 'rgba(230,231,235,0.5)',
        }}
      >
        INFORMATION PRESERVATION
      </span>

      {/* Title */}
      <h2
        ref={titleRef}
        className="text-editorial absolute"
        style={{
          left: '58vw',
          top: '16vh',
          fontSize: 'clamp(48px, 7vw, 120px)',
          color: '#E6E7EB',
          perspective: '800px',
          transformOrigin: 'center bottom',
        }}
      >
        CAPTURE
      </h2>

      {/* Body */}
      <div
        ref={bodyRef}
        className="absolute"
        style={{
          left: '58vw',
          top: '30vh',
          width: '36vw',
        }}
      >
        <p
          className="text-sm md:text-base leading-relaxed"
          style={{ color: 'rgba(230,231,235,0.75)' }}
        >
          Meetings, drafts, and decisions—automatically preserved with context. No manual tagging. No missed connections.
        </p>
      </div>

      {/* Micro caption */}
      <div className="absolute left-[6vw] bottom-[4vh] text-caption" style={{ color: 'rgba(230,231,235,0.4)' }}>
        Context Engine
      </div>
      <div className="absolute right-[6vw] bottom-[4vh] text-caption" style={{ color: 'rgba(230,231,235,0.4)' }}>
        © 2026 FlowMind AI
      </div>
    </section>
  );
}