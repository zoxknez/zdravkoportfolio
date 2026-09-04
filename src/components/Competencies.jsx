import React from 'react';
import { Target, Activity, Compass, Users, TrendingUp, Search, Layers, Award } from 'lucide-react';

export default function Competencies({ data, lang }) {
  const { competencies } = data;

  const icons = [
    <TrendingUp size={24} color="#d4af37" />,
    <Target size={24} color="#10b981" />,
    <Activity size={24} color="#38bdf8" />,
    <Layers size={24} color="#f59e0b" />,
    <Award size={24} color="#ec4899" />,
    <Users size={24} color="#a855f7" />,
    <Search size={24} color="#6366f1" />,
    <Compass size={24} color="#14b8a6" />
  ];

  return (
    <section id="competencies" className="section-wrapper" style={{ position: 'relative' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Header - Centered */}
        <div className="section-header center">
          <div className="badge-tag">{lang === 'sr' ? 'PROFESIONALNE KOMPETENCIJE' : 'PROFESSIONAL COMPETENCIES'}</div>
          <h2 className="section-title">
            {competencies.sectionTitle}
          </h2>
          <p className="section-subtitle">
            {competencies.sectionSub}
          </p>
        </div>

        {/* 8-card Grid - Centered & Wide */}
        <div
          style={{
            width: '100%',
            maxWidth: '1240px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '24px'
          }}
        >
          {competencies.items.map((item, idx) => (
            <div
              key={idx}
              className="pro-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '30px 24px',
                textAlign: 'center',
                alignItems: 'center'
              }}
            >
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {/* Icon in Center */}
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '14px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-glass)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '16px'
                  }}
                >
                  {icons[idx % icons.length]}
                </div>

                {/* Score */}
                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 900,
                    fontSize: '1.5rem',
                    color: 'var(--gold-300)',
                    marginBottom: '6px'
                  }}
                >
                  {item.score}%
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontSize: '1.12rem',
                    fontWeight: 800,
                    marginBottom: '10px',
                    color: '#fff',
                    lineHeight: 1.3
                  }}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '22px' }}>
                  {item.desc}
                </p>
              </div>

              {/* Progress Bar in Center */}
              <div style={{ width: '100%' }}>
                <div
                  style={{
                    width: '100%',
                    height: '6px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    borderRadius: '9999px',
                    overflow: 'hidden'
                  }}
                >
                  <div
                    style={{
                      width: `${item.score}%`,
                      height: '100%',
                      background: idx % 2 === 0
                        ? 'var(--gold-gradient)'
                        : 'linear-gradient(90deg, #10b981 0%, #34d399 100%)',
                      borderRadius: '9999px',
                      boxShadow: '0 0 12px rgba(212, 175, 55, 0.5)'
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
