import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import gsap from 'gsap';
import ParticleNetwork from './ParticleNetwork';

export default function Hero() {
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Counter animation
    const targets = [70, 2.5, 10];
    const decimals = [0, 1, 0];

    const timer = setTimeout(() => {
      statRefs.current.forEach((el, i) => {
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: targets[i],
          duration: 2,
          ease: 'power2.out',
          delay: 0.8,
          onUpdate: () => {
            const formatted =
              decimals[i] === 1
                ? obj.val.toFixed(1)
                : Math.floor(obj.val).toString();
            const suffix = i === 1 ? 'Cr' : '%';
            const prefix = i === 1 ? '\u20B9' : '';
            el.textContent = `${prefix}${formatted}${suffix}`;
          },
        });
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      style={{
        width: '100vw',
        height: '100vh',
        position: 'relative',
        overflow: 'hidden',
        background: '#0A0F1A',
      }}
    >
      <ParticleNetwork />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          padding: '0 clamp(24px, 8vw, 120px)',
        }}
      >
        <div style={{ maxWidth: '640px' }}>
          {/* Label */}
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '3px',
              color: '#00D4AA',
              display: 'block',
              marginBottom: '16px',
            }}
          >
            Data Analyst &amp; Automation Specialist
          </span>

          {/* Name */}
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(40px, 6vw, 72px)',
              fontWeight: 700,
              color: '#F0F4F8',
              margin: '0 0 8px',
              lineHeight: 1.05,
              letterSpacing: '-2px',
            }}
          >
            KARAN KHANDEKAR
          </h1>

          {/* Title line */}
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(16px, 2.5vw, 24px)',
              fontWeight: 500,
              color: '#00D4AA',
              margin: '0 0 24px',
            }}
          >
            Transforming Data into Decisions
          </p>

          {/* Bio */}
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(14px, 1.4vw, 16px)',
              fontWeight: 400,
              color: 'rgba(240,244,248,0.65)',
              lineHeight: 1.7,
              margin: '0 0 32px',
              maxWidth: '520px',
            }}
          >
            Data Analyst with hands-on experience in automation, dashboard
            development, and business reporting. Led the development of a PO/WO
            automation system for ₹2.5 crore interior design projects, reducing
            manual effort by 70%. Skilled in Power BI, Looker Studio, SQL, and
            advanced Excel. Based in Pune, Maharashtra.
          </p>

          {/* CTAs */}
          <div
            style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}
          >
            <button className="primary-cta" onClick={scrollToProjects}>
              View My Projects
            </button>
            <button className="secondary-cta">Download Resume</button>
            <button className="ghost-cta" onClick={scrollToContact}>
              <Mail size={16} /> Get in Touch
            </button>
          </div>

          {/* Contact row */}
          <div
            style={{
              display: 'flex',
              gap: '24px',
              marginTop: '32px',
              flexWrap: 'wrap',
            }}
          >
            <a
              href="mailto:karankhandekar007@gmail.com"
              className="contact-link"
            >
              <Mail size={14} /> karankhandekar007@gmail.com
            </a>
            <a href="tel:+919975100346" className="contact-link">
              <Phone size={14} /> +91 9975100346
            </a>
            <span className="contact-text">
              <MapPin size={14} /> Pune, Maharashtra
            </span>
          </div>
        </div>

        {/* Floating stat badges - hidden on mobile */}
        {!isMobile && (
          <div
            style={{
              position: 'absolute',
              right: 'clamp(24px, 6vw, 100px)',
              top: '50%',
              transform: 'translateY(-50%)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div className="stat-badge">
              <span
                ref={(el) => { statRefs.current[0] = el; }}
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '28px',
                  fontWeight: 700,
                  color: '#00D4AA',
                  display: 'block',
                }}
              >
                0%
              </span>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '11px',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '1.5px',
                  color: 'rgba(240,244,248,0.5)',
                  marginTop: '4px',
                  display: 'block',
                }}
              >
                Manual Effort Reduced
              </span>
            </div>
            <div className="stat-badge">
              <span
                ref={(el) => { statRefs.current[1] = el; }}
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '28px',
                  fontWeight: 700,
                  color: '#00D4AA',
                  display: 'block',
                }}
              >
                ₹0Cr
              </span>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '11px',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '1.5px',
                  color: 'rgba(240,244,248,0.5)',
                  marginTop: '4px',
                  display: 'block',
                }}
              >
                Projects Managed
              </span>
            </div>
            <div className="stat-badge">
              <span
                ref={(el) => { statRefs.current[2] = el; }}
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '28px',
                  fontWeight: 700,
                  color: '#00D4AA',
                  display: 'block',
                }}
              >
                0%
              </span>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '11px',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '1.5px',
                  color: 'rgba(240,244,248,0.5)',
                  marginTop: '4px',
                  display: 'block',
                }}
              >
                Cost Reduction
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
