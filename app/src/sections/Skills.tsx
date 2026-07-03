import { useEffect, useRef } from 'react';
import { BarChart3, Database, Workflow } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: React.ElementType;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Data & Visualization',
    icon: BarChart3,
    skills: [
      { name: 'Power BI (DAX, Power Query)', level: 95 },
      { name: 'Looker Studio', level: 90 },
      { name: 'Tableau', level: 80 },
      { name: 'Excel (Advanced)', level: 95 },
      { name: 'Google Sheets', level: 92 },
    ],
  },
  {
    title: 'Database & Analytics',
    icon: Database,
    skills: [
      { name: 'SQL (MySQL)', level: 90 },
      { name: 'BigQuery', level: 70 },
      { name: 'Data Cleaning & Validation', level: 95 },
      { name: 'ETL Processes', level: 85 },
      { name: 'KPI Tracking', level: 92 },
    ],
  },
  {
    title: 'Automation & Tools',
    icon: Workflow,
    skills: [
      { name: 'Google Sheets Automation', level: 95 },
      { name: 'Apps Script', level: 88 },
      { name: 'Jira Reporting', level: 82 },
      { name: 'Forecasting & Trends', level: 85 },
      { name: 'Python', level: 65 },
    ],
  },
];

function SkillCategoryComponent({ title, icon: Icon, skills }: SkillCategory) {
  const categoryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const category = categoryRef.current;
    if (!category) return;

    const bars = category.querySelectorAll<HTMLElement>('.skill-bar-fill');

    const anim = gsap.fromTo(
      category,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: category,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        onComplete: () => {
          bars.forEach((bar, i) => {
            const level = skills[i]?.level ?? 0;
            gsap.to(bar, {
              width: `${level}%`,
              duration: 1.2,
              ease: 'power2.out',
              delay: i * 0.08,
            });
          });
        },
      }
    );

    return () => {
      anim.kill();
    };
  }, [skills]);

  return (
    <div ref={categoryRef} className="skill-category">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '28px',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'rgba(0, 212, 170, 0.1)',
            border: '1px solid rgba(0, 212, 170, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon size={20} color="#00D4AA" />
        </div>
        <h3
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '18px',
            fontWeight: 700,
            color: '#F0F4F8',
            margin: 0,
          }}
        >
          {title}
        </h3>
      </div>
      <div
        style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}
      >
        {skills.map((s, i) => (
          <div key={i}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '8px',
              }}
            >
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '14px',
                  color: 'rgba(240,244,248,0.75)',
                }}
              >
                {s.name}
              </span>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '12px',
                  color: '#00D4AA',
                  fontWeight: 500,
                }}
              >
                {s.level}%
              </span>
            </div>
            <div
              style={{
                width: '100%',
                height: '6px',
                background: 'rgba(240,244,248,0.05)',
                borderRadius: '3px',
                overflow: 'hidden',
              }}
            >
              <div
                className="skill-bar-fill"
                style={{
                  width: '0%',
                  height: '100%',
                  background: 'linear-gradient(90deg, #00D4AA, #00E8BC)',
                  borderRadius: '3px',
                  transition:
                    'width 1.4s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      style={{ background: '#0A0F1A', padding: '140px 24px' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <SectionHeading num={4} title="SKILLS" />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
          }}
        >
          {skillCategories.map((category, i) => (
            <SkillCategoryComponent key={i} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}
