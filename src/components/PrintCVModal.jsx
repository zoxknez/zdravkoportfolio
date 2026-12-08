import React, { useEffect, useRef } from 'react';
import { X, Printer, Download, Award, Shield, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';

export default function PrintCVModal({ data, lang, onClose }) {
  const { hero, about, experience, licenses, competencies, contact } = data;

  const dialog = useRef(null);
  useEffect(() => {
    const opener = document.activeElement;
    const element = dialog.current;
    element.showModal();
    return () => {
      if (element.open) element.close();
      opener?.focus();
    };
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <dialog className="coach-cv-dialog" ref={dialog} aria-label={lang === 'sr' ? 'Biografija za štampu' : 'Printable CV'} onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#0c1017',
          border: '1px solid var(--border-gold)',
          borderRadius: 'var(--radius-lg)',
          width: '100%',
          maxWidth: '860px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
          overflow: 'hidden',
          position: 'relative'
        }}
        id="cv-modal-content"
      >
        {/* Header Bar */}
        <div
          style={{
            padding: '18px 26px',
            background: 'rgba(18, 24, 36, 0.95)',
            borderBottom: '1px solid var(--border-gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Award size={22} color="#d4af37" />
            <span style={{ fontWeight: 800, fontSize: '1.1rem', color: '#fff' }}>
              {data.cvModal.title}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={handlePrint}
              className="btn-gold"
              style={{ padding: '8px 18px', fontSize: '0.84rem' }}
            >
              <Printer size={16} />
              <span>{data.cvModal.printBtn}</span>
            </button>

            <button
              type="button"
              aria-label={lang === 'sr' ? 'Zatvorite CV' : 'Close CV'}
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: 'none',
                color: '#fff',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div
          style={{
            padding: '36px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
            color: '#e2e8f0'
          }}
          className="print-area"
        >
          {/* Header Info */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
              borderBottom: '2px solid var(--gold-primary)',
              paddingBottom: '24px',
              flexWrap: 'wrap'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <img
                src="/images/coach-portrait.png"
                alt="Zdravko Rauković"
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '3px solid var(--gold-primary)'
                }}
              />
              <div>
                <h1 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fff', marginBottom: '4px' }}>
                  ZDRAVKO RAUKOVIĆ
                </h1>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--gold-light)' }}>
                  FUDBALSKI TRENER • UEFA A LICENCA
                </div>
                <div style={{ fontSize: '0.84rem', color: '#94a3b8', marginTop: '4px' }}>
                  Akademija Fudbala Beograd • 15 Godina Trenerskog Iskustva
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={14} color="#d4af37" />
                <span>{contact.phone}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={14} color="#38bdf8" />
                <span>{contact.email}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={14} color="#ef4444" />
                <span>{contact.location}</span>
              </div>
            </div>
          </div>

          {/* Profile Statement */}
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--gold-light)', marginBottom: '8px' }}>
              {lang === 'sr' ? 'PROFIL I TRENERSKA VIZIJA' : 'PROFILE & VISION'}
            </h3>
            <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: '#cbd5e1' }}>
              {about.bio}
            </p>
          </div>

          {/* Career History Table / Cards */}
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--gold-light)', marginBottom: '14px' }}>
              {lang === 'sr' ? 'TRENERSKO ISKUSTVO' : 'COACHING EXPERIENCE'}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {experience.items.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '12px 16px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    borderRadius: '8px',
                    borderLeft: `3px solid ${item.color || 'var(--gold-primary)'}`
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontWeight: 800, color: '#fff' }}>{item.club}</span>
                    <span style={{ fontWeight: 700, color: 'var(--gold-light)', fontSize: '0.84rem' }}>
                      {item.period}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#e2e8f0', fontWeight: 600 }}>{item.role}</div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '2px' }}>{item.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Licences & Education */}
          <div className="cv-columns-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--gold-light)', marginBottom: '10px' }}>
                {lang === 'sr' ? 'LICENCE' : 'LICENCES'}
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem' }}>
                  <CheckCircle2 size={15} color="#10b981" />
                  <span>UEFA A Licenca (2021) — FSS / UEFA</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem' }}>
                  <CheckCircle2 size={15} color="#10b981" />
                  <span>UEFA B Licenca (2014) — FSS / UEFA</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem' }}>
                  <CheckCircle2 size={15} color="#10b981" />
                  <span>UEFA C Licenca (2012) — FSS / UEFA</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--gold-light)', marginBottom: '10px' }}>
                {lang === 'sr' ? 'OBRAZOVANJE' : 'EDUCATION'}
              </h3>
              <p style={{ fontSize: '0.86rem', color: '#cbd5e1' }}>
                <strong>Akademija Fudbala Beograd</strong><br />
                Diplomirani fudbalski trener
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #cv-modal-content, #cv-modal-content * {
            visibility: visible;
          }
          #cv-modal-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100% !important;
            max-width: 100% !important;
            background: #ffffff !important;
            color: #000000 !important;
            box-shadow: none !important;
            border: none !important;
          }
          .print-area {
            color: #111827 !important;
          }
        }
      `}</style>
    </dialog>
  );
}
