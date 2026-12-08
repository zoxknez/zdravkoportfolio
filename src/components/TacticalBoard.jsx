import React, { useState } from 'react';
import { Play, Shield, Zap, Target, Users, CheckCircle2, Info, Activity, Sliders, ArrowUpRight } from 'lucide-react';

export default function TacticalBoard({ data, lang }) {
  const { tactics } = data;
  const [activeFormationId, setActiveFormationId] = useState('4-3-3');
  const [activePhase, setActivePhase] = useState('attack');
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const currentFormation = tactics.formations.find((f) => f.id === activeFormationId) || tactics.formations[0];

  const phases = lang === 'sr' ? [
    { id: 'attack', label: 'Izgradnja Napada (Build-Up)' },
    { id: 'press', label: 'Visoki Presing (Gegenpress)' },
    { id: 'defense', label: 'Defanzivni Blok (Mid-Block)' }
  ] : [
    { id: 'attack', label: 'Offensive Build-Up' },
    { id: 'press', label: 'High Counter-Press' },
    { id: 'defense', label: 'Compact Mid-Block' }
  ];

  return (
    <section id="tactics" className="section-wrapper" style={{ position: 'relative' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Header - Centered */}
        <div className="section-header center">
          <div className="badge-tag">{lang === 'sr' ? 'INTERAKTIVNI TAKTIČKI CENTAR' : 'INTERACTIVE TACTICAL CENTER'}</div>
          <h2 className="section-title">
            {tactics.sectionTitle}
          </h2>
          <p className="section-subtitle">
            {tactics.sectionSub}
          </p>
        </div>

        {/* Formation Selection Switcher - Centered */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '14px',
            marginBottom: '28px',
            flexWrap: 'wrap'
          }}
        >
          {tactics.formations.map((f) => {
            const isActive = f.id === activeFormationId;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={isActive}
                className="formation-pill"
                onClick={() => {
                  setActiveFormationId(f.id);
                  setSelectedPlayer(null);
                }}
                style={{
                  padding: '14px 28px',
                  borderRadius: '9999px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.94rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  border: isActive ? '1.5px solid var(--gold-500)' : '1px solid var(--border-glass)',
                  background: isActive ? 'var(--gold-gradient)' : 'rgba(16, 21, 32, 0.8)',
                  color: isActive ? '#050608' : '#fff',
                  boxShadow: isActive ? '0 10px 30px rgba(212, 175, 55, 0.45)' : 'none'
                }}
              >
                {f.name}
              </button>
            );
          })}
        </div>

        {/* Phase of Play Sub-switcher - Clean Modern Font & Interactive Glowing Pills */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '32px',
            flexWrap: 'wrap'
          }}
        >
          {phases.map((p) => {
            const isPhaseActive = activePhase === p.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={isPhaseActive}
                className="phase-pill"
                onClick={() => setActivePhase(p.id)}
                style={{
                  padding: '9px 22px',
                  borderRadius: '9999px',
                  fontSize: '0.86rem',
                  fontFamily: 'var(--font-heading)',
                  letterSpacing: '0.03em',
                  fontWeight: 800,
                  cursor: 'pointer',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  border: isPhaseActive ? '1.5px solid #10b981' : '1px solid rgba(255, 255, 255, 0.1)',
                  background: isPhaseActive ? 'rgba(16, 185, 129, 0.22)' : 'rgba(255, 255, 255, 0.03)',
                  color: isPhaseActive ? '#34d399' : 'var(--text-silver)',
                  boxShadow: isPhaseActive ? '0 0 20px rgba(16, 185, 129, 0.35)' : 'none',
                  transform: isPhaseActive ? 'scale(1.03)' : 'none'
                }}
              >
                {p.label}
              </button>
            );
          })}
        </div>

        {/* Tactical Pitch Board Container - Wide & Centered */}
        <div
          style={{
            width: '100%',
            maxWidth: '1080px',
            margin: '0 auto 40px auto',
            position: 'relative'
          }}
        >
          {/* Authentic Real Grass Pitch Board with High-Resolution Field Markings */}
          <div
            className="pitch-real-turf"
            style={{
              height: 'clamp(380px, 60vw, 620px)',
              width: '100%',
              position: 'relative',
              boxShadow: '0 30px 80px rgba(0, 0, 0, 0.9), 0 0 50px rgba(16, 185, 129, 0.2)'
            }}
          >
            {/* SVG Crisp Chalk Lines & Flowing Animated Passing Vectors */}
            <svg
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none'
              }}
              viewBox="0 0 1000 600"
              preserveAspectRatio="none"
            >
              {/* Outer boundary lines */}
              <rect x="25" y="25" width="950" height="550" fill="none" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="3" />

              {/* Half-way line */}
              <line x1="500" y1="25" x2="500" y2="575" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="3" />

              {/* Center circle & spot */}
              <circle cx="500" cy="300" r="80" fill="none" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="3" />
              <circle cx="500" cy="300" r="5" fill="#fff" />

              {/* Left Penalty Area (Opponent Box) */}
              <rect x="25" y="140" width="160" height="320" fill="none" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="3" />
              {/* Left Goal Area */}
              <rect x="25" y="210" width="60" height="180" fill="none" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="3" />
              {/* Left Penalty Spot & Arc */}
              <circle cx="140" cy="300" r="4" fill="#fff" />
              <path d="M 185 240 A 80 80 0 0 1 185 360" fill="none" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="3" />
              {/* Left Goal Net */}
              <rect x="8" y="250" width="17" height="100" fill="rgba(255,255,255,0.15)" stroke="rgba(255, 255, 255, 0.8)" strokeWidth="2" />

              {/* Right Penalty Area (Our Box) */}
              <rect x="815" y="140" width="160" height="320" fill="none" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="3" />
              {/* Right Goal Area */}
              <rect x="915" y="210" width="60" height="180" fill="none" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="3" />
              {/* Right Penalty Spot & Arc */}
              <circle cx="860" cy="300" r="4" fill="#fff" />
              <path d="M 815 240 A 80 80 0 0 0 815 360" fill="none" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="3" />
              {/* Right Goal Net */}
              <rect x="975" y="250" width="17" height="100" fill="rgba(255,255,255,0.15)" stroke="rgba(255, 255, 255, 0.8)" strokeWidth="2" />

              {/* Corner Arcs */}
              <path d="M 25 45 A 20 20 0 0 0 45 25" fill="none" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="2" />
              <path d="M 25 555 A 20 20 0 0 1 45 575" fill="none" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="2" />
              <path d="M 975 45 A 20 20 0 0 1 955 25" fill="none" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="2" />
              <path d="M 975 555 A 20 20 0 0 0 955 575" fill="none" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="2" />

              {/* Dynamic Passing Vectors (Animated Flowing Dash Arrows) */}
              <defs>
                <linearGradient id="vectorGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fae182" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.95" />
                </linearGradient>
                <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#fae182" />
                </marker>
              </defs>

              {/* Flowing Animated Tactical Pass Lines */}
              {activeFormationId === '4-3-3' && (
                <g className="tactical-passing-line">
                  <line x1="880" y1="300" x2="680" y2="300" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="680" y1="300" x2="520" y2="180" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="680" y1="300" x2="520" y2="420" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="520" y1="180" x2="280" y2="120" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="520" y1="420" x2="280" y2="480" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="520" y1="180" x2="220" y2="300" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="520" y1="420" x2="220" y2="300" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                </g>
              )}

              {activeFormationId === '4-2-3-1' && (
                <g className="tactical-passing-line">
                  <line x1="880" y1="300" x2="680" y2="240" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="880" y1="300" x2="680" y2="360" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="680" y1="240" x2="440" y2="300" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="680" y1="360" x2="440" y2="300" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="440" y1="300" x2="280" y2="120" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="440" y1="300" x2="280" y2="480" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="440" y1="300" x2="220" y2="300" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                </g>
              )}

              {activeFormationId === '3-5-2' && (
                <g className="tactical-passing-line">
                  <line x1="880" y1="300" x2="620" y2="300" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="620" y1="300" x2="500" y2="110" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="620" y1="300" x2="500" y2="490" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="500" y1="110" x2="220" y2="220" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="500" y1="490" x2="220" y2="380" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                  <line x1="220" y1="220" x2="220" y2="380" stroke="url(#vectorGold)" strokeWidth="3" strokeDasharray="8 8" markerEnd="url(#arrow)" />
                </g>
              )}
            </svg>

            {/* Coach Dugout Banner on Sideline (hidden on small mobile to avoid player overlap) */}
            <div
              className="pitch-coach-dugout"
              style={{
                position: 'absolute',
                bottom: '12px',
                right: '25px',
                background: 'rgba(5, 7, 12, 0.92)',
                border: '1px solid var(--border-gold)',
                padding: '5px 16px',
                borderRadius: '9999px',
                fontSize: '0.74rem',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                color: 'var(--gold-300)',
                letterSpacing: '0.06em',
                pointerEvents: 'none',
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span className="beacon-dot" style={{ background: '#10b981' }} />
              TEHNIČKI PROSTOR: ZDRAVKO RAUKOVIĆ
            </div>

            {/* Players Positioned (Horizontal Match Orientation: Right=Our GK, Left=Opponent Goal) */}
            {/* Converting coords to horizontal realistic view */}
            {[
              // GK
              { num: 1, role: 'GK', name: 'Golman (Sweeper)', x: 92, y: 50, color: 'gold' },
              // Defenders
              { num: 2, role: 'RB', name: 'Desni Bek', x: 74, y: 16, color: 'blue' },
              { num: 4, role: 'CB', name: 'Štoper Desni', x: 78, y: 38, color: 'blue' },
              { num: 5, role: 'CB', name: 'Štoper Levi', x: 78, y: 62, color: 'blue' },
              { num: 3, role: 'LB', name: 'Levi Bek', x: 74, y: 84, color: 'blue' },
              // Midfielders
              {
                num: 6,
                role: 'DM',
                name: 'Zadnji Vezni',
                x: activeFormationId === '3-5-2' ? 62 : 64,
                y: 50,
                color: 'gold'
              },
              {
                num: 8,
                role: activeFormationId === '4-2-3-1' ? 'DM' : 'CM',
                name: 'Centralni Vezni',
                x: activeFormationId === '4-2-3-1' ? 64 : 52,
                y: activeFormationId === '4-2-3-1' ? 36 : 32,
                color: 'gold'
              },
              {
                num: 10,
                role: activeFormationId === '4-2-3-1' ? 'CAM' : 'AM',
                name: 'Ofanzivni Kreator',
                x: activeFormationId === '4-2-3-1' ? 44 : 52,
                y: activeFormationId === '4-2-3-1' ? 50 : 68,
                color: 'gold'
              },
              // Attackers
              {
                num: 7,
                role: activeFormationId === '3-5-2' ? 'RWB' : 'RW',
                name: 'Desno Krilo',
                x: activeFormationId === '3-5-2' ? 50 : 28,
                y: 18,
                color: 'red'
              },
              {
                num: 11,
                role: activeFormationId === '3-5-2' ? 'LWB' : 'LW',
                name: 'Levo Krilo',
                x: activeFormationId === '3-5-2' ? 50 : 28,
                y: 82,
                color: 'red'
              },
              {
                num: 9,
                role: 'ST',
                name: 'Centarfor',
                x: 22,
                y: 50,
                color: 'red'
              }
            ].map((p) => {
              const isSelected = selectedPlayer?.num === p.num;

              return (
                <button
                  type="button"
                  key={p.num}
                  aria-label={p.num + ' · ' + p.name}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedPlayer(p)}
                  style={{
                    position: 'absolute',
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    transform: 'translate(-50%, -50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.65s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    zIndex: isSelected ? 30 : 15,
                    border: 0,
                    background: 'none'
                  }}
                >
                  {/* Player Token Chip */}
                  <span
                    className="pitch-player-token"
                    style={{
                      width: isSelected ? '46px' : '38px',
                      height: isSelected ? '46px' : '38px',
                      borderRadius: '50%',
                      background: p.role === 'GK'
                        ? 'linear-gradient(135deg, #f59e0b 0%, #b45309 100%)'
                        : p.color === 'red'
                          ? 'linear-gradient(135deg, #e21a22 0%, #991b1b 100%)'
                          : p.color === 'blue'
                            ? 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)'
                            : 'var(--gold-gradient)',
                      border: isSelected
                        ? '3px solid #ffffff'
                        : '2px solid rgba(255, 255, 255, 0.85)',
                      color: p.color === 'gold' && !isSelected ? '#050608' : '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                      fontSize: '0.95rem',
                      fontFamily: 'var(--font-heading)',
                      boxShadow: isSelected
                        ? '0 0 25px #fae182, 0 8px 20px rgba(0,0,0,0.9)'
                        : '0 4px 14px rgba(0,0,0,0.7)',
                      transition: 'all 0.25s ease'
                    }}
                  >
                    {p.num}
                  </span>

                  {/* Player Name and Role Label Below */}
                  <span
                    className="pitch-player-label"
                    style={{
                      marginTop: '6px',
                      background: 'rgba(5, 7, 12, 0.92)',
                      padding: '3px 10px',
                      borderRadius: '6px',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: isSelected ? 'var(--gold-300)' : '#f1f5f9',
                      border: isSelected ? '1px solid var(--gold-500)' : '1px solid rgba(255,255,255,0.15)',
                      whiteSpace: 'nowrap',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.6)'
                    }}
                  >
                    {p.role} • {p.name.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tactical Dossier & Metric KPIs Below - Wide & Centered */}
        <div
          style={{
            width: '100%',
            maxWidth: '1080px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '28px',
            textAlign: 'left'
          }}
        >
          {/* System Principles Card */}
          <div
            className="pro-card shimmer-active"
            style={{
              padding: '34px 28px',
              borderTop: '3px solid var(--gold-500)',
              background: 'radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.1) 0%, rgba(11, 15, 23, 0.98) 80%)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px' }}>
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  background: 'rgba(212, 175, 55, 0.15)',
                  border: '1.5px solid var(--border-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 15px rgba(212, 175, 55, 0.25)'
                }}
              >
                <Target size={22} color="#d4af37" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#ffffff', lineHeight: 1.2 }}>
                  {currentFormation.name}
                </h3>
                <div
                  style={{
                    fontSize: '0.74rem',
                    color: 'var(--gold-300)',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    letterSpacing: '0.05em'
                  }}
                >
                  STRATEŠKA DOKTRINA // FAZA: {phases.find(p => p.id === activePhase)?.label.toUpperCase()}
                </div>
              </div>
            </div>

            <p style={{ color: 'var(--text-silver)', fontSize: '0.94rem', lineHeight: 1.65, marginBottom: '22px' }}>
              {currentFormation.description}
            </p>

            <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '18px' }}>
              <div
                style={{
                  fontSize: '0.76rem',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  color: 'var(--gold-300)',
                  marginBottom: '14px',
                  letterSpacing: '0.04em'
                }}
              >
                KLJUČNI ZAHTEVI U FAZI IGRE:
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {currentFormation.principles.map((p, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span style={{ fontSize: '0.9rem', color: '#f1f5f9', lineHeight: 1.5 }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tactical Sliders & Selected Player Directive Card */}
          <div
            className="pro-card shimmer-active"
            style={{
              padding: '34px 28px',
              borderTop: '3px solid #10b981',
              background: 'radial-gradient(circle at 50% 0%, rgba(16, 185, 129, 0.1) 0%, rgba(11, 15, 23, 0.98) 80%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '1.5px solid rgba(16, 185, 129, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 15px rgba(16, 185, 129, 0.25)'
                  }}
                >
                  <Sliders size={22} color="#10b981" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#ffffff', lineHeight: 1.2 }}>
                    Analitički Pokazatelji
                  </h3>
                  <div
                    style={{
                      fontSize: '0.74rem',
                      color: '#34d399',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 800,
                      letterSpacing: '0.05em'
                    }}
                  >
                    TIMSKI METRICI & TAKTIČKI KPI
                  </div>
                </div>
              </div>

              {/* Dynamic Animated Sliders */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '24px' }}>
                {/* Metric 1 */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 700, marginBottom: '6px' }}>
                    <span style={{ color: 'var(--text-silver)' }}>
                      {activePhase === 'defense' ? 'Kompaktnost Bloka (Međulinijska razdaljina)' : 'Visina Defanzivne Linije (Offside Trap)'}
                    </span>
                    <span style={{ color: 'var(--gold-300)', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                      {activePhase === 'press' ? '84m (Visoko)' : activePhase === 'defense' ? '22m (Zbijeno)' : '78m'}
                    </span>
                  </div>
                  <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '9999px', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: activePhase === 'press' ? '92%' : activePhase === 'defense' ? '65%' : '82%',
                        height: '100%',
                        background: 'var(--gold-gradient)',
                        boxShadow: '0 0 10px rgba(212, 175, 55, 0.8)',
                        borderRadius: '9999px',
                        transition: 'width 0.5s ease'
                      }}
                    />
                  </div>
                </div>

                {/* Metric 2 */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 700, marginBottom: '6px' }}>
                    <span style={{ color: 'var(--text-silver)' }}>
                      {activePhase === 'press' ? 'Intenzitet Presinga (Gegenpress u 4 sekunde)' : 'Intenzitet Presinga po Izgubljenoj Lopti'}
                    </span>
                    <span style={{ color: '#34d399', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                      {activePhase === 'press' ? '100% (Maksimalno)' : activePhase === 'defense' ? '86%' : '94%'}
                    </span>
                  </div>
                  <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '9999px', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: activePhase === 'press' ? '100%' : activePhase === 'defense' ? '86%' : '94%',
                        height: '100%',
                        background: 'linear-gradient(90deg, #10b981, #34d399)',
                        boxShadow: '0 0 10px rgba(16, 185, 129, 0.8)',
                        borderRadius: '9999px',
                        transition: 'width 0.5s ease'
                      }}
                    />
                  </div>
                </div>

                {/* Metric 3 */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 700, marginBottom: '6px' }}>
                    <span style={{ color: 'var(--text-silver)' }}>Brzina Tranzicije (Vertikalni Pasovi)</span>
                    <span style={{ color: '#38bdf8', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>88%</span>
                  </div>
                  <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '9999px', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: '88%',
                        height: '100%',
                        background: 'linear-gradient(90deg, #0284c7, #38bdf8)',
                        boxShadow: '0 0 10px rgba(56, 189, 248, 0.8)',
                        borderRadius: '9999px'
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Player Directive HUD Box */}
            <div
              style={{
                padding: '16px 18px',
                borderRadius: '14px',
                background: selectedPlayer ? 'rgba(212, 175, 55, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                border: selectedPlayer ? '1.5px solid var(--gold-500)' : '1px dashed rgba(255, 255, 255, 0.15)',
                boxShadow: selectedPlayer ? '0 4px 20px rgba(212, 175, 55, 0.2)' : 'none',
                transition: 'all 0.3s ease'
              }}
            >
              {selectedPlayer ? (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <div style={{ fontWeight: 900, fontSize: '1.05rem', color: '#fff' }}>
                      #{selectedPlayer.num} {selectedPlayer.name}
                    </div>
                    <span
                      style={{
                        padding: '2px 10px',
                        borderRadius: '9999px',
                        background: 'var(--gold-gradient)',
                        color: '#000',
                        fontSize: '0.72rem',
                        fontWeight: 900
                      }}
                    >
                      {selectedPlayer.role}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-silver)', lineHeight: 1.55 }}>
                    Taktički zadatak: Stvaranje pas trougla, kontinuirano skeniranje slobodnog međuprostora i trenutni skok u presing po izgubljenoj lopti.
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-silver)', fontSize: '0.88rem' }}>
                  <Info size={18} color="#d4af37" style={{ flexShrink: 0 }} />
                  <span>Kliknite na bilo kog igrača na terenu za detaljan uvid u taktičke zadatke.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
