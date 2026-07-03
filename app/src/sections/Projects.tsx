import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  image: string;
  title: string;
  tools: string[];
  description: string;
  impact: string;
}

const projects: Project[] = [
  {
    image: '/images/finance-forecast.jpg',
    title: 'Financial Forecasting',
    tools: ['Looker Studio', 'Excel', 'Google Sheets'],
    description:
      'Built predictive models to forecast monthly revenue and expenses. Used time-series smoothing and trend analysis to improve budgeting accuracy, contributing to a 10% reduction in operational costs.',
    impact: '10% cost reduction',
  },
  {
    image: '/images/hr-analytics.jpg',
    title: 'Employee Performance & Retention Analysis',
    tools: ['Power BI', 'SQL', 'Excel'],
    description:
      'Analyzed HR data to identify key factors influencing employee performance and retention. Built interactive dashboards with correlation analysis and regression modeling to support workforce planning.',
    impact: 'Reduced turnover',
  },
  {
    image: '/images/powo-automation.jpg',
    title: 'PO/WO Automation System',
    tools: ['Google Sheets', 'Apps Script', 'Google Forms'],
    description:
      'Designed and deployed a complete purchase order and work order automation system. Enabled direct creation, approval workflows, and email dispatch — reducing manual effort by 70% across ₹2.5 crore projects.',
    impact: '70% effort reduction',
  },
];

function ProjectCard({ image, title, tools, description, impact }: Project) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const anim = gsap.fromTo(
      card,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      anim.kill();
    };
  }, []);

  return (
    <div ref={cardRef} className="project-card">
      <div
        style={{
          width: '100%',
          aspectRatio: '16/10',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <img
          src={image}
          alt={title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.6s ease',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '12px',
            right: '12px',
            background: 'rgba(0, 212, 170, 0.15)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: '1px solid rgba(0, 212, 170, 0.25)',
            borderRadius: '8px',
            padding: '6px 14px',
            fontFamily: "'Inter', sans-serif",
            fontSize: '11px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '1px',
            color: '#00D4AA',
          }}
        >
          {impact}
        </div>
      </div>
      <div style={{ padding: '28px' }}>
        <h3
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '20px',
            fontWeight: 700,
            color: '#F0F4F8',
            margin: '0 0 12px',
          }}
        >
          {title}
        </h3>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '14px',
          }}
        >
          {tools.map((t, i) => (
            <span
              key={i}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '11px',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: '#00D4AA',
                background: 'rgba(0, 212, 170, 0.08)',
                padding: '4px 12px',
                borderRadius: '20px',
                border: '1px solid rgba(0, 212, 170, 0.12)',
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '14px',
            color: 'rgba(240,244,248,0.55)',
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      style={{ background: '#111827', padding: '140px 24px' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <SectionHeading num={3} title="PROJECTS" />
        <p
          style={{
            textAlign: 'center',
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(14px, 1.6vw, 16px)',
            color: 'rgba(240,244,248,0.5)',
            maxWidth: '550px',
            margin: '-20px auto 60px',
          }}
        >
          End-to-end analytics solutions built to solve real business problems
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '32px',
          }}
        >
          {projects.map((project, i) => (
            <ProjectCard key={i} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
