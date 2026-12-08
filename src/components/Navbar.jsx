import React, { useRef, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';

const links = [
  ['about', 'O meni', 'About'],
  ['tactics', 'Taktika', 'Tactics'],
  ['experience', 'Iskustvo', 'Experience'],
  ['licenses', 'Licence', 'Licenses'],
  ['competencies', 'Kompetencije', 'Skills'],
  ['gallery', 'Galerija', 'Gallery'],
  ['contact', 'Kontakt', 'Contact']
];

export default function Navbar({ lang, setLang, onOpenCV }) {
  const sr = lang === 'sr';
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const items = links.map(([id, labelSr, labelEn]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{sr ? labelSr : labelEn}</a>);
  return (
    <header className="coach-header" onKeyDown={e => {
      if (open && e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="container coach-header-row">
        <a className="coach-brand" href="#hero" onClick={() => setOpen(false)}>
          <span aria-hidden="true">ZR</span><span>Zdravko Rauković</span>
        </a>
        <nav className="coach-desktop-nav" aria-label={sr ? 'Glavni meni' : 'Main navigation'}>{items}</nav>
        <div className="coach-header-controls">
          <button type="button" aria-label={sr ? 'Switch to English' : 'Pređite na srpski'} onClick={() => setLang(sr ? 'en' : 'sr')}>{sr ? 'EN' : 'SR'}</button>
          <button type="button" className="coach-header-cv" aria-label={sr ? 'Pogledajte CV' : 'View CV'} onClick={onOpenCV}><FileText size={17} aria-hidden="true" /> CV</button>
          <button ref={toggle} type="button" className="coach-nav-toggle" aria-controls="coach-mobile-nav" aria-expanded={open} aria-label={sr ? 'Meni' : 'Menu'} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="coach-mobile-nav" className="coach-mobile-nav" aria-label={sr ? 'Meni za mobilne uređaje' : 'Mobile navigation'} hidden={!open}>{items}</nav>
    </header>
  );
}
