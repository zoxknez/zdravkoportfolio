import React from 'react';
import { Award, ChevronUp, Phone, Mail, MapPin, Shield } from 'lucide-react';

export default function Footer({ lang }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background: '#05070a',
        borderTop: '1px solid var(--border-gold)',
        paddingTop: '60px',
        paddingBottom: '40px',
        position: 'relative'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '40px',
            marginBottom: '40px'
          }}
        >
          {/* Brand & Signature Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'var(--gold-gradient)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#07090e',
                  fontWeight: 900,
                  fontSize: '1.1rem'
                }}
              >
                ZR
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#fff' }}>ZDRAVKO RAUKOVIĆ</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gold-light)', fontFamily: 'var(--font-accent)' }}>
                  UEFA A LICENSED COACH
                </div>
              </div>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.6, maxWidth: '320px', marginBottom: '16px' }}>
              {lang === 'sr'
                ? '15 godina posvećenog rada u razvoju vrhunskih fudbalera, kreiranju pobedničkog tima i ostvarivanju takmičarskih ciljeva.'
                : '15 years of relentless commitment to developing elite talent, fostering winning dressing rooms, and executing high-level tactical performance.'}
            </p>

            {/* Stylized Script Signature */}
            <div
              style={{
                fontFamily: 'cursive',
                fontSize: '1.4rem',
                color: 'var(--gold-light)',
                letterSpacing: '0.05em',
                opacity: 0.9
              }}
            >
              Zdravko Rauković
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4
              style={{
                fontSize: '0.9rem',
                fontFamily: 'var(--font-accent)',
                color: '#fff',
                letterSpacing: '0.1em',
                marginBottom: '16px'
              }}
            >
              {lang === 'sr' ? 'BRZA NAVIGACIJA' : 'QUICK NAVIGATION'}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a href="#about" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.88rem' }}>
                {lang === 'sr' ? 'O Meni & Filozofija' : 'About & Philosophy'}
              </a>
              <a href="#experience" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.88rem' }}>
                {lang === 'sr' ? 'Trenerska Karijera' : 'Career Experience'}
              </a>
              <a href="#tactics" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.88rem' }}>
                {lang === 'sr' ? 'Interaktivna Taktička Tabla' : 'Tactical Board 3D'}
              </a>
              <a href="#licenses" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.88rem' }}>
                {lang === 'sr' ? 'UEFA Licence & Obrazovanje' : 'UEFA Licences & Education'}
              </a>
              <a href="#gallery" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.88rem' }}>
                {lang === 'sr' ? 'Foto Galerija' : 'Photo Gallery'}
              </a>
            </div>
          </div>

          {/* Contact Details Column */}
          <div>
            <h4
              style={{
                fontSize: '0.9rem',
                fontFamily: 'var(--font-accent)',
                color: '#fff',
                letterSpacing: '0.1em',
                marginBottom: '16px'
              }}
            >
              {lang === 'sr' ? 'DIREKTAN KONTAKT' : 'DIRECT CONTACT'}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a
                href="tel:+381694032703"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  color: 'var(--gold-light)',
                  textDecoration: 'none',
                  fontSize: '0.88rem',
                  fontWeight: 600
                }}
              >
                <Phone size={15} color="#d4af37" />
                <span>+381 69 4032 703</span>
              </a>

              <a
                href="mailto:zdravkocoach@yahoo.com"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  color: '#cbd5e1',
                  textDecoration: 'none',
                  fontSize: '0.88rem'
                }}
              >
                <Mail size={15} color="#38bdf8" />
                <span>zdravkocoach@yahoo.com</span>
              </a>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  color: 'var(--text-dim)',
                  fontSize: '0.88rem'
                }}
              >
                <MapPin size={15} color="#ef4444" />
                <span>Kikinda / Beograd, Srbija</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright and back-to-top */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            paddingTop: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>
            © {new Date().getFullYear()} Zdravko Rauković. Sva prava zadržana. • Official Football Coach Portfolio
          </div>

          <button
            onClick={scrollToTop}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(212, 175, 55, 0.3)',
              color: 'var(--gold-light)',
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)'
            }}
            title={lang === 'sr' ? 'Nazad na vrh' : 'Back to top'}
          >
            <ChevronUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}
