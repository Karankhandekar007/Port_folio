import { Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      id="contact"
      style={{
        background: '#0A0F1A',
        padding: '100px 24px 40px',
        borderTop: '1px solid rgba(0, 212, 170, 0.06)',
      }}
    >
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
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
          Get in Touch
        </span>

        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: 700,
            color: '#F0F4F8',
            margin: '0 0 16px',
            letterSpacing: '-1px',
          }}
        >
          Let&apos;s Work Together
        </h2>

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '16px',
            color: 'rgba(240,244,248,0.5)',
            margin: '0 0 40px',
          }}
        >
          Open to data analyst roles, freelance projects, and consulting
          opportunities.
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '20px',
            flexWrap: 'wrap',
            marginBottom: '60px',
          }}
        >
          <a href="mailto:karankhandekar007@gmail.com" className="contact-btn">
            <Mail size={16} /> karankhandekar007@gmail.com
          </a>
          <a href="tel:+919975100346" className="contact-btn">
            <Phone size={16} /> +91 9975100346
          </a>
        </div>

        <hr
          style={{
            border: 'none',
            borderTop: '1px solid rgba(240,244,248,0.06)',
            margin: '0 0 24px',
          }}
        />

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '13px',
            color: 'rgba(240,244,248,0.3)',
            margin: 0,
          }}
        >
          &copy; 2024 Karan Khandekar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
