import React from 'react';
import { Phone, Mail, MapPin, Heart } from 'lucide-react';

export default function Footer({ setActivePage }) {
  const navigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ background: 'var(--dark)', color: 'rgba(255,248,240,0.85)' }}>
      {/* Marquee */}
      <div
        style={{ background: 'var(--saffron)', overflow: 'hidden', padding: '10px 0' }}
      >
        <div className="animate-marquee flex gap-12 whitespace-nowrap" style={{ width: 'max-content' }}>
          {Array(8).fill('🌶️ Mumbai Street Food  •  Freshly Made  •  Graduate Vadapav India  •  Taste The Tradition  •').map((t, i) => (
            <span key={i} style={{ fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '0.78rem', letterSpacing: '0.08em', color: 'white' }}>{t}</span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-1">
          <div style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.6rem', fontWeight: 900, color: 'var(--saffron)' }}>
            Graduate<br />Vadapav India
          </div>
          <p style={{ fontSize: '0.85rem', lineHeight: 1.7, marginTop: '12px', color: 'rgba(255,248,240,0.6)' }}>
            Mumbai's favourite street food, reimagined with a modern identity. Taste the tradition, feel the pride.
          </p>
          <a href="https://www.instagram.com/graduatevadapavindia/" target="_blank" rel="noreferrer"
            className="flex items-center gap-2 mt-4 transition-colors duration-200"
            style={{ color: 'var(--saffron-light)', fontSize: '0.85rem', textDecoration: 'none' }}>
            <span>📸</span> @graduatevadapavindia
          </a>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '16px' }}>
            Quick Links
          </h4>
          {['Home', 'About', 'Menu', 'Gallery', 'Contact'].map(p => (
            <button key={p} onClick={() => navigate(p)}
              style={{ display: 'block', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,248,240,0.7)', fontFamily: 'Sora,sans-serif', fontSize: '0.88rem', marginBottom: '10px', padding: 0, textAlign: 'left', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = 'var(--saffron)'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,248,240,0.7)'}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Menu highlights */}
        <div>
          <h4 style={{ fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '16px' }}>
            Popular Items
          </h4>
          {['Classic Vadapav', 'Spicy Schezwan Vada', 'Cheese Vadapav', 'Combo Meals', 'Special Chutneys', 'Cold Beverages'].map(item => (
            <p key={item} style={{ color: 'rgba(255,248,240,0.7)', fontSize: '0.88rem', marginBottom: '10px', fontFamily: 'Sora,sans-serif' }}>
              {item}
            </p>
          ))}
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '16px' }}>
            Contact Us
          </h4>
          <div className="flex flex-col gap-3">
            {[
              { icon: <Phone size={14}/>, text: '+91 98765 43210' },
              { icon: <Mail size={14}/>, text: 'hello@graduatevadapav.in' },
              { icon: <MapPin size={14}/>, text: 'Mumbai, Maharashtra' },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-2" style={{ color: 'rgba(255,248,240,0.7)', fontSize: '0.85rem', fontFamily: 'Sora,sans-serif' }}>
                <span style={{ color: 'var(--saffron)' }}>{icon}</span> {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,248,240,0.08)', padding: '20px 24px', textAlign: 'center' }}>
        <p style={{ fontSize: '0.8rem', color: 'rgba(255,248,240,0.4)', fontFamily: 'Sora,sans-serif' }}>
          © 2026 Graduate Vadapav India. Made with <Heart size={12} style={{ display:'inline', color:'var(--saffron)' }} /> in Mumbai.
        </p>
      </div>
    </footer>
  );
}