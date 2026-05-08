import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = ['Home', 'About', 'Menu', 'Gallery', 'Contact'];

export default function Navbar({ activePage, setActivePage }) {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigate = (page) => {
    setActivePage(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background:    scrolled ? 'rgba(255,248,240,0.96)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          boxShadow:     scrolled ? '0 2px 30px rgba(26,10,0,0.08)' : 'none',
          borderBottom:  scrolled ? '1px solid rgba(255,107,0,0.1)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => navigate('Home')} className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
              style={{ background: 'linear-gradient(135deg,#FF6B00,#D45500)' }}
            >
              GV
            </div>
            <div className="text-left">
              <div style={{ fontFamily:'Playfair Display,serif', fontSize:'1rem', color:'var(--saffron-dark)', fontWeight:700, lineHeight:1 }}>
                Graduate
              </div>
              <div style={{ fontFamily:'Sora,sans-serif', fontSize:'0.58rem', color:'var(--green)', letterSpacing:'0.25em', fontWeight:600, lineHeight:1.4 }}>
                VADAPAV INDIA
              </div>
            </div>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map(item => (
              <button
                key={item}
                onClick={() => navigate(item)}
                className={`nav-link text-sm font-medium transition-colors duration-200 ${
                  activePage === item ? 'active' : ''
                }`}
                style={{ color: activePage === item ? 'var(--saffron)' : 'var(--text-dark)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Sora,sans-serif' }}
              >
                {item}
              </button>
            ))}
            <button className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.78rem' }} onClick={() => navigate('Contact')}>
              Order Now
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--saffron-dark)' }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col"
          style={{ background: 'var(--cream)', paddingTop: '80px' }}
        >
          <div className="flex flex-col items-center gap-6 mt-10">
            {navItems.map(item => (
              <button
                key={item}
                onClick={() => navigate(item)}
                style={{
                  fontFamily: 'Playfair Display,serif',
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: activePage === item ? 'var(--saffron)' : 'var(--text-dark)',
                  background: 'none', border: 'none', cursor: 'pointer',
                }}
              >
                {item}
              </button>
            ))}
            <button className="btn-primary mt-4" onClick={() => navigate('Contact')}>
              Order Now
            </button>
          </div>
        </div>
      )}
    </>
  );
}