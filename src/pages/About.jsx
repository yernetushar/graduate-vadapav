import React, { useEffect, useRef } from 'react';
import { Target, Eye, Award, Users } from 'lucide-react';

const timeline = [
  { year: '2021', event: 'Founded with a dream to bring authentic Mumbai vadapav to every corner.' },
  { year: '2022', event: 'Launched first outlet, gained 1000+ loyal customers in the first month.' },
  { year: '2023', event: 'Expanded the menu with fusion items and built a strong Instagram community.' },
  { year: '2024', event: 'Crossed 10,000 happy customers and began planning city-wide expansion.' },
  { year: '2025', event: 'Launched official website and digital ordering system.' },
];

const values = [
  { icon: <Target size={28} />, title: 'Mission',  text: 'To serve authentic, flavourful vadapav while building a modern street food brand that resonates with every Indian.' },
  { icon: <Eye size={28} />,    title: 'Vision',   text: 'To become India\'s most loved and recognized vadapav brand, blending tradition with modern food culture.' },
  { icon: <Award size={28} />,  title: 'Quality',  text: 'Every ingredient is handpicked. Every vada is crafted fresh. No shortcuts, no compromise.' },
  { icon: <Users size={28} />,  title: 'Community',text: 'We believe food connects people. Our brand is built on love, community, and shared memories.' },
];

export default function About() {
  const revealRefs = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.12 }
    );
    revealRefs.current.forEach(r => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  const addRef = el => { if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el); };

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero */}
      <section
        className="relative py-28 text-center overflow-hidden"
        style={{ background: 'linear-gradient(160deg, var(--dark) 0%, #3D1A00 100%)' }}
      >
        <div className="absolute inset-0 spice-pattern opacity-20" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <div className="badge mb-6">Our Story</div>
          <h1 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2.5rem,5vw,4.5rem)', fontWeight: 900, color: 'white', lineHeight: 1.1 }}>
            Born on the Streets<br />
            <span style={{ color: 'var(--saffron)' }}>of Mumbai</span>
          </h1>
          <p style={{ color: 'rgba(255,248,240,0.7)', fontSize: '1.05rem', lineHeight: 1.8, marginTop: '20px' }}>
            Graduate Vadapav India was born from a simple belief — that the humble vadapav deserves a platform as grand as its flavour. We're not just a food brand; we're a movement.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div ref={addRef} className="reveal">
            <div className="badge mb-5">The Beginning</div>
            <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.8rem,3vw,2.8rem)', fontWeight: 900, marginBottom: '20px' }}>
              A Vadapav With a<br />Graduate Twist
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, marginBottom: '16px' }}>
              The story of Graduate Vadapav India began with a group of young, passionate food lovers who believed that Mumbai's most iconic street food deserved a modern identity. What started as a small stall has grown into a brand that thousands of people love and trust.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, marginBottom: '16px' }}>
              Led by CEO Bramha Pawar, the team combines authentic Mumbai street food culture with a fresh, graduate-level approach to quality, presentation, and customer experience.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9 }}>
              Every bite of our vadapav carries the spirit of Mumbai — bold, energetic, and unforgettable.
            </p>
          </div>

          <div ref={addRef} className="reveal" style={{ transitionDelay: '0.2s' }}>
            <div
              style={{
                background: 'linear-gradient(135deg, var(--saffron), var(--saffron-dark))',
                borderRadius: '20px',
                padding: '48px',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div className="animate-spin-slow absolute" style={{ top: '-40px', right: '-40px', width: '160px', height: '160px', border: '2px dashed rgba(255,255,255,0.2)', borderRadius: '50%' }} />
              <span style={{ fontSize: '6rem' }}>🍔</span>
              <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.8rem', fontWeight: 900, color: 'white', marginTop: '16px' }}>
                "Taste the Tradition,<br />Feel the Pride."
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '12px', fontSize: '0.9rem' }}>— Bramha Pawar, CEO</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24" style={{ background: 'white' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div ref={addRef} className="reveal text-center mb-16">
            <div className="badge badge-green mb-4">What We Stand For</div>
            <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900 }}>
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div key={v.title} ref={addRef} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div
                  style={{
                    width: '60px', height: '60px',
                    background: 'linear-gradient(135deg, var(--saffron), var(--saffron-dark))',
                    borderRadius: '12px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', marginBottom: '20px',
                  }}
                >
                  {v.icon}
                </div>
                <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.2rem', fontWeight: 700, marginBottom: '10px' }}>{v.title}</h3>
                <p style={{ fontSize: '0.85rem', lineHeight: 1.7, color: 'var(--text-muted)' }}>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 spice-pattern">
        <div className="max-w-4xl mx-auto px-6">
          <div ref={addRef} className="reveal text-center mb-16">
            <div className="badge mb-4">Our Journey</div>
            <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900 }}>
              Milestones That Define Us
            </h2>
          </div>

          <div className="relative">
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '2px', background: 'rgba(255,107,0,0.2)', transform: 'translateX(-50%)' }} />
            {timeline.map((t, i) => (
              <div key={t.year} ref={addRef} className="reveal relative flex items-center mb-12" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div style={{ width: '50%', textAlign: i % 2 === 0 ? 'right' : 'left', paddingRight: i % 2 === 0 ? '48px' : '0', paddingLeft: i % 2 === 0 ? '0' : '48px', order: i % 2 === 0 ? 0 : 2 }}>
                  <div style={{ background: 'white', borderRadius: '12px', padding: '20px 24px', border: '1px solid rgba(255,107,0,0.12)', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                    <div style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.5rem', fontWeight: 900, color: 'var(--saffron)', marginBottom: '8px' }}>{t.year}</div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{t.event}</p>
                  </div>
                </div>
                <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', width: '16px', height: '16px', background: 'var(--saffron)', borderRadius: '50%', border: '3px solid white', boxShadow: '0 0 0 3px var(--saffron)' }} />
                <div style={{ width: '50%', order: i % 2 === 0 ? 2 : 0 }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}