import React, { useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export default function GallerySection({ data, lang }) {
  const { gallery } = data;
  const sr = lang === 'sr';
  const [active, setActive] = useState(0);
  const modal = useRef(null);
  const opener = useRef(null);
  const move = (delta) => setActive(i => (i + delta + gallery.photos.length) % gallery.photos.length);
  const photo = gallery.photos[active];
  return (
    <section id="gallery" className="section-wrapper" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">{sr ? 'FOTOGRAFIJE' : 'PHOTOGRAPHY'}</div>
          <h2 id="gallery-title" className="section-title">{gallery.sectionTitle}</h2>
          <p className="section-subtitle">{gallery.sectionSub}</p>
        </div>
        <div className="coach-gallery-grid">
          {gallery.photos.map((item, i) => (
            <button key={item.src + i} type="button" className="glass-card gallery-trigger" onClick={e => {
              opener.current = e.currentTarget;
              setActive(i);
              modal.current.showModal();
            }}>
              <span className="coach-gallery-image"><img src={item.src} alt="" loading="lazy" decoding="async" /><Maximize2 size={19} aria-hidden="true" /></span>
              <small>{item.tag}</small><span>{item.caption}</span>
            </button>
          ))}
        </div>
      </div>
      <dialog ref={modal} className="coach-lightbox" aria-labelledby="gallery-caption" onClose={() => opener.current?.focus()} onClick={event => {
        if (event.target === event.currentTarget) modal.current.close();
      }} onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
        <div className="coach-lightbox-inner">
          <button type="button" autoFocus className="coach-gallery-close" aria-label={sr ? 'Zatvorite galeriju' : 'Close gallery'} onClick={() => modal.current.close()}><X aria-hidden="true" /></button>
          {photo && <><img src={photo.src} alt={photo.caption} loading="lazy" /><p id="gallery-caption" aria-live="polite">{photo.caption}</p></>}
          <div className="coach-gallery-controls">
            <button type="button" aria-label={sr ? 'Prethodna fotografija' : 'Previous photo'} onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
            <span>{active + 1} / {gallery.photos.length}</span>
            <button type="button" aria-label={sr ? 'Sledeća fotografija' : 'Next photo'} onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
