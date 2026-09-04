import React from 'react';
import StadiumAtmosphere from './StadiumAtmosphere';
import { Award, Shield, Download, Send, ChevronRight, Star, MapPin, Trophy, Globe, CheckCircle2, Flame } from 'lucide-react';

export default function HeroSection({ data, lang, onOpenCV }) {
  const { hero } = data;

  // Real Club Crests Data (Authentic badges extracted from original documents)
  const clubCrests = [
    {
      name: 'FK Crvena Zvezda',
      role: 'ŽFK Kadetkinje & Seniorke',
      crest: '/images/crests/zvezda-crest.png',
      color: '#e21a22'
    },
    {
      name: 'FK Čukarički',
      role: '8 Godina • Omladinski Pogon',
      crest: '/images/crests/cukaricki-crest.png',
      color: '#e5a910'
    },
    {
      name: 'FSS Reprezentacija',
      role: 'Ženska Seniorska Selekcija',
      crest: '/images/crests/srbija-crest.png',
      color: '#38bdf8'
    },
    {
      name: 'Liaoning Tieren F.C.',
      role: 'Shenyang, Kina • Mlađe Kat.',
      crest: '/images/crests/liaoning-crest.png',
      color: '#c41e3a'
    },
    {
      name: 'FK Radnički Zrenjanin',
      role: 'Šef Stručnog Štaba',
      crest: '/images/crests/radnicki-crest.png',
      color: '#ef4444'
    },
    {
      name: 'FK Sloboda N.K.',
      role: 'Šef Stručnog Štaba',
      crest: '/images/crests/sloboda-crest.png',
      color: '#2563eb'
    }
  ];

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        paddingTop: '115px',
        paddingBottom: '80px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: '#050608',
        textAlign: 'center'
      }}
    >
      {/* Stadium Ambient Dust / Gold Particles */}
      <StadiumAtmosphere />

      {/* Volumetric Stadium Light Halo from Top */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1000px',
          height: '600px',
          background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(212, 175, 55, 0.16) 0%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
          zIndex: 1
        }}
      />

      {/* Giant Architectural Watermark in Background */}
      <div
        style={{
          position: 'absolute',
          top: '18%',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(5rem, 15vw, 13rem)',
          fontWeight: 900,
          color: 'rgba(255, 255, 255, 0.02)',
          letterSpacing: '0.08em',
          userSelect: 'none',
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
          zIndex: 1,
          lineHeight: 1
        }}
      >
        RAUKOVIĆ
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Hero Coach Name - Crisp, Regal Typography */}
        <h1
          style={{
            fontSize: 'clamp(2.1rem, 7vw, 5.6rem)',
            fontWeight: 900,
            lineHeight: 1.05,
            textTransform: 'uppercase',
            letterSpacing: '-0.03em',
            marginBottom: '14px',
            color: '#ffffff'
          }}
        >
          ZDRAVKO <span className="gold-foil">RAUKOVIĆ</span>
        </h1>

        {/* Subheader: UEFA A Licensed Football Coach */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '14px',
            flexWrap: 'wrap',
            marginBottom: '32px'
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.15rem, 2vw, 1.45rem)',
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '0.05em'
            }}
          >
            {hero.role}
          </span>

          <span style={{ color: 'var(--gold-500)', fontSize: '1.2rem' }}>•</span>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.22) 0%, rgba(212, 175, 55, 0.06) 100%)',
              border: '1.5px solid var(--gold-500)',
              borderRadius: '9999px',
              padding: '6px 18px',
              color: 'var(--gold-300)',
              fontWeight: 900,
              fontSize: '0.9rem',
              boxShadow: '0 0 25px rgba(212, 175, 55, 0.25)'
            }}
          >
            <Award size={18} color="#d4af37" />
            <span>{hero.license}</span>
          </div>
        </div>

        {/* Centerpiece: Monumental Coach Visual with Symmetrical Floating Telemetry Cards */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '920px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '36px'
          }}
        >
          {/* Golden Stadium Backlight Halo */}
          <div
            style={{
              position: 'absolute',
              top: '45%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '440px',
              height: '440px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(212, 175, 55, 0.25) 0%, rgba(212, 175, 55, 0.05) 50%, transparent 75%)',
              filter: 'blur(45px)',
              zIndex: 0
            }}
          />

          {/* Central Coach Photo */}
          <div
            style={{
              position: 'relative',
              width: 'min(360px, 92vw)',
              height: 'clamp(340px, 52vh, 460px)',
              borderRadius: '24px',
              overflow: 'hidden',
              border: '2px solid var(--border-gold)',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9), 0 0 35px rgba(212, 175, 55, 0.2)',
              background: '#080b12',
              zIndex: 2
            }}
          >
            <img
              src="/images/coach-pitch-walk.jpg"
              alt="Zdravko Rauković"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top center'
              }}
            />
            {/* Dark bottom gradient fade */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, transparent 50%, rgba(5, 6, 8, 0.95) 100%)',
                pointerEvents: 'none'
              }}
            />
          </div>

          {/* Left Floating VIP Card (Desktop) */}
          <div
            className="pro-card desktop-hero-card"
            style={{
              position: 'absolute',
              left: '0px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '270px',
              padding: '20px 22px',
              textAlign: 'left',
              zIndex: 3,
              borderLeft: '4px solid #e21a22',
              background: 'rgba(12, 16, 24, 0.92)'
            }}
          >
            <div style={{ fontSize: '0.74rem', fontFamily: 'var(--font-display)', color: 'var(--gold-300)', letterSpacing: '0.12em', marginBottom: '4px' }}>
              AKTUELNA SEZONA 2026/27
            </div>
            <div style={{ fontWeight: 900, fontSize: '1.1rem', color: '#fff', marginBottom: '6px' }}>
              ŽFK Crvena Zvezda
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-silver)', lineHeight: 1.4 }}>
              • Glavni trener kadetkinja<br />
              • Pomoćni trener seniorki
            </div>
          </div>

          {/* Right Floating VIP Card (Desktop) */}
          <div
            className="pro-card desktop-hero-card"
            style={{
              position: 'absolute',
              right: '0px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '270px',
              padding: '20px 22px',
              textAlign: 'left',
              zIndex: 3,
              borderRight: '4px solid var(--gold-500)',
              background: 'rgba(12, 16, 24, 0.92)'
            }}
          >
            <div style={{ fontSize: '0.74rem', fontFamily: 'var(--font-display)', color: 'var(--gold-300)', letterSpacing: '0.12em', marginBottom: '4px' }}>
              ZVANIČNA AKREDITACIJA
            </div>
            <div style={{ fontWeight: 900, fontSize: '1.1rem', color: '#fff', marginBottom: '6px' }}>
              UEFA A Licenca (2021)
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-silver)', lineHeight: 1.4 }}>
              • 15 Godina Iskustva<br />
              • Domaća & Inostrana scena
            </div>
          </div>
        </div>

        {/* Centered Pitch Credo */}
        <p
          style={{
            fontSize: 'clamp(1.02rem, 1.4vw, 1.18rem)',
            color: 'var(--text-silver)',
            lineHeight: 1.65,
            maxWidth: '740px',
            margin: '0 auto 30px auto',
            textAlign: 'center'
          }}
        >
          {hero.tagline}
        </p>

        {/* DYNAMIC REAL CLUB CRESTS DOCK */}
        <div style={{ width: '100%', maxWidth: '1180px', marginBottom: '40px' }}>
          <div
            style={{
              fontSize: '0.74rem',
              fontFamily: 'var(--font-display)',
              color: 'var(--gold-300)',
              letterSpacing: '0.2em',
              marginBottom: '16px',
              textTransform: 'uppercase'
            }}
          >
            {lang === 'sr' ? 'KLUB & REPREZENTATIVNO ISKUSTVO' : 'CLUB & NATIONAL TEAM HERITAGE'}
          </div>

          {/* Dynamic Row of Real Club Crest Badges */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              flexWrap: 'wrap'
            }}
          >
            {clubCrests.map((club, idx) => (
              <div
                key={idx}
                className="club-crest-card"
                title={`${club.name} — ${club.role}`}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    background: 'rgba(0, 0, 0, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    flexShrink: 0
                  }}
                >
                  <img
                    src={club.crest}
                    alt={club.name}
                    style={{
                      maxHeight: '34px',
                      maxWidth: '34px',
                      objectFit: 'contain'
                    }}
                  />
                </div>

                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#fff', lineHeight: 1.2 }}>
                    {club.name}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--gold-300)', marginTop: '2px' }}>
                    {club.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Centered Actions */}
        <div
          style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            flexWrap: 'wrap',
            alignItems: 'center',
            marginBottom: '54px'
          }}
        >
          <a href="#contact" className="btn-gold">
            <Send size={18} />
            <span>{hero.ctaPrimary}</span>
          </a>

          <a href="#tactics" className="btn-ghost">
            <span>{hero.ctaSecondary}</span>
            <ChevronRight size={18} />
          </a>

          <button onClick={onOpenCV} className="btn-ghost" style={{ borderColor: 'var(--border-gold)' }}>
            <Download size={18} color="#d4af37" />
            <span>{hero.ctaCV}</span>
          </button>
        </div>

        {/* SLIKA 1 FIX: 4 RE-ENGINEERED DYNAMIC STAT CARDS WITH REAL UEFA LOGO & RICH VISUALS */}
        <div
          style={{
            width: '100%',
            maxWidth: '1240px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
            gap: '24px'
          }}
        >
          {/* Card 1: 15+ Godina */}
          {/* Card 1: 15+ Godina Iskustva */}
          <div
            className="pro-card shimmer-active"
            style={{
              padding: '32px 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              position: 'relative',
              background: 'radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.1) 0%, rgba(11, 15, 23, 0.95) 80%)',
              border: '1px solid rgba(212, 175, 55, 0.25)',
              transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '5px 14px',
                borderRadius: '9999px',
                background: 'rgba(212, 175, 55, 0.12)',
                border: '1px solid var(--border-gold)',
                fontSize: '0.74rem',
                fontFamily: 'var(--font-display)',
                color: 'var(--gold-300)',
                fontWeight: 800,
                letterSpacing: '0.08em',
                marginBottom: '16px'
              }}
            >
              <Trophy size={14} color="#d4af37" />
              <span>2011 — 2026</span>
              <span className="beacon-dot" style={{ background: '#d4af37' }} />
            </div>

            <div
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '3.6rem',
                fontWeight: 900,
                lineHeight: 1,
                background: 'var(--gold-gradient)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '8px',
                filter: 'drop-shadow(0 2px 15px rgba(212, 175, 55, 0.3))'
              }}
            >
              15+
            </div>
            <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#fff', marginBottom: '6px' }}>
              Godina Iskustva
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-silver)', lineHeight: 1.55, marginBottom: '14px' }}>
              Kontinuiran rad u omladinskom i seniorskom fudbalu
            </div>
            <div
              style={{
                marginTop: 'auto',
                paddingTop: '12px',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                width: '100%',
                fontSize: '0.72rem',
                color: 'var(--gold-400)',
                letterSpacing: '0.06em',
                fontFamily: 'var(--font-display)'
              }}
            >
              SENIORI & VRHUNSKA AKADEMIJA
            </div>
          </div>

          {/* Card 2: OFFICIAL UEFA LOGO & LICENCE BADGE */}
          <div
            className="pro-card shimmer-active"
            style={{
              padding: '32px 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              border: '1.5px solid rgba(212, 175, 55, 0.7)',
              background: 'radial-gradient(ellipse at 50% 0%, rgba(212, 175, 55, 0.22) 0%, rgba(16, 185, 129, 0.08) 50%, rgba(10, 14, 22, 0.98) 90%)',
              boxShadow: '0 12px 35px rgba(212, 175, 55, 0.25), 0 0 25px rgba(16, 185, 129, 0.15)',
              position: 'relative'
            }}
          >
            {/* Top UEFA Official Header Badge with Genuine UEFA SVG Logo */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '6px 16px',
                borderRadius: '9999px',
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(212, 175, 55, 0.15))',
                border: '1px solid rgba(212, 175, 55, 0.45)',
                marginBottom: '14px',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.5)'
              }}
            >
              <img
                src="/images/crests/uefa-official.svg"
                alt="UEFA Official Logo"
                style={{
                  height: '24px',
                  width: 'auto',
                  filter: 'drop-shadow(0 0 6px rgba(255, 255, 255, 0.6))'
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  color: '#fae182'
                }}
              >
                COACHING CONVENTION
              </span>
            </div>

            {/* UEFA A Headline */}
            <div
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '3.2rem',
                fontWeight: 900,
                lineHeight: 1,
                background: 'linear-gradient(135deg, #ffffff 0%, #fae182 50%, #10b981 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '6px',
                letterSpacing: '-0.02em',
                filter: 'drop-shadow(0 2px 14px rgba(16, 185, 129, 0.35))'
              }}
            >
              UEFA A
            </div>

            {/* Live Verification Beacon */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.75rem',
                color: '#10b981',
                fontWeight: 800,
                letterSpacing: '0.08em',
                marginBottom: '6px'
              }}
            >
              <span className="beacon-dot" style={{ background: '#10b981' }} />
              VERIFIKOVANI NAJVIŠI TRENERSKI NIVO
            </div>

            <div style={{ fontSize: '0.84rem', color: 'var(--text-silver)', lineHeight: 1.5, marginBottom: '14px' }}>
              Završena 2021. pod okriljem UEFA & FSS
            </div>

            <div
              style={{
                marginTop: 'auto',
                paddingTop: '12px',
                borderTop: '1px solid rgba(212, 175, 55, 0.25)',
                width: '100%',
                fontSize: '0.72rem',
                color: 'var(--gold-300)',
                letterSpacing: '0.06em',
                fontFamily: 'var(--font-display)',
                fontWeight: 800
              }}
            >
              SENIORSKI & ELITNI FUDBAL
            </div>
          </div>

          {/* Card 3: 7 Klubova i Selekcija */}
          <div
            className="pro-card shimmer-active"
            style={{
              padding: '32px 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              background: 'radial-gradient(circle at 50% 0%, rgba(226, 26, 34, 0.08) 0%, rgba(11, 15, 23, 0.95) 80%)',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            {/* Real Club Crests Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                padding: '5px 12px',
                borderRadius: '9999px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid var(--border-glass)',
                marginBottom: '16px'
              }}
            >
              <img
                src="/images/crests/zvezda-crest.png"
                alt="Crvena Zvezda"
                title="FK Crvena Zvezda"
                style={{ height: '22px', width: 'auto', transition: 'transform 0.2s ease' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.25)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
              <img
                src="/images/crests/cukaricki-crest.png"
                alt="Čukarički"
                title="FK Čukarički"
                style={{ height: '22px', width: 'auto', transition: 'transform 0.2s ease' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.25)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
              <img
                src="/images/crests/srbija-crest.png"
                alt="Srbija FSS"
                title="FSS Reprezentacija"
                style={{ height: '22px', width: 'auto', transition: 'transform 0.2s ease' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.25)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
              <img
                src="/images/crests/liaoning-crest.png"
                alt="Liaoning"
                title="Liaoning Tieren China"
                style={{ height: '22px', width: 'auto', transition: 'transform 0.2s ease' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.25)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
            </div>

            <div
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '3.6rem',
                fontWeight: 900,
                lineHeight: 1,
                background: 'var(--gold-gradient)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '8px',
                filter: 'drop-shadow(0 2px 15px rgba(212, 175, 55, 0.3))'
              }}
            >
              7
            </div>
            <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#fff', marginBottom: '6px' }}>
              Klubova i Selekcija
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-silver)', lineHeight: 1.55, marginBottom: '14px' }}>
              Crvena Zvezda, Čukarički, FSS Reprezentacija, Kina
            </div>
            <div
              style={{
                marginTop: 'auto',
                paddingTop: '12px',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                width: '100%',
                fontSize: '0.72rem',
                color: 'var(--gold-400)',
                letterSpacing: '0.06em',
                fontFamily: 'var(--font-display)'
              }}
            >
              4 ELITNA KLUBA • 3 SELEKCIJE
            </div>
          </div>

          {/* Card 4: 2 Kontinenta */}
          <div
            className="pro-card shimmer-active"
            style={{
              padding: '32px 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              background: 'radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.08) 0%, rgba(11, 15, 23, 0.95) 80%)',
              border: '1px solid rgba(56, 189, 248, 0.25)'
            }}
          >
            <div
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '5px 14px',
                borderRadius: '9999px',
                background: 'rgba(56, 189, 248, 0.12)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                fontSize: '0.74rem',
                fontFamily: 'var(--font-display)',
                color: '#38bdf8',
                fontWeight: 800,
                letterSpacing: '0.08em',
                marginBottom: '16px'
              }}
            >
              <Globe size={14} color="#38bdf8" />
              <span>EVROPA & AZIJA</span>
              <div className="sonar-ring" style={{ color: '#38bdf8' }} />
            </div>

            <div
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '3.6rem',
                fontWeight: 900,
                lineHeight: 1,
                background: 'var(--gold-gradient)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '8px',
                filter: 'drop-shadow(0 2px 15px rgba(56, 189, 248, 0.25))'
              }}
            >
              2
            </div>
            <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#fff', marginBottom: '6px' }}>
              Kontinenta
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-silver)', lineHeight: 1.55, marginBottom: '14px' }}>
              Evropsko i Azijsko internacionalno trenersko iskustvo
            </div>
            <div
              style={{
                marginTop: 'auto',
                paddingTop: '12px',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                width: '100%',
                fontSize: '0.72rem',
                color: '#38bdf8',
                letterSpacing: '0.06em',
                fontFamily: 'var(--font-display)'
              }}
            >
              SRBIJA • CRNA GORA • KINA
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .desktop-hero-card {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
