import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle2, Copy, Check, Sparkles, Shield, Clock, ArrowUpRight } from 'lucide-react';

export default function ContactSection({ data, lang }) {
  const { contact } = data;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    lang === 'sr'
      ? "Pozdrav gospodine Raukoviću, pišem Vam u vezi potencijalnog trenerskog angažmana / saradnje."
      : "Hello Coach Rauković, I am reaching out regarding a potential coaching engagement / collaboration."
  );

  return (
    <section id="contact" className="section-wrapper" style={{ position: 'relative' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Header - Centered */}
        <div className="section-header center">
          <div className="badge-tag">{lang === 'sr' ? 'DIREKTAN KONTAKT & ANGAŽMANI' : 'DIRECT LIAISON & INQUIRIES'}</div>
          <h2 className="section-title">
            {contact.sectionTitle}
          </h2>
          <p className="section-subtitle">
            {contact.sectionSub}
          </p>
        </div>

        {/* Live Availability Status Pill */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 22px',
            borderRadius: '9999px',
            background: 'rgba(16, 185, 129, 0.12)',
            border: '1.5px solid rgba(16, 185, 129, 0.4)',
            marginBottom: '44px',
            boxShadow: '0 0 25px rgba(16, 185, 129, 0.2)'
          }}
        >
          <span className="beacon-dot" style={{ background: '#10b981' }} />
          <span
            style={{
              fontSize: '0.82rem',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              color: '#34d399',
              letterSpacing: '0.04em'
            }}
          >
            {lang === 'sr' ? 'OTVOREN ZA NOVE TRENERSKE PROJEKTE & MEĐUNARODNE PONUDE' : 'OPEN TO HEAD COACH & TECHNICAL APPOINTMENTS GLOBALLY'}
          </span>
        </div>

        {/* Two-Column Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '32px',
            width: '100%',
            maxWidth: '1120px'
          }}
        >
          {/* Left Column: VIP Direct Action Channels */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {/* VIP WhatsApp Direct Chat */}
            <a
              href={`https://wa.me/381694032703?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pro-card shimmer-active"
              style={{
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '24px 26px',
                border: '1.5px solid rgba(37, 211, 102, 0.45)',
                background: 'radial-gradient(circle at 0% 50%, rgba(37, 211, 102, 0.15) 0%, rgba(11, 15, 23, 0.98) 80%)',
                boxShadow: '0 10px 30px rgba(37, 211, 102, 0.18)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '16px',
                    background: 'rgba(37, 211, 102, 0.2)',
                    border: '1px solid rgba(37, 211, 102, 0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 0 15px rgba(37, 211, 102, 0.3)'
                  }}
                >
                  <MessageSquare size={24} color="#25D366" />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', fontFamily: 'var(--font-heading)', fontWeight: 800, color: '#25D366', letterSpacing: '0.04em' }}>
                    <span className="beacon-dot" style={{ background: '#25D366' }} />
                    WHATSAPP DIREKTAN CHAT
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#fff', marginTop: '2px' }}>
                    {contact.phone}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-silver)', marginTop: '2px' }}>
                    {lang === 'sr' ? 'Trenutna komunikacija u realnom vremenu' : 'Instant direct messaging & voice'}
                  </div>
                </div>
              </div>
              <ArrowUpRight size={22} color="#25D366" style={{ flexShrink: 0 }} />
            </a>

            {/* Direct Phone Call Card */}
            <div
              className="pro-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '24px 26px',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                background: 'radial-gradient(circle at 0% 50%, rgba(212, 175, 55, 0.1) 0%, rgba(11, 15, 23, 0.98) 80%)'
              }}
            >
              <a
                href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  textDecoration: 'none',
                  flexGrow: 1
                }}
              >
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '16px',
                    background: 'rgba(212, 175, 55, 0.15)',
                    border: '1px solid var(--border-gold)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 0 15px rgba(212, 175, 55, 0.25)'
                  }}
                >
                  <Phone size={22} color="#d4af37" />
                </div>
                <div>
                  <div style={{ fontSize: '0.74rem', fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--gold-300)', letterSpacing: '0.04em' }}>
                    {lang === 'sr' ? 'DIREKTAN TELEFONSKI POZIV' : 'DIRECT VOICE LINE'}
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#fff', marginTop: '2px' }}>
                    {contact.phone}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-silver)', marginTop: '2px' }}>
                    {lang === 'sr' ? 'Dostupan za zvanične razgovore' : 'Available for technical discussions'}
                  </div>
                </div>
              </a>

              <button
                onClick={() => handleCopy(contact.phone, 'phone')}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  color: copiedField === 'phone' ? '#10b981' : 'var(--text-silver)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s ease',
                  flexShrink: 0
                }}
                title="Kopiraj broj"
              >
                {copiedField === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedField === 'phone' ? (lang === 'sr' ? 'Kopirano' : 'Copied') : (lang === 'sr' ? 'Kopiraj' : 'Copy')}</span>
              </button>
            </div>

            {/* Official Email Card */}
            <div
              className="pro-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '24px 26px',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                background: 'radial-gradient(circle at 0% 50%, rgba(56, 189, 248, 0.08) 0%, rgba(11, 15, 23, 0.98) 80%)'
              }}
            >
              <a
                href={`mailto:${contact.email}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  textDecoration: 'none',
                  flexGrow: 1
                }}
              >
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '16px',
                    background: 'rgba(56, 189, 248, 0.15)',
                    border: '1px solid rgba(56, 189, 248, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 0 15px rgba(56, 189, 248, 0.25)'
                  }}
                >
                  <Mail size={22} color="#38bdf8" />
                </div>
                <div>
                  <div style={{ fontSize: '0.74rem', fontFamily: 'var(--font-heading)', fontWeight: 800, color: '#38bdf8', letterSpacing: '0.04em' }}>
                    {lang === 'sr' ? 'ZVANIČNA EMAIL ADRESA' : 'OFFICIAL EMAIL DOSSIER'}
                  </div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#fff', marginTop: '2px' }}>
                    {contact.email}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-silver)', marginTop: '2px' }}>
                    {lang === 'sr' ? 'Prijem zvaničnih klupskih dopisa' : 'Official club correspondence'}
                  </div>
                </div>
              </a>

              <button
                onClick={() => handleCopy(contact.email, 'email')}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  color: copiedField === 'email' ? '#10b981' : 'var(--text-silver)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s ease',
                  flexShrink: 0
                }}
                title="Kopiraj email"
              >
                {copiedField === 'email' ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedField === 'email' ? (lang === 'sr' ? 'Kopirano' : 'Copied') : (lang === 'sr' ? 'Kopiraj' : 'Copy')}</span>
              </button>
            </div>

            {/* Base Location & Global Mobility */}
            <div
              className="pro-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '18px',
                padding: '22px 26px',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}
            >
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '16px',
                  background: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <MapPin size={22} color="#ef4444" />
              </div>
              <div>
                <div style={{ fontSize: '0.74rem', fontFamily: 'var(--font-heading)', fontWeight: 800, color: '#ef4444', letterSpacing: '0.04em' }}>
                  LOKACIJA & MOBILNOST
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#fff', marginTop: '2px' }}>
                  {contact.location}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-silver)', marginTop: '2px' }}>
                  Spreman za inostrane angažmane (Srbija • Evropa • Azija)
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Executive Inquiry Dossier Form */}
          <div
            className="pro-card"
            style={{
              padding: '36px 32px',
              border: '1px solid rgba(212, 175, 55, 0.3)',
              background: 'radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.08) 0%, rgba(11, 15, 23, 0.98) 75%)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.85)'
            }}
          >
            {submitted ? (
              <div
                style={{
                  minHeight: '380px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  gap: '18px'
                }}
              >
                <div
                  style={{
                    width: '70px',
                    height: '70px',
                    borderRadius: '50%',
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '2.5px solid #10b981',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 30px rgba(16, 185, 129, 0.4)'
                  }}
                >
                  <CheckCircle2 size={40} color="#10b981" />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#fff' }}>
                  {lang === 'sr' ? 'Upit je Uspešno Prosleđen!' : 'Inquiry Successfully Received!'}
                </h3>
                <p style={{ color: 'var(--text-silver)', fontSize: '0.95rem', maxWidth: '380px', lineHeight: 1.6 }}>
                  {contact.successMsg}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-gold"
                  style={{ marginTop: '12px', padding: '12px 28px', fontSize: '0.86rem' }}
                >
                  {lang === 'sr' ? 'Pošalji Još Jednu Poruku' : 'Send Another Message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <h3 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', marginBottom: '4px' }}>
                    {lang === 'sr' ? 'Pošaljite Zvaničan Upit' : 'Send an Executive Inquiry'}
                  </h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-silver)', lineHeight: 1.5 }}>
                    {lang === 'sr' ? 'Direktna komunikacija sa štabom. Garantovana diskrecija.' : 'Direct confidential communication with Coach Rauković.'}
                  </p>
                </div>

                <div>
                  <input
                    type="text"
                    required
                    placeholder={contact.formName}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '16px 20px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#fff',
                      fontSize: '0.94rem',
                      fontFamily: 'var(--font-body)',
                      outline: 'none',
                      transition: 'all 0.25s ease'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--gold-500)';
                      e.target.style.boxShadow = '0 0 15px rgba(212, 175, 55, 0.25)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <input
                    type="email"
                    required
                    placeholder={contact.formEmail}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '16px 20px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#fff',
                      fontSize: '0.94rem',
                      fontFamily: 'var(--font-body)',
                      outline: 'none',
                      transition: 'all 0.25s ease'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--gold-500)';
                      e.target.style.boxShadow = '0 0 15px rgba(212, 175, 55, 0.25)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />

                  <input
                    type="tel"
                    placeholder={contact.formPhone}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '16px 20px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#fff',
                      fontSize: '0.94rem',
                      fontFamily: 'var(--font-body)',
                      outline: 'none',
                      transition: 'all 0.25s ease'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--gold-500)';
                      e.target.style.boxShadow = '0 0 15px rgba(212, 175, 55, 0.25)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <input
                    type="text"
                    placeholder={contact.formSubject}
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '16px 20px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#fff',
                      fontSize: '0.94rem',
                      fontFamily: 'var(--font-body)',
                      outline: 'none',
                      transition: 'all 0.25s ease'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--gold-500)';
                      e.target.style.boxShadow = '0 0 15px rgba(212, 175, 55, 0.25)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <textarea
                    required
                    rows={4}
                    placeholder={contact.formMessage}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '16px 20px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#fff',
                      fontSize: '0.94rem',
                      fontFamily: 'var(--font-body)',
                      outline: 'none',
                      resize: 'vertical',
                      transition: 'all 0.25s ease'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--gold-500)';
                      e.target.style.boxShadow = '0 0 15px rgba(212, 175, 55, 0.25)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                {/* Shiny Gold Executive Submit Button */}
                <button
                  type="submit"
                  className="btn-gold"
                  style={{
                    width: '100%',
                    padding: '18px 28px',
                    fontSize: '0.96rem',
                    borderRadius: '12px',
                    marginTop: '4px'
                  }}
                >
                  <Send size={18} />
                  <span>{contact.sendButton}</span>
                </button>

                {/* Guarantee Note */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    fontSize: '0.76rem',
                    color: 'var(--text-dim)',
                    fontFamily: 'var(--font-heading)',
                    marginTop: '2px'
                  }}
                >
                  <Shield size={14} color="#10b981" />
                  <span>{lang === 'sr' ? 'Poverljivost zagarantovana • Odgovor u roku od 24h' : 'Confidentiality assured • 24h response guarantee'}</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
