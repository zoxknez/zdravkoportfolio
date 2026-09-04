import React, { useState } from 'react';
import { Calendar, Award, Shield, ChevronDown, ChevronUp, MapPin, Briefcase, Trophy, CheckCircle2, Globe, Star } from 'lucide-react';

export default function ExperienceTimeline({ data, lang }) {
  const { experience } = data;
  const [filter, setFilter] = useState('all');

  const clubCrestMap = {
    'zvezda': '/images/crests/zvezda-crest.png',
    'cukaricki': '/images/crests/cukaricki-crest.png',
    'fss': '/images/crests/srbija-crest.png',
    'china': '/images/crests/liaoning-crest.png',
    'radnicki': '/images/crests/radnicki-crest.png',
    'sloboda': '/images/crests/sloboda-crest.png'
  };

  const filters = lang === 'sr' ? [
    { id: 'all', label: 'Svi Angažmani (7)' },
    { id: 'zvezda', label: 'FK Crvena Zvezda' },
    { id: 'senior', label: 'Seniorski Nivo (Šef Stručnog Štaba)' },
    { id: 'youth', label: 'Omladinske Akademije' },
    { id: 'china', label: 'Internacionalno (Kina)' }
  ] : [
    { id: 'all', label: 'All Appointments (7)' },
    { id: 'zvezda', label: 'Red Star Belgrade' },
    { id: 'senior', label: 'Senior Head Coach' },
    { id: 'youth', label: 'Elite Youth Academies' },
    { id: 'china', label: 'International (China)' }
  ];

  const filteredItems = experience.items.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'zvezda') return item.badgeType === 'zvezda';
    if (filter === 'china') return item.badgeType === 'china';
    if (filter === 'senior') return item.type.toLowerCase().includes('senior') || item.role.toLowerCase().includes('šef') || item.role.toLowerCase().includes('head');
    if (filter === 'youth') return item.type.toLowerCase().includes('omladin') || item.type.toLowerCase().includes('youth') || item.role.toLowerCase().includes('mlađih');
    return true;
  });

  return (
    <section id="experience" className="section-wrapper" style={{ position: 'relative' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Header - Centered */}
        <div className="section-header center">
          <div className="badge-tag">{lang === 'sr' ? '15 GODINA TRENERSKOG RADA' : '15 YEARS MANAGERIAL RECORD'}</div>
          <h2 className="section-title">
            {experience.sectionTitle}
          </h2>
          <p className="section-subtitle">
            {experience.sectionSub}
          </p>
        </div>

        {/* Filter Tabs - Centered */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '48px',
            flexWrap: 'wrap'
          }}
        >
          {filters.map((f) => {
            const isActive = filter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                style={{
                  padding: '10px 24px',
                  borderRadius: '9999px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.88rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  border: isActive ? '1.5px solid var(--gold-500)' : '1px solid var(--border-glass)',
                  background: isActive ? 'rgba(212, 175, 55, 0.18)' : 'rgba(16, 21, 32, 0.7)',
                  color: isActive ? 'var(--gold-300)' : 'var(--text-muted)',
                  boxShadow: isActive ? '0 4px 20px rgba(212, 175, 55, 0.25)' : 'none'
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Expansive Centered Grid of Club Cards with Real Crests */}
        <div
          style={{
            width: '100%',
            maxWidth: '1240px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '24px'
          }}
        >
          {filteredItems.map((item, idx) => {
            const isCurrent = item.period.includes('2026');
            const crestImg = clubCrestMap[item.badgeType] || clubCrestMap['zvezda'];

            return (
              <div
                key={idx}
                className="pro-card"
                style={{
                  padding: '34px 30px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderTop: `4px solid ${item.color || 'var(--gold-500)'}`,
                  background: isCurrent
                    ? 'linear-gradient(135deg, rgba(226, 26, 34, 0.12) 0%, rgba(16, 21, 32, 0.95) 100%)'
                    : 'var(--bg-card)',
                  boxShadow: isCurrent ? '0 15px 40px rgba(226, 26, 34, 0.2), 0 0 25px rgba(212, 175, 55, 0.15)' : 'none'
                }}
              >
                <div>
                  {/* Top Bar: Period & Real Club Crest */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      marginBottom: '20px'
                    }}
                  >
                    <div
                      style={{
                        padding: '6px 14px',
                        borderRadius: '8px',
                        background: 'rgba(212, 175, 55, 0.14)',
                        border: '1px solid var(--border-gold)',
                        color: 'var(--gold-300)',
                        fontWeight: 900,
                        fontSize: '0.88rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}
                    >
                      <Calendar size={14} color="#d4af37" />
                      <span>{item.period}</span>
                    </div>

                    {/* Authentic Club Crest Emblem in Top Right */}
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '10px',
                        background: 'rgba(0, 0, 0, 0.5)',
                        border: '1px solid var(--border-glass)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden'
                      }}
                    >
                      <img
                        src={crestImg}
                        alt={item.club}
                        style={{
                          maxHeight: '36px',
                          maxWidth: '36px',
                          objectFit: 'contain'
                        }}
                      />
                    </div>
                  </div>

                  {/* Club Name */}
                  <h3
                    style={{
                      fontSize: '1.45rem',
                      fontWeight: 900,
                      color: '#fff',
                      marginBottom: '8px',
                      lineHeight: 1.2
                    }}
                  >
                    {item.club}
                  </h3>

                  {/* Role Title */}
                  <div
                    style={{
                      fontSize: '1.08rem',
                      fontWeight: 800,
                      color: 'var(--gold-300)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '6px'
                    }}
                  >
                    <Briefcase size={17} color="#d4af37" style={{ flexShrink: 0 }} />
                    <span>{item.role}</span>
                  </div>

                  <div style={{ fontSize: '0.84rem', color: 'var(--text-dim)', marginBottom: '18px' }}>
                    {item.tier}
                  </div>

                  {/* Description / Accomplishment */}
                  <p style={{ color: 'var(--text-silver)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                    {item.description}
                  </p>
                </div>

                {/* Bottom Verification Badge */}
                <div
                  style={{
                    marginTop: '24px',
                    paddingTop: '16px',
                    borderTop: '1px solid var(--border-glass)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.8rem',
                    color: 'var(--text-dim)'
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={15} color="#10b981" />
                    <span>{lang === 'sr' ? 'Zvanična Evidencija' : 'Official Record'}</span>
                  </span>

                  <span style={{ color: item.color || 'var(--gold-500)', fontWeight: 800, fontSize: '0.76rem', textTransform: 'uppercase' }}>
                    {item.type.split(' ')[0]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
