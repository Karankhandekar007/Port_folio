import { useEffect, useRef } from 'react';
import { Zap, TrendingDown, Briefcase, BarChart3 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const achievements = [
  {
    icon: Zap,
    title: '70% Faster',
    desc: 'Reduced manual reporting effort through automation',
  },
  {
    icon: TrendingDown,
    title: '10% Savings',
    desc: 'Cut operational costs via forecasting',
  },
  {
    icon: Briefcase,
    title: '\u20B92.5 Cr Projects',
    desc: 'Managed data ops for large-scale projects',
  },
  {
    icon: BarChart3,
    title: 'End-to-End BI',
    desc: 'Built dashboards from raw data to insights',
  },
];

export default function About() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = cardsRef.current;
    if (!container) return;

    const cards = container.querySelectorAll('.achievement-card');

    const anim = gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      anim.kill();
    };
  }, []);

  return (
    <section
      id="about"
      style={{ background: '#0A0F1A', padding: '140px 24px' }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <SectionHeading num={1} title="ABOUT ME" />

        <blockquote
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(22px, 3vw, 32px)',
            fontWeight: 500,
            color: '#F0F4F8',
            lineHeight: 1.4,
            margin: '0 0 40px',
            position: 'relative',
          }}
        >
          <span
            style={{
              color: '#00D4AA',
              fontSize: '64px',
              lineHeight: 0,
              verticalAlign: 'middle',
            }}
          >
            &ldquo;
          </span>{' '}
          I don&apos;t just report data — I automate the process, predict the
          trends, and drive decisions that save time and money.{' '}
          <span
            style={{
              color: '#00D4AA',
              fontSize: '64px',
              lineHeight: 0,
              verticalAlign: 'middle',
            }}
          >
            &rdquo;
          </span>
        </blockquote>

        <div
          ref={cardsRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '24px',
            marginTop: '60px',
          }}
        >
          {achievements.map((a, i) => (
            <div key={i} className="achievement-card">
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(0, 212, 170, 0.1)',
                  border: '1px solid rgba(0, 212, 170, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                }}
              >
                <a.icon size={22} color="#00D4AA" />
              </div>
              <h4
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '18px',
                  fontWeight: 700,
                  color: '#F0F4F8',
                  margin: '0 0 8px',
                }}
              >
                {a.title}
              </h4>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '14px',
                  color: 'rgba(240,244,248,0.55)',
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {a.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
