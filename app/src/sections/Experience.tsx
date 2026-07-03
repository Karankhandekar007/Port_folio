import { useEffect, useRef } from 'react';
import { GraduationCap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  'Produced monthly MIS and business reports using advanced Excel to support management decisions',
  'Developed interactive dashboards in Power BI and Looker Studio for non-technical stakeholders',
  'Automated data cleaning, validation, and reporting — significantly reducing manual errors',
  'Built a PO/WO automation system in Google Sheets, reducing manual effort by 70%',
  'Managed data operations for two interior design projects worth \u20B92.5 crore',
  'Extracted and analyzed Jira data to build performance and KPI dashboards',
];

export default function Experience() {
  const cardRef = useRef<HTMLDivElement>(null);
  const eduRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const edu = eduRef.current;
    if (!card || !edu) return;

    const cardAnim = gsap.fromTo(
      card,
      { opacity: 0, x: -40 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    const eduAnim = gsap.fromTo(
      edu,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: edu,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      cardAnim.kill();
      eduAnim.kill();
    };
  }, []);

  return (
    <section
      id="experience"
      style={{ background: '#0A0F1A', padding: '140px 24px' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <SectionHeading num={2} title="EXPERIENCE" />

        <div
          style={{ position: 'relative', paddingLeft: '40px' }}
        >
          {/* Glowing central line */}
          <div
            style={{
              position: 'absolute',
              left: '0',
              top: 0,
              bottom: 0,
              width: '2px',
              background:
                'linear-gradient(to bottom, transparent, #00D4AA, transparent)',
            }}
          />

          {/* Timeline Card */}
          <div ref={cardRef} className="timeline-card">
            {/* Dot */}
            <div
              style={{
                position: 'absolute',
                left: '-45px',
                top: '36px',
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: '#00D4AA',
                boxShadow: '0 0 12px rgba(0, 212, 170, 0.5)',
                border: '2px solid #0A0F1A',
              }}
            />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: '8px',
              }}
            >
              <div>
                <h3
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '20px',
                    fontWeight: 700,
                    color: '#F0F4F8',
                    margin: '0 0 4px',
                  }}
                >
                  Executive &ndash; Data &amp; System (Data Analyst)
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '15px',
                    fontWeight: 500,
                    color: '#00D4AA',
                    margin: 0,
                  }}
                >
                  Delta Digi Tech Pvt. Ltd.
                </p>
              </div>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '12px',
                  fontWeight: 500,
                  color: 'rgba(240,244,248,0.4)',
                  textTransform: 'uppercase',
                  letterSpacing: '1.5px',
                  whiteSpace: 'nowrap',
                }}
              >
                Aug 2023 &mdash; Present
              </span>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0 0' }}>
              {highlights.map((h, i) => (
                <li
                  key={i}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    color: 'rgba(240,244,248,0.6)',
                    lineHeight: 1.7,
                    marginBottom: '10px',
                    paddingLeft: '20px',
                    position: 'relative',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: '2px',
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: '#00D4AA',
                      opacity: 0.6,
                    }}
                  />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Education on timeline */}
          <div
            ref={eduRef}
            style={{ position: 'relative', marginLeft: '32px', marginBottom: '40px' }}
          >
            <div
              style={{
                position: 'absolute',
                left: '-45px',
                top: '6px',
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: 'rgba(0, 212, 170, 0.3)',
                border: '2px solid #0A0F1A',
              }}
            />
            <div
              style={{ display: 'flex', gap: '12px', alignItems: 'center' }}
            >
              <GraduationCap
                size={18}
                color="rgba(0, 212, 170, 0.6)"
              />
              <div>
                <span
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#F0F4F8',
                  }}
                >
                  B.Voc &ndash; Retail Management
                </span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    color: 'rgba(240,244,248,0.5)',
                    marginLeft: '12px',
                  }}
                >
                  Abeda Inamdar Senior College | 2023
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
