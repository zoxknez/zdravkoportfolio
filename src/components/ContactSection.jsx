import React, { useState } from 'react';
import { ArrowUpRight, Copy, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';

export default function ContactSection({ data, lang }) {
  const { contact } = data;
  const sr = lang === 'sr';
  const [status, setStatus] = useState('');
  const [draft, setDraft] = useState('');
  const phone = contact.phone.replace(/[^+\d]/g, '');
  const whatsapp = 'https://wa.me/' + phone.replace(/^\+/, '');
  const copy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(sr ? 'Kopirano.' : 'Copied.');
    } catch {
      setStatus(sr ? 'Kopiranje nije dostupno. Označite i kopirajte tekst ručno.' : 'Copy is unavailable. Select and copy the text manually.');
    }
  };

  const prepare = (event) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get('name')).trim();
    const message = String(fields.get('message')).trim();
    if (!name || !message) {
      setStatus(sr ? 'Unesite ime i poruku.' : 'Enter your name and message.');
      return;
    }
    const subject = String(fields.get('subject')).trim() || (sr ? 'Upit za saradnju' : 'Coaching inquiry');
    const body = [message, '', name, String(fields.get('email')).trim()].join('\r\n');
    setDraft('mailto:' + contact.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body));
    setStatus(sr ? 'Nacrt je spreman. Poruka još nije poslata.' : 'Draft ready. Your message has not been sent.');
  };
  const channels = [
    [Mail, sr ? 'E-pošta' : 'Email', contact.email, 'mailto:' + contact.email, true],
    [Phone, sr ? 'Telefon' : 'Phone', contact.phone, 'tel:' + phone, true],
    [MessageSquare, 'WhatsApp', sr ? 'Otvorite razgovor' : 'Open chat', whatsapp, false]
  ];

  return (
    <section id="contact" className="section-wrapper coach-contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">{sr ? 'SARADNJA' : 'COACHING INQUIRIES'}</div>
          <h2 id="contact-title" className="section-title">{sr ? 'Kontakt' : 'Contact'}</h2>
          <p className="section-subtitle">{sr ? 'Za razgovor o trenerskom angažmanu ili saradnji, izaberite način koji Vam odgovara.' : 'Choose how you would like to get in touch about a coaching role or collaboration.'}</p>
        </div>
        <div className="coach-contact-grid">
          <div className="coach-channel-list">
            {channels.map(([Icon, name, detail, href, canCopy]) => (
              <div key={name} className="coach-channel">
                <a href={href} {...(name === 'WhatsApp' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <Icon size={21} aria-hidden="true" /><span><small>{name}</small>{detail}</span><ArrowUpRight size={17} aria-hidden="true" />
                </a>
                {canCopy && <button type="button" onClick={() => copy(detail)} aria-label={(sr ? 'Kopirajte: ' : 'Copy: ') + name}><Copy size={18} aria-hidden="true" /></button>}
              </div>
            ))}
            <p className="coach-location"><MapPin size={17} aria-hidden="true" />{contact.location}</p>
          </div>
          <form className="coach-inquiry" onSubmit={prepare} onChange={() => { if (draft) setDraft(''); if (status) setStatus(''); }}>
            <h3>{sr ? 'Pripremite upit' : 'Prepare an inquiry'}</h3>
            <p>{sr ? 'Sajt ne šalje poruke. Nacrt otvorite i pošaljite iz svog programa za e-poštu.' : 'This site does not send messages. Open the draft and send it from your email app.'}</p>
            <div className="coach-field-row">
              <label>{sr ? 'Ime i prezime' : 'Full name'}<input name="name" autoComplete="name" required maxLength={100} /></label>
              <label>{sr ? 'Vaša e-pošta' : 'Your email'}<input name="email" type="email" autoComplete="email" required maxLength={150} /></label>
            </div>
            <label>{sr ? 'Tema (opciono)' : 'Subject (optional)'}<input name="subject" maxLength={120} /></label>
            <label>{sr ? 'Poruka' : 'Message'}<textarea name="message" required rows={4} maxLength={1200} /></label>
            <button type="submit" className="btn-gold">{sr ? 'Pripremite nacrt' : 'Prepare draft'}</button>
            {draft && <a href={draft} className="btn-ghost">{sr ? 'Otvorite nacrt u e-pošti' : 'Open draft in email'} <ArrowUpRight size={17} aria-hidden="true" /></a>}
          </form>
        </div>
        <p className="coach-contact-status" role="status">{status}</p>
      </div>
    </section>
  );
}
