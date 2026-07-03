import { useEffect, useRef } from 'react';
import { Target, Users, Mail, GitBranch, TrendingUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const accomplishments = [
  {
    icon: Target,
    title: 'Director-Level BI Solution',
    desc: 'Developed a bespoke business intelligence solution in Looker Studio for Directors, enabling predictive analysis and strategic decision-making.',
  },
  {
    icon: Users,
    title: 'Attendance & Email Automation',
    desc: 'Built automated email and attendance tracking workflows using Google Sheets, Google Forms, and Maps integration, reducing manual follow-ups.',
  },
  {
    icon: Mail,
    title: 'Recruitment Communication System',
    desc: 'Designed an automated email notification system for job candidates using Google Sheets, improving recruitment communication efficiency.',
  },
  {
    icon: GitBranch,
    title: 'Flow Chart Monitoring Systems',
    desc: 'Created FMS and standardized checklists to streamline repetitive operational tasks across teams.',
  },
  {
    icon: TrendingUp,
    title: 'Sales Forecasting Dashboards',
    desc: 'Utilized Looker Studio dashboards to forecast upcoming sales performance and targets with high accuracy.',
  },
];

export default function Accomplishments() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const rows = container.querySelectorAll('.accomplishment-row');

    const anim = gsap.fromTo(
      rows,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.6,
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
      id="accomplishments"
      style={{ background: '#111827', padding: '140px 24px' }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <SectionHeading num={5} title="KEY ACCOMPLISHMENTS" />
        <div
          ref={containerRef}
          style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
        >
          {accomplishments.map((a, i) => (
            <div key={i} className="accomplishment-row">
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'rgba(0, 212, 170, 0.08)',
                  border: '1px solid rgba(0, 212, 170, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <a.icon size={20} color="#00D4AA" />
              </div>
              <div style={{ flex: 1 }}>
                <h4
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '17px',
                    fontWeight: 600,
                    color: '#F0F4F8',
                    margin: '0 0 6px',
                  }}
                >
                  {a.title}
                </h4>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    color: 'rgba(240,244,248,0.55)',
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {a.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
