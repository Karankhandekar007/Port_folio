import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeadingProps {
  num: number;
  title: string;
}

export default function SectionHeading({ num, title }: SectionHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const span = container.querySelector('.section-num');
    const heading = container.querySelector('.section-title');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(
      span,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
    ).fromTo(
      heading,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.2'
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ marginBottom: '60px', textAlign: 'center' }}
    >
      <span
        className="section-num"
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '12px',
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: '3px',
          color: '#00D4AA',
          display: 'block',
          marginBottom: '12px',
        }}
      >
        {String(num).padStart(2, '0')}
      </span>
      <h2
        className="section-title"
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: 'clamp(42px, 6vw, 80px)',
          fontWeight: 700,
          color: '#F0F4F8',
          margin: 0,
          lineHeight: 1,
          letterSpacing: '-1.5px',
        }}
      >
        {title}
      </h2>
    </div>
  );
}
