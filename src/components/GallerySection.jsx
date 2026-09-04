import React, { useState } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';

export default function GallerySection({ data, lang }) {
  const { gallery } = data;
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  const openLightbox = (index) => setActivePhotoIndex(index);
  const closeLightbox = () => setActivePhotoIndex(null);

  const nextPhoto = () => {
    setActivePhotoIndex((prev) => (prev + 1) % gallery.photos.length);
  };

  const prevPhoto = () => {
    setActivePhotoIndex((prev) => (prev - 1 + gallery.photos.length) % gallery.photos.length);
  };

  return (
    <section id="gallery" className="section-wrapper" style={{ position: 'relative' }}>
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-tag">{lang === 'sr' ? 'FOTO & MEDIJI' : 'PHOTO & MEDIA'}</div>
          <h2 className="section-title">
            {gallery.sectionTitle}
          </h2>
          <p className="section-subtitle">
            {gallery.sectionSub}
          </p>
        </div>

        {/* Gallery Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
            gap: '24px'
          }}
        >
          {gallery.photos.map((photo, idx) => (
            <div
              key={idx}
              className="glass-card"
              onClick={() => openLightbox(idx)}
              style={{
                padding: '12px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                position: 'relative'
              }}
            >
              {/* Image Container with Hover Overlay */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '340px',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  background: '#07090e'
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    transition: 'transform 0.5s ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />

                {/* Badge Tag */}
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: 'rgba(7, 9, 14, 0.85)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid var(--border-gold)',
                    borderRadius: '9999px',
                    padding: '4px 12px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--gold-light)'
                  }}
                >
                  {photo.tag}
                </div>

                {/* Zoom Icon Button Overlay */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'rgba(7, 9, 14, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff'
                  }}
                >
                  <Eye size={18} />
                </div>
              </div>

              {/* Caption */}
              <div style={{ padding: '4px 8px' }}>
                <p style={{ fontSize: '0.88rem', fontWeight: 600, color: '#e2e8f0', lineHeight: 1.4 }}>
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhotoIndex !== null && (
        <div className="modal-overlay" onClick={closeLightbox}>
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '90vw',
              maxHeight: '90vh',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              style={{
                position: 'absolute',
                top: '-45px',
                right: '0px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                color: '#fff',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'var(--transition-smooth)'
              }}
            >
              <X size={24} />
            </button>

            {/* Navigation buttons */}
            <button
              onClick={prevPhoto}
              style={{
                position: 'absolute',
                left: '-55px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255, 255, 255, 0.15)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ChevronLeft size={28} />
            </button>

            <button
              onClick={nextPhoto}
              style={{
                position: 'absolute',
                right: '-55px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255, 255, 255, 0.15)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ChevronRight size={28} />
            </button>

            {/* Full Image */}
            <img
              src={gallery.photos[activePhotoIndex].src}
              alt={gallery.photos[activePhotoIndex].caption}
              style={{
                maxWidth: '85vw',
                maxHeight: '75vh',
                objectFit: 'contain',
                borderRadius: 'var(--radius-md)',
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.9)',
                border: '1px solid var(--border-gold)'
              }}
            />

            {/* Caption bar */}
            <div
              style={{
                marginTop: '16px',
                textAlign: 'center',
                color: '#fff',
                background: 'rgba(15, 20, 28, 0.85)',
                padding: '10px 24px',
                borderRadius: '9999px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                fontSize: '0.9rem',
                fontWeight: 600
              }}
            >
              {gallery.photos[activePhotoIndex].caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
