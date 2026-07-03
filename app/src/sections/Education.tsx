import { useEffect, useRef } from 'react';
import { GraduationCap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

interface EducationItem {
  degree: string;
  institution: string;
}

const educationData: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering (Electronics & Telecommunication)',
    institution: "AISSM's Institute of Information Technology, Pune",
  },
  {
    degree: 'Higher Secondary Certificate (HSC — 12th)',
    institution: 'D.B.F. Dayanand College, Solapur',
  },
  {
    degree: 'Secondary School Certificate (SSC — 10th)',
    institution: 'H.D. High School, Solapur',
  },
];

function EducationCard({ degree, institution }: EducationItem) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const anim = gsap.fromTo(
      card,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.6,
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
    <div ref={cardRef} className="education-card">
      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          background: 'rgba(242, 140, 56, 0.1)',
          border: '1px solid rgba(242, 140, 56, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <GraduationCap size={24} color="#F28C38" />
      </div>
      <div>
        <h3
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: '18px',
            fontWeight: 400,
            color: '#FFFFFF',
            margin: '0 0 4px',
          }}
        >
          {degree}
        </h3>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '14px',
            color: 'rgba(255,255,255,0.55)',
            margin: 0,
          }}
        >
          {institution}
        </p>
      </div>
    </div>
  );
}

export default function Education() {
  return (
    <section
      id="education"
      style={{ background: '#2A1B0E', padding: '120px 20px' }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <SectionHeading num={4} title="EDUCATION" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {educationData.map((edu, i) => (
            <EducationCard key={i} {...edu} />
          ))}
        </div>
      </div>
    </section>
  );
}
