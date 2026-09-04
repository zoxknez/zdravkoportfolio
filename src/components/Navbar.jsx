import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, Download, Phone, ShieldCheck, ChevronRight } from 'lucide-react';

export default function Navbar({ lang, setLang, onOpenCV }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = lang === 'sr' ? [
    { name: 'O Meni', href: '#about' },
    { name: 'Iskustvo', href: '#experience' },
    { name: 'Taktika', href: '#tactics' },
    { name: 'Licence', href: '#licenses' },
    { name: 'Kompetencije', href: '#competencies' },
    { name: 'Galerija', href: '#gallery' },
    { name: 'Kontakt', href: '#contact' }
  ] : [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Tactics', href: '#tactics' },
    { name: 'Licenses', href: '#licenses' },
    { name: 'Skills', href: '#competencies' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        padding: scrolled ? '10px 0' : '16px 0',
        background: scrolled ? 'rgba(5, 6, 8, 0.94)' : 'rgba(5, 6, 8, 0.8)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: scrolled ? '1px solid rgba(212, 175, 55, 0.2)' : '1px solid rgba(255, 255, 255, 0.06)',
        boxShadow: scrolled ? '0 10px 30px rgba(0, 0, 0, 0.8)' : 'none'
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px'
        }}
      >
        {/* Brand / Logo - Sleek & Refined */}
        <a
          href="#"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            textDecoration: 'none',
            flexShrink: 0
          }}
        >
          {/* Monogram Shield Badge */}
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #1a2233 0%, #0a0d14 100%)',
              border: '1.5px solid var(--gold-500)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(212, 175, 55, 0.25)'
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 900,
                fontSize: '1.05rem',
                color: 'var(--gold-300)',
                letterSpacing: '0.02em'
              }}
            >
              ZR
            </span>
          </div>

          {/* Coach Name & Title - Compact Stack, No Awkward Gaps */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 900,
                fontSize: '1.05rem',
                letterSpacing: '0.02em',
                color: '#ffffff',
                lineHeight: 1.15
              }}
            >
              ZDRAVKO RAUKOVIĆ
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.72rem',
                fontWeight: 800,
                color: 'var(--gold-400)',
                letterSpacing: '0.04em'
              }}
            >
              <span>UEFA A TRENER</span>
              <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>•</span>
              <span style={{ color: '#10b981' }}>SENIORI & PRO</span>
            </div>
          </div>
        </a>

        {/* Center Navigation Links - Clean, Compact & Perfectly Spaced */}
        <div
          className="desktop-nav"
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '22px'
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                color: 'var(--text-silver)',
                textDecoration: 'none',
                fontSize: '0.86rem',
                fontWeight: 700,
                transition: 'all 0.2s ease',
                position: 'relative',
                padding: '4px 0'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--gold-300)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-silver)';
              }}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Action Controls - Sleek & Balanced */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === 'sr' ? 'en' : 'sr')}
            style={{
              padding: '6px 12px',
              borderRadius: '9999px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              color: '#ffffff',
              fontSize: '0.78rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--gold-500)';
              e.currentTarget.style.color = 'var(--gold-300)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
              e.currentTarget.style.color = '#ffffff';
            }}
            title={lang === 'sr' ? 'Switch to English' : 'Prebaci na Srpski'}
          >
            <Globe size={13} color="#d4af37" />
            <span>{lang.toUpperCase()}</span>
          </button>

          {/* Download CV CTA - Sleek Gold Pill (hidden on narrow screens to avoid crowding) */}
          <button
            onClick={onOpenCV}
            className="nav-cv-top-btn"
            style={{
              padding: '7px 18px',
              borderRadius: '9999px',
              background: 'var(--gold-gradient)',
              color: '#06070a',
              fontSize: '0.82rem',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              boxShadow: '0 4px 15px rgba(212, 175, 55, 0.35)',
              transition: 'all 0.25s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(212, 175, 55, 0.55)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(212, 175, 55, 0.35)';
            }}
          >
            <Download size={14} />
            <span>{lang === 'sr' ? 'CV Dosije' : 'CV Dossier'}</span>
          </button>

          {/* Direct Call Quick Action */}
          <a
            href="tel:+381694032703"
            id="header-call-btn"
            style={{
              padding: '7px 14px',
              borderRadius: '9999px',
              background: 'rgba(212, 175, 55, 0.1)',
              border: '1px solid rgba(212, 175, 55, 0.3)',
              color: 'var(--gold-300)',
              fontSize: '0.82rem',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              textDecoration: 'none',
              display: 'none',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(212, 175, 55, 0.2)';
              e.currentTarget.style.borderColor = 'var(--gold-500)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(212, 175, 55, 0.1)';
              e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.3)';
            }}
          >
            <Phone size={13} color="#d4af37" />
            <span>{lang === 'sr' ? 'Poziv' : 'Call'}</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              padding: '6px',
              display: 'flex'
            }}
            className="mobile-toggle"
            aria-label="Meni"
          >
            {mobileMenuOpen ? <X size={24} color="#d4af37" /> : <Menu size={24} color="#fff" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            background: 'rgba(5, 6, 8, 0.98)',
            borderBottom: '1px solid var(--border-gold)',
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                color: '#fff',
                textDecoration: 'none',
                fontSize: '1rem',
                fontWeight: 700,
                padding: '8px 0',
                borderBottom: '1px solid rgba(255,255,255,0.06)'
              }}
            >
              {link.name}
            </a>
          ))}

          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCV();
              }}
              className="btn-gold"
              style={{ flex: 1, padding: '10px 16px', fontSize: '0.84rem' }}
            >
              <Download size={15} />
              <span>{lang === 'sr' ? 'CV Dosije' : 'Download CV'}</span>
            </button>
            <a
              href="tel:+381694032703"
              className="btn-ghost"
              style={{ flex: 1, padding: '10px 16px', fontSize: '0.84rem' }}
            >
              <Phone size={15} />
              <span>{lang === 'sr' ? 'Poziv' : 'Call'}</span>
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 1040px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
          #header-call-btn {
            display: inline-flex !important;
          }
        }
        @media (max-width: 580px) {
          .nav-cv-top-btn {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
}

