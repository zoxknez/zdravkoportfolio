import React, { useState } from 'react';
import { Quote, Flame, Brain, Dumbbell, Compass, Award, Star, Volume2, CheckCircle2, Sparkles, Activity, Zap, Target, ArrowUpRight } from 'lucide-react';

export default function PhilosophySection({ data, lang }) {
  const { about } = data;
  const [activeTab, setActiveTab] = useState(0);

  const quotes = lang === 'sr' ? [
    {
      title: "01. Trenerski Manifest",
      subtitle: "Glavna Trenerska Doktrina",
      highlight1: "15 godina iskustva",
      highlight2: "individualni razvoj pojedinaca",
      highlight3: "taktičku disciplinu i pobednički mentalitet",
      text: "Posvećen i ambiciozan fudbalski trener sa 15 godina iskustva u radu sa igračima različitih uzrasnih kategorija i na seniorskom nivou. Fokusiran na individualni razvoj pojedinaca, taktičku disciplinu, visoku radnu etiku i postizanje vrhunskih takmičarskih rezultata u domaćim i internacionalnim sredinama."
    },
    {
      title: "02. Razvoj Igrača & Psihologija",
      subtitle: "Metodika Progresije Mladih",
      highlight1: "taktički pismen",
      highlight2: "psihološki otporan",
      highlight3: "korekcijama tehničkih deficita",
      text: "Moderan fudbaler mora biti taktički pismen, psihološki otporan i motorički dominantan. Svakom talentu pristupamo individualno — snaga tima leži u detaljima, korekcijama deficita i jačanju prirodnih prednosti svakog pojedinca."
    },
    {
      title: "03. Pobednički Standardi",
      subtitle: "Zahtevi Visokog Intenziteta",
      highlight1: "maksimalan intenzitet",
      highlight2: "beskompromisan rad",
      highlight3: "disciplinu u tranziciji",
      text: "Zahtevam maksimalan intenzitet na svakom treningu, borbu za svaku loptu i disciplinu u tranziciji. Pobednički karakter se ne stvara u subotu na utakmici, već svakog dana na trenažnom terenu kroz beskompromisan rad."
    }
  ] : [
    {
      title: "01. Managerial Manifesto",
      subtitle: "Core Coaching Doctrine",
      highlight1: "15 years of experience",
      highlight2: "individual player development",
      highlight3: "tactical discipline & winning mindset",
      text: "Dedicated and ambitious football coach with 15 years of experience coaching players across various age categories and at senior level. Focused on individual player progression, tactical discipline, high work ethic, and achieving peak competitive results in domestic and international environments."
    },
    {
      title: "02. Player Development",
      subtitle: "Talent Progression Methodology",
      highlight1: "tactically literate",
      highlight2: "mentally resilient",
      highlight3: "eradicating technical vulnerabilities",
      text: "A modern footballer must possess tactical literacy, psychological resilience, and motor dominance. We mentor each talent individually — team supremacy is forged through meticulous details, correcting flaws, and amplifying natural attributes."
    },
    {
      title: "03. Winning Standards",
      subtitle: "Elite High-Intensity Demands",
      highlight1: "peak intensity",
      highlight2: "uncompromising discipline",
      highlight3: "forged daily in training",
      text: "I demand peak intensity across every single session, hunger for every contested second ball, and uncompromising discipline in transition. A winning culture is not born on matchday — it is forged daily through relentless preparation."
    }
  ];

  const pillars = lang === 'sr' ? [
    {
      num: "01",
      icon: <Brain size={30} color="#fae182" />,
      color: '#d4af37',
      tag: "SPATIAL SCANNING & IQ",
      metric: "Brzina Taktičke Odluke",
      score: "98%",
      title: "Taktička Inteligencija & Brzina Odluke",
      chips: ["#360° Skeniranje", "#Poziciona Igra", "#Anticipacija"],
      simType: "tactics",
      simLabel: "SCAN ➔ ORIENT ➔ EXECUTE",
      desc: "Fudbal se igra glavom pre nego nogama. Igrači uče da prepoznaju slobodan prostor pre prijema lopte i donose optimalne odluke pod najtežim presingom protivnika."
    },
    {
      num: "02",
      icon: <Flame size={30} color="#ff4d4f" />,
      color: '#ef4444',
      tag: "HIGH-INTENSITY COUNTER-PRESS",
      metric: "Radni Intenzitet & Tranzicija",
      score: "100%",
      title: "Pobednički Mentalitet & Radna Etika",
      chips: ["#Gegenpressing", "#Borba Za Loptu", "#Mentalni Reset"],
      simType: "intensity",
      simLabel: "MAX HIGH-SPEED SPRINTS",
      desc: "Nema kompromisa oko truda. Zahtevam maksimalan intenzitet na svakom treningu, borbu za svaku loptu i psihološku stabilnost u prelomnim momentima meča."
    },
    {
      num: "03",
      icon: <Dumbbell size={30} color="#34d399" />,
      color: '#10b981',
      tag: "POSITION-SPECIFIC DRILLS",
      metric: "Maksimalan Razvoj Potencijala",
      score: "96%",
      title: "Individualni Razvoj Talenata",
      chips: ["#1 na 1 Izolacije", "#Biomehanika", "#Korektivni Rad"],
      simType: "growth",
      simLabel: "INDIVIDUAL PROGRESSION CURVE",
      desc: "Svaki igrač ima jedinstven profil. Kroz individualne analize i korektivne vežbe razvijamo prirodne vrline i eliminišemo tehničko-taktičke deficite."
    },
    {
      num: "04",
      icon: <Compass size={30} color="#38bdf8" />,
      color: '#0ea5e9',
      tag: "WYScout • InStat • Hudl",
      metric: "Objektivna Video Analiza",
      score: "95%",
      title: "Moderna Video & Podatkovna Analiza",
      chips: ["#Wyscout Analitika", "#Skauting Protivnika", "#KPI Metrike"],
      simType: "video",
      simLabel: "HUDL SPORTSCODE • 4K SCAN",
      desc: "Korišćenje savremenih analitičkih alata za detaljno skautiranje protivnika, analizu sopstvenih grešaka i objektivno merenje napretka svakog igrača."
    }
  ] : [
    {
      num: "01",
      icon: <Brain size={30} color="#fae182" />,
      color: '#d4af37',
      tag: "SPATIAL SCANNING & IQ",
      metric: "Decision Velocity Under Pressure",
      score: "98%",
      title: "Tactical Intelligence & Decision Speed",
      chips: ["#SpatialAwareness", "#PositionalPlay", "#Anticipation"],
      simType: "tactics",
      simLabel: "SCAN ➔ ORIENT ➔ EXECUTE",
      desc: "Football is played with the brain first. Players are trained to scan spaces before receiving possession and execute high-tempo decisions under elite pressure."
    },
    {
      num: "02",
      icon: <Flame size={30} color="#ff4d4f" />,
      color: '#ef4444',
      tag: "HIGH-INTENSITY COUNTER-PRESS",
      metric: "Work Rate & Transition Drive",
      score: "100%",
      title: "Relentless Ethos & Winning Mentality",
      chips: ["#Gegenpress", "#SecondBalls", "#MentalResilience"],
      simType: "intensity",
      simLabel: "MAX HIGH-SPEED SPRINTS",
      desc: "Uncompromising work rate. Demanding peak intensity across every drill, collective hunger for second balls, and mental resilience in decisive match moments."
    },
    {
      num: "03",
      icon: <Dumbbell size={30} color="#34d399" />,
      color: '#10b981',
      tag: "POSITION-SPECIFIC DRILLS",
      metric: "Talent Potential Maximization",
      score: "96%",
      title: "Bespoke Player Progression",
      chips: ["#1v1Mastery", "#Biomechanics", "#CorrectiveDrills"],
      simType: "growth",
      simLabel: "INDIVIDUAL PROGRESSION CURVE",
      desc: "Every talent possesses a distinctive profile. Position-specific drills and video reviews cultivate natural strengths while eradicating technical vulnerabilities."
    },
    {
      num: "04",
      icon: <Compass size={30} color="#38bdf8" />,
      color: '#0ea5e9',
      tag: "WYScout • InStat • Hudl",
      metric: "Objective Analytics & Scouting",
      score: "95%",
      title: "Objective Scouting & Video Analysis",
      chips: ["#WyscoutScouting", "#MatchDeconstruction", "#DataKPIs"],
      simType: "video",
      simLabel: "HUDL SPORTSCODE • 4K SCAN",
      desc: "Leveraging state-of-the-art match analytics to expose opposition patterns, perform surgical post-match debriefs, and quantify player development."
    }
  ];

  return (
    <section id="about" className="section-wrapper" style={{ position: 'relative' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Header - Centered */}
        <div className="section-header center">
          <div className="badge-tag">{lang === 'sr' ? 'VIZIJA & METODIKA' : 'VISION & METHOD'}</div>
          <h2 className="section-title">
            {about.sectionTitle}
          </h2>
          <p className="section-subtitle">
            {about.sectionSub}
          </p>
        </div>

        {/* SLIKA 2: DYNAMIC ANIMATED MANIFESTO CARD WITH ROTATING CONIC BORDER & AUDIO STREAM */}
        <div
          style={{
            width: '100%',
            maxWidth: '1140px',
            marginBottom: '64px'
          }}
        >
          <div className="animated-gold-border">
            <div className="animated-gold-border-content">
              {/* Top Interactive Tabs & Tactical Soundwave Equalizer */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  marginBottom: '32px',
                  flexWrap: 'wrap',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                  paddingBottom: '20px'
                }}
              >
                {/* Dynamic Quote Category Tabs */}
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {quotes.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveTab(idx)}
                      style={{
                        padding: '10px 20px',
                        borderRadius: '9999px',
                        fontSize: '0.84rem',
                        fontFamily: 'var(--font-heading)',
                        fontWeight: 800,
                        letterSpacing: '0.04em',
                        cursor: 'pointer',
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        border: activeTab === idx ? '1px solid var(--gold-400)' : '1px solid rgba(255, 255, 255, 0.1)',
                        background: activeTab === idx ? 'var(--gold-gradient)' : 'rgba(255, 255, 255, 0.03)',
                        color: activeTab === idx ? '#06070a' : 'var(--text-silver)',
                        boxShadow: activeTab === idx ? '0 4px 20px rgba(212, 175, 55, 0.45)' : 'none',
                        transform: activeTab === idx ? 'translateY(-2px)' : 'none'
                      }}
                    >
                      {q.title}
                    </button>
                  ))}
                </div>

                {/* Simulated Tactical Audio Frequency Soundwave */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    background: 'rgba(212, 175, 55, 0.06)',
                    padding: '8px 16px',
                    borderRadius: '9999px',
                    border: '1px solid rgba(212, 175, 55, 0.25)'
                  }}
                  title="Aktivna Trenerska Doktrina"
                >
                  <Volume2 size={16} color="#d4af37" />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '3px', height: '20px' }}>
                    <div className="wave-bar" style={{ animationDelay: '0.1s' }} />
                    <div className="wave-bar" style={{ animationDelay: '0.35s' }} />
                    <div className="wave-bar" style={{ animationDelay: '0.2s' }} />
                    <div className="wave-bar" style={{ animationDelay: '0.5s' }} />
                    <div className="wave-bar" style={{ animationDelay: '0.15s' }} />
                    <div className="wave-bar" style={{ animationDelay: '0.4s' }} />
                  </div>
                  <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-display)', color: 'var(--gold-300)', letterSpacing: '0.14em', fontWeight: 800 }}>
                    DOKTRINA
                  </span>
                </div>
              </div>

              {/* Dynamic Quote Text with Ambient Quotation Mark */}
              <div style={{ position: 'relative', textAlign: 'center', padding: '10px 0 20px 0' }}>
                <Quote
                  size={52}
                  color="#d4af37"
                  style={{
                    opacity: 0.35,
                    margin: '0 auto 16px auto',
                    display: 'block',
                    filter: 'drop-shadow(0 0 15px rgba(212, 175, 55, 0.4))'
                  }}
                />

                <p
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(1.25rem, 2.2vw, 1.6rem)',
                    fontStyle: 'italic',
                    fontWeight: 600,
                    color: '#ffffff',
                    lineHeight: 1.7,
                    maxWidth: '960px',
                    margin: '0 auto 28px auto',
                    transition: 'all 0.3s ease'
                  }}
                >
                  "{quotes[activeTab].text}"
                </p>
              </div>

              {/* Bottom Coach Signature & Official Credentials Footer */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '20px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  paddingTop: '24px'
                }}
              >
                {/* Left: Coach Credentials */}
                <div>
                  <div style={{ fontWeight: 900, fontSize: '1.3rem', color: 'var(--gold-300)', letterSpacing: '-0.01em' }}>
                    Zdravko Rauković
                  </div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-silver)', marginTop: '2px' }}>
                    {about.education}
                  </div>
                </div>

                {/* Center: Authentic Cursive Gold Signature */}
                <div
                  style={{
                    fontFamily: 'cursive',
                    fontSize: '1.9rem',
                    color: 'var(--gold-300)',
                    letterSpacing: '0.04em',
                    opacity: 0.95,
                    textShadow: '0 0 20px rgba(212, 175, 55, 0.4)'
                  }}
                >
                  Zdravko Rauković
                </div>

                {/* Right: Official UEFA A Coach Badge with Real UEFA SVG Logo */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 20px',
                    borderRadius: '9999px',
                    background: 'radial-gradient(ellipse at 50% 50%, rgba(16, 185, 129, 0.2) 0%, rgba(11, 15, 23, 0.9) 100%)',
                    border: '1.5px solid rgba(16, 185, 129, 0.5)',
                    boxShadow: '0 0 20px rgba(16, 185, 129, 0.25)'
                  }}
                >
                  <img
                    src="/images/crests/uefa-official.svg"
                    alt="UEFA Official Logo"
                    style={{ height: '20px', width: 'auto', filter: 'drop-shadow(0 0 6px rgba(255, 255, 255, 0.7))' }}
                  />
                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      color: '#10b981',
                      letterSpacing: '0.14em'
                    }}
                  >
                    UEFA A COACH
                  </span>
                  <span className="beacon-dot" style={{ background: '#10b981' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SLIKA 3: 4 DYNAMIC TACTICAL PILLAR CARDS WITH RADAR PULSES, METRICS & TACTICAL SIMULATIONS */}
        <div
          style={{
            width: '100%',
            maxWidth: '1280px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '24px'
          }}
        >
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="pro-card shimmer-active"
              style={{
                padding: '36px 26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                textAlign: 'center',
                alignItems: 'center',
                position: 'relative',
                borderTop: `4px solid ${pillar.color}`,
                background: `radial-gradient(circle at 50% 0%, ${pillar.color}15 0%, rgba(11, 15, 23, 0.98) 75%)`,
                boxShadow: `0 14px 40px rgba(0, 0, 0, 0.7), 0 0 25px ${pillar.color}15`,
                transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              {/* Background Architectural Number Watermark */}
              <div
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '18px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '3rem',
                  fontWeight: 900,
                  color: 'rgba(255, 255, 255, 0.03)',
                  lineHeight: 1,
                  userSelect: 'none',
                  pointerEvents: 'none'
                }}
              >
                {pillar.num}
              </div>

              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {/* Dynamic Glowing Icon with Concentric Radar Pulse Ring */}
                <div
                  style={{
                    position: 'relative',
                    width: '68px',
                    height: '68px',
                    borderRadius: '20px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: `1.5px solid ${pillar.color}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '16px',
                    boxShadow: `0 0 25px ${pillar.color}50`
                  }}
                >
                  {pillar.icon}
                  {/* Expanding Sonar Ring */}
                  <div className="sonar-ring" style={{ color: pillar.color }} />
                </div>

                {/* Sub Tactical Category Tag */}
                <div
                  style={{
                    fontSize: '0.7rem',
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '0.14em',
                    color: pillar.color,
                    marginBottom: '10px',
                    fontWeight: 800
                  }}
                >
                  {pillar.tag}
                </div>

                {/* Pillar Title */}
                <h3 style={{ fontSize: '1.24rem', fontWeight: 800, color: '#fff', lineHeight: 1.3, marginBottom: '14px' }}>
                  {pillar.title}
                </h3>

                {/* Description */}
                <p style={{ color: 'var(--text-silver)', fontSize: '0.9rem', lineHeight: 1.65, marginBottom: '20px' }}>
                  {pillar.desc}
                </p>

                {/* Tactical Chips Row */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '6px',
                    marginBottom: '20px'
                  }}
                >
                  {pillar.chips.map((chip, cIdx) => (
                    <span
                      key={cIdx}
                      style={{
                        fontSize: '0.68rem',
                        padding: '3px 10px',
                        borderRadius: '9999px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        color: 'var(--text-dim)',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700
                      }}
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                {/* Tactical Micro Simulation Banner */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    background: 'rgba(0, 0, 0, 0.4)',
                    border: `1px dashed ${pillar.color}40`,
                    marginBottom: '20px',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  {pillar.simType === 'video' && <div className="video-scan-line" />}
                  {pillar.simType === 'tactics' && (
                    <span
                      className="tactical-ball"
                      style={{
                        display: 'inline-block',
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: pillar.color,
                        boxShadow: `0 0 8px ${pillar.color}`
                      }}
                    />
                  )}
                  {pillar.simType === 'intensity' && (
                    <Activity size={14} color={pillar.color} style={{ animation: 'beaconPulse 1.2s infinite' }} />
                  )}
                  {pillar.simType === 'growth' && (
                    <Zap size={14} color={pillar.color} />
                  )}
                  {pillar.simType === 'video' && (
                    <Target size={14} color={pillar.color} />
                  )}
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontFamily: 'var(--font-display)',
                      color: pillar.color,
                      letterSpacing: '0.1em',
                      fontWeight: 800
                    }}
                  >
                    {pillar.simLabel}
                  </span>
                </div>
              </div>

              {/* Dynamic Live Metric Progress Bar at Bottom */}
              <div style={{ width: '100%', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 800, marginBottom: '8px' }}>
                  <span style={{ color: 'var(--text-silver)', fontSize: '0.78rem' }}>{pillar.metric}</span>
                  <span style={{ color: pillar.color, fontFamily: 'var(--font-display)', fontWeight: 900 }}>{pillar.score}</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '9999px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: pillar.score,
                      height: '100%',
                      background: `linear-gradient(90deg, ${pillar.color}60, ${pillar.color})`,
                      boxShadow: `0 0 12px ${pillar.color}`,
                      borderRadius: '9999px'
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

