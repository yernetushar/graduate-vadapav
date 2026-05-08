import React, { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

const photos = [
  { emoji: '🍔', label: 'Classic Vadapav',       desc: 'The original, the iconic.' },
  { emoji: '🌶️', label: 'Spicy Special',          desc: 'For those who love the heat.' },
  { emoji: '🧀', label: 'Cheese Burst',           desc: 'Melting goodness inside.' },
  { emoji: '🍱', label: 'Combo Meal',             desc: 'More value, more taste.' },
  { emoji: '🫑', label: 'Mirchi Vada',            desc: 'Green fire in every bite.' },
  { emoji: '🥛', label: 'Masala Chaas',           desc: 'Cool down in style.' },
  { emoji: '🧈', label: 'Butter Vadapav',         desc: 'Rich, buttery perfection.' },
  { emoji: '🎉', label: 'Family Thali',           desc: 'Share the joy together.' },
  { emoji: '☕', label: 'Cold Coffee',            desc: 'Chilled to perfection.' },
  { emoji: '🌿', label: 'Jain Special',           desc: 'Purity in every bite.' },
  { emoji: '🍢', label: 'Paneer Vadapav',         desc: 'Fusion at its finest.' },
  { emoji: '🍋', label: 'Fresh Lemonade',         desc: 'Refreshing every sip.' },
];

const colors = [
  '#FF6B00','#D45500','#1A6B2F','#D4A017','#C0392B',
  '#FF8C3A','#2D9E4A','#8B4513','#FF6B00','#1A6B2F','#D45500','#D4A017'
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);
  const revealRefs = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    revealRefs.current.forEach(r => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  const addRef = el => { if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el); };

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Header */}
      <section style={{ background: 'linear-gradient(160deg, var(--dark), #3D1A00)', padding: '80px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="absolute inset-0 spice-pattern opacity-20" />
        <div className="relative z-10">
          <div className="badge mb-5">Gallery</div>
          <h1 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2.5rem,5vw,4rem)', fontWeight: 900, color: 'white' }}>
            Feast Your <span style={{ color: 'var(--saffron)' }}>Eyes</span> First
          </h1>
          <p style={{ color: 'rgba(255,248,240,0.7)', marginTop: '16px', fontSize: '1rem', maxWidth: '480px', margin: '16px auto 0' }}>
            A visual journey through our flavours, moments, and the love behind every vadapav.
          </p>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-20" style={{ background: 'var(--cream)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: '16px',
            }}
          >
            {photos.map((p, i) => (
              <div
                key={p.label}
                ref={addRef}
                className="reveal"
                onClick={() => setSelected(p)}
                style={{
                  transitionDelay: `${(i % 6) * 0.08}s`,
                  background: colors[i],
                  borderRadius: '16px',
                  aspectRatio: i % 5 === 0 ? '1/1.3' : '1/1',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'scale(1.03)';
                  e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.2)';
                  e.currentTarget.querySelector('.gallery-overlay').style.opacity = '1';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.querySelector('.gallery-overlay').style.opacity = '0';
                }}
              >
                <span style={{ fontSize: '4rem' }}>{p.emoji}</span>
                <div
                  className="gallery-overlay"
                  style={{
                    position: 'absolute', inset: 0,
                    background: 'rgba(0,0,0,0.55)',
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center',
                    opacity: 0, transition: 'opacity 0.3s ease',
                    borderRadius: '16px',
                    padding: '16px',
                    textAlign: 'center',
                  }}
                >
                  <p style={{ color: 'white', fontFamily: 'Playfair Display,serif', fontSize: '1.1rem', fontWeight: 700 }}>{p.label}</p>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem', marginTop: '6px', fontFamily: 'Sora,sans-serif' }}>{p.desc}</p>
                  <div style={{ marginTop: '12px', color: 'var(--saffron)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em' }}>TAP TO VIEW</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

     {/* Instagram CTA */}
<section
  style={{
    background:
      'linear-gradient(135deg, var(--saffron-dark), var(--saffron))',
    padding: '80px 24px',
    textAlign: 'center',
  }}
>
  <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📸</div>

  <h2
    style={{
      fontFamily: 'Playfair Display,serif',
      fontSize: 'clamp(1.8rem,3vw,2.8rem)',
      fontWeight: 900,
      color: 'white',
      marginBottom: '12px',
    }}
  >
    Follow Us on Instagram
  </h2>

  <p
    style={{
      color: 'rgba(255,255,255,0.85)',
      fontSize: '1rem',
      marginBottom: '28px',
    }}
  >
    See daily updates, behind-the-scenes, and community posts.
  </p>

  <a
    href="https://www.instagram.com/graduatevadapavindia/"
    target="_blank"
    rel="noreferrer"
    style={{
      display: 'inline-block',
      background: 'white',
      color: 'var(--saffron-dark)',
      padding: '14px 32px',
      borderRadius: '4px',
      fontFamily: 'Sora,sans-serif',
      fontWeight: 700,
      fontSize: '0.85rem',
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
      textDecoration: 'none',
      transition: 'transform 0.2s',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-2px)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
    }}
  >
    @graduatevadapavindia
  </a>
</section>

      {/* Lightbox */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 100,
            background: 'rgba(0,0,0,0.85)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '24px',
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: 'white', borderRadius: '20px',
              padding: '48px', textAlign: 'center',
              maxWidth: '400px', width: '100%',
              position: 'relative',
            }}
          >
            <button onClick={() => setSelected(null)} style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
              <X size={22} />
            </button>
            <div style={{ fontSize: '6rem', marginBottom: '20px' }}>{selected.emoji}</div>
            <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.6rem', fontWeight: 900, marginBottom: '10px' }}>{selected.label}</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{selected.desc}</p>
          </div>
        </div>
      )}
    </div>
  );
}