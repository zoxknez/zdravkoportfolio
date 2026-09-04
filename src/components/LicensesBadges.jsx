import React from 'react';
import { Award, GraduationCap, ShieldCheck, CheckCircle2, Star, Shield } from 'lucide-react';

export default function LicensesBadges({ data, lang }) {
  const { licenses } = data;

  return (
    <section id="licenses" className="section-wrapper" style={{ position: 'relative' }}>
      <div className="container">
        {/* Header */}
        <div className="section-header center">
          <div className="badge-tag">{lang === 'sr' ? 'AKREDITACIJE & DIPLOME' : 'ACCREDITATIONS & DIPLOMAS'}</div>
          <h2 className="section-title">
            {licenses.sectionTitle}
          </h2>
          <p className="section-subtitle">
            {licenses.sectionSub}
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '28px'
          }}
        >
          {licenses.items.map((lic, idx) => {
            const isUefaA = lic.code === 'UEFA A';
            return (
              <div
                key={idx}
                className="pro-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  border: isUefaA ? '1.5px solid var(--gold-500)' : '1px solid var(--border-glass)',
                  background: isUefaA
                    ? 'radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.16) 0%, rgba(14, 18, 26, 0.95) 75%)'
                    : 'var(--bg-card)',
                  boxShadow: isUefaA ? '0 15px 40px rgba(212, 175, 55, 0.2)' : 'none',
                  position: 'relative'
                }}
              >
                <div>
                  {/* Top Badge Icon & Year */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '24px'
                    }}
                  >
                    <div
                      style={{
                        width: '58px',
                        height: '58px',
                        borderRadius: '16px',
                        background: isUefaA
                          ? 'var(--gold-gradient)'
                          : lic.color === 'blue'
                            ? 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)'
                            : 'linear-gradient(135deg, #334155 0%, #1e293b 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: isUefaA ? '0 6px 25px rgba(212, 175, 55, 0.4)' : 'none'
                      }}
                    >
                      {lic.code === 'AFB' ? (
                        <GraduationCap size={30} color="#fff" />
                      ) : (
                        <Award size={30} color={isUefaA ? '#050608' : '#fff'} />
                      )}
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 14px',
                        borderRadius: '9999px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid var(--border-glass)',
                        fontSize: '0.84rem',
                        fontWeight: 800,
                        color: isUefaA ? 'var(--gold-300)' : '#e2e8f0'
                      }}
                    >
                      <Star size={13} color={isUefaA ? '#d4af37' : '#94a3b8'} />
                      <span>{lic.year}</span>
                    </div>
                  </div>

                  {/* Title & Authority */}
                  <h3
                    style={{
                      fontSize: '1.35rem',
                      fontWeight: 900,
                      color: isUefaA ? 'var(--gold-300)' : '#fff',
                      marginBottom: '8px'
                    }}
                  >
                    {lic.title}
                  </h3>
                  <div
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--text-dim)',
                      fontFamily: 'var(--font-display)',
                      letterSpacing: '0.1em',
                      marginBottom: '18px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <ShieldCheck size={16} color="#10b981" />
                    <span>{lic.authority}</span>
                  </div>

                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                    {lic.desc}
                  </p>
                </div>

                {/* Bottom Verified Status */}
                <div
                  style={{
                    marginTop: '28px',
                    paddingTop: '16px',
                    borderTop: '1px solid var(--border-glass)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.8rem',
                    color: '#34d399',
                    fontWeight: 800
                  }}
                >
                  <CheckCircle2 size={16} color="#10b981" />
                  <span>{lang === 'sr' ? 'Zvanično Verifikovano' : 'Officially Certified'}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
