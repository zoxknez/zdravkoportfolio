import React from 'react';
import { ArrowDown, ArrowUpRight, Award, FileText } from 'lucide-react';

const clubs = [
  ['ŽFK Crvena zvezda', 'zvezda'],
  ['Čukarički', 'cukaricki'],
  ['Fudbalski savez Srbije', 'srbija'],
  ['Liaoning Tieren', 'liaoning'],
  ['Radnički Zrenjanin', 'radnicki'],
  ['Sloboda Novi Kozarci', 'sloboda']
];

export default function HeroSection({ data, lang, onOpenCV }) {
  const { hero } = data;
  const sr = lang === 'sr';
  return (
    <section id="hero" className="coach-hero" aria-labelledby="coach-name">
      <div className="container">
        <div className="coach-hero-layout">
          <div className="coach-hero-copy">
            <div className="coach-hero-kicker"><Award size={17} aria-hidden="true" /> {hero.license}</div>
            <h1 id="coach-name">Zdravko <span>Rauković</span></h1>
            <p className="coach-hero-role">{hero.role}</p>
            <p className="coach-hero-tagline">{sr ? '15 godina trenerskog iskustva, od rada sa mladim talentima do seniorskog fudbala.' : '15 years of coaching experience, from developing young talent to senior football.'}</p>
            <div className="coach-hero-actions">
              <a href="#contact" className="btn-gold">{sr ? 'Kontaktirajte me' : 'Contact me'} <ArrowUpRight size={17} aria-hidden="true" /></a>
              <button type="button" className="btn-ghost" onClick={onOpenCV}><FileText size={17} aria-hidden="true" /> {sr ? 'Pogledajte CV' : 'View CV'}</button>
            </div>
            <a href="#tactics" className="coach-tactics-link"><ArrowDown size={16} aria-hidden="true" /> {sr ? 'Pogledajte taktičku tablu' : 'Explore the tactical board'}</a>
          </div>
          <figure className="coach-hero-photo">
            <img src="/images/coach-pitch-walk.jpg" alt={sr ? 'Zdravko Rauković na fudbalskom terenu' : 'Zdravko Rauković on the football pitch'} fetchPriority="high" />
          </figure>
        </div>
        <div className="coach-clubs">
          <p>{sr ? 'Klubovi i savezi' : 'Clubs and associations'}</p>
          <ul>{clubs.map(([name, image]) => <li key={image}><span className="coach-club-crest"><img src={'/images/crests/' + image + '-crest.png'} alt="" width="48" height="48" /></span><span>{name}</span></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
