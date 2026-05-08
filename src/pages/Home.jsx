import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Star, Camera, Play, ExternalLink, Quote } from 'lucide-react';

const stats = [
  { value: '10K+', label: 'Happy Customers' },
  { value: '25+',  label: 'Menu Items' },
  { value: '5★',   label: 'Avg Rating' },
  { value: '3+',   label: 'Years of Taste' },
];

const features = [
  { icon: '🌶️', title: 'Authentic Spices',   desc: 'Original Mumbai street spice blend in every bite.' },
  { icon: '⚡', title: 'Made Fresh Daily',    desc: 'Batata vadas prepared fresh every single morning.' },
  { icon: '💚', title: '100% Veg',            desc: 'Proudly vegetarian. Always pure, always tasty.' },
  { icon: '🚀', title: 'Modern Identity',     desc: 'Street food legacy with a fresh graduate twist.' },
];

// Simulated Instagram reels/posts
const instaReels = [
  { id: 1, emoji: '🍔', label: 'Classic Vadapav Drop', views: '24K', type: 'reel', bg: 'linear-gradient(135deg,#FF6B00,#D45500)', caption: 'The OG that started it all 🔥 #vadapav #mumbai' },
  { id: 2, emoji: '🧀', label: 'Cheese Burst ASMR',    views: '41K', type: 'reel', bg: 'linear-gradient(135deg,#D4A017,#FF6B00)', caption: 'That cheese pull though 😍 #cheeseburst #streetfood' },
  { id: 3, emoji: '🌶️', label: 'Spicy Challenge',      views: '67K', type: 'reel', bg: 'linear-gradient(135deg,#C0392B,#FF6B00)', caption: 'Can you handle the heat? 🌶️ #spicychallenge' },
  { id: 4, emoji: '👨‍🍳', label: 'Morning Prep BTS',   views: '18K', type: 'reel', bg: 'linear-gradient(135deg,#1A6B2F,#2D9E4A)', caption: 'Behind the scenes — fresh everyday ⚡ #bts #freshfood' },
  { id: 5, emoji: '🎉', label: 'Weekend Rush',          views: '33K', type: 'post', bg: 'linear-gradient(135deg,#8B4513,#D45500)', caption: 'Weekend vibes at the stall 🎉 #gradlife' },
  { id: 6, emoji: '🍱', label: 'Combo Meal Reveal',    views: '29K', type: 'reel', bg: 'linear-gradient(135deg,#FF8C3A,#D4A017)', caption: 'Best value in Mumbai 💯 #combomeal #vadapav' },
];

// Shop & vibe photos section
const shopVibes = [
  { emoji: '🏪', label: 'Our Stall',         bg: '#FF6B00', size: 'large',  caption: 'The iconic Graduate Vadapav stall — come find us!' },
  { emoji: '🤝', label: 'Happy Customers',   bg: '#1A6B2F', size: 'small',  caption: 'Regulars who never miss a day ❤️' },
  { emoji: '🍔', label: 'Fresh Vada',        bg: '#D45500', size: 'small',  caption: 'Handcrafted fresh every morning' },
  { emoji: '👨‍🍳', label: 'Master at Work',  bg: '#D4A017', size: 'medium', caption: 'Skill + passion in every batch' },
  { emoji: '🌶️', label: 'Chutney Station',  bg: '#C0392B', size: 'small',  caption: '5 types of chutney — pick your fire level' },
  { emoji: '📸', label: 'Insta Moments',     bg: '#8B4513', size: 'small',  caption: 'Food so good it demands a photo' },
];

// Customer reviews
const reviews = [
  { name: 'Rohit S.',     loc: 'Dadar, Mumbai',     rating: 5, text: 'Bhai sach mein best vadapav ever! Classic one is just ₹25 aur taste mein top class. Roz aata hoon office se pehle.', avatar: '👨' },
  { name: 'Priya M.',     loc: 'Andheri, Mumbai',   rating: 5, text: 'Cheese burst ne toh mind hi blow kar diya! Itna cheesy aur crispy ek saath pehli baar mila. Highly recommend!', avatar: '👩' },
  { name: 'Akash T.',     loc: 'Thane',             rating: 5, text: 'Graduate wala vadapav alag hi level ka hai. Clean stall, friendly staff, aur taste bilkul ghar jaisa. 10/10!', avatar: '🧑' },
  { name: 'Sneha K.',     loc: 'Borivali, Mumbai',  rating: 5, text: 'Instagram pe dekha tha, khaya toh lagta hai inke reels mein sach hi dikhate hain. Genuine quality!', avatar: '👩' },
];

export default function Home({ setActivePage }) {
  const revealRefs = useRef([]);
  const [activeReel, setActiveReel] = useState(null);
  const [reviewIndex, setReviewIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.12 }
    );
    revealRefs.current.forEach(r => r && observer.observe(r));
    return () => observer.disconnect();
  }, []);

  // Auto rotate reviews
  useEffect(() => {
    const t = setInterval(() => setReviewIndex(i => (i + 1) % reviews.length), 4000);
    return () => clearInterval(t);
  }, []);

  const addRef = el => { if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el); };

  return (
    <div>
      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden spice-pattern"
        style={{ paddingTop: '80px' }}
      >
        <div className="absolute" style={{ top: '-100px', right: '-100px', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle,rgba(255,107,0,0.08) 0%,transparent 70%)', pointerEvents: 'none' }} />
        <div className="absolute" style={{ bottom: '-80px', left: '-80px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle,rgba(26,107,47,0.06) 0%,transparent 70%)', pointerEvents: 'none' }} />

        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
          <div>
            <div className="badge animate-fadeUp mb-6" style={{ opacity: 0 }}>🏙️ Mumbai's Original Street Food</div>
            <h1 className="animate-fadeUp delay-100" style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(3rem,6vw,5.5rem)', fontWeight: 900, lineHeight: 1.05, color: 'var(--text-dark)', opacity: 0 }}>
              The <span className="gradient-text">Legendary</span><br />Vadapav,<br /><span style={{ color: 'var(--green)' }}>Elevated.</span>
            </h1>
            <p className="animate-fadeUp delay-200" style={{ fontSize: '1.05rem', lineHeight: 1.8, color: 'var(--text-muted)', maxWidth: '480px', marginTop: '20px', opacity: 0 }}>
              Graduate Vadapav India brings you Mumbai's most beloved street food with a bold modern identity. Crispy on the outside, flavourful on the inside — every single time.
            </p>
            <div className="flex flex-wrap gap-4 mt-10 animate-fadeUp delay-300" style={{ opacity: 0 }}>
              <button className="btn-primary" onClick={() => setActivePage('Menu')}>
                Explore Menu <ArrowRight size={16} style={{ display: 'inline', marginLeft: '6px' }} />
              </button>
              <a href="https://www.instagram.com/graduatevadapavindia/" target="_blank" rel="noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '4px', border: '2px solid rgba(255,107,0,0.4)', background: 'transparent', color: 'var(--saffron)', fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '0.05em', textTransform: 'uppercase', textDecoration: 'none', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--saffron)'; e.currentTarget.style.color = 'white'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--saffron)'; }}
              >
                <span>📸</span> Follow Us
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mt-14 animate-fadeUp delay-400" style={{ opacity: 0 }}>
              {stats.map(s => (
                <div key={s.label}>
                  <div style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.8rem', fontWeight: 900, color: 'var(--saffron)' }}>{s.value}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 500, lineHeight: 1.3 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero right — floating card */}
          <div className="hidden lg:flex items-center justify-center relative">
            <div className="animate-float" style={{ width: '380px', height: '380px', borderRadius: '40% 60% 55% 45% / 45% 55% 45% 55%', background: 'linear-gradient(135deg,#FF6B00 0%,#D45500 50%,#FF8C3A 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 40px 100px rgba(255,107,0,0.3)' }}>
              <span style={{ fontSize: '9rem' }}>🍔</span>
            </div>
            {[
              { top: '5%',  left: '70%', emoji: '🌶️', label: 'Spicy' },
              { top: '80%', left: '72%', emoji: '🧄',  label: 'Fresh' },
              { top: '75%', left: '2%',  emoji: '⭐', label: '5 Stars' },
            ].map(chip => (
              <div key={chip.label} className="absolute" style={{ top: chip.top, left: chip.left, background: 'white', borderRadius: '12px', padding: '10px 14px', boxShadow: '0 8px 30px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '0.8rem', color: 'var(--text-dark)' }}>
                <span>{chip.emoji}</span> {chip.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── INSTAGRAM REELS SECTION ──────────────────────────── */}
      <section style={{ background: 'var(--dark)', padding: '80px 0 100px', overflow: 'hidden' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div ref={addRef} className="reveal flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg,#F58529,#DD2A7B,#8134AF)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Camera size={18} color="white" />
                </div>
                <span style={{ color: 'rgba(255,248,240,0.5)', fontFamily: 'Sora,sans-serif', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  @graduatevadapavindia
                </span>
                {/* Live pulse */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,0,0,0.15)', border: '1px solid rgba(255,0,0,0.3)', borderRadius: '20px', padding: '3px 10px' }}>
                  <div style={{ width: '6px', height: '6px', background: '#FF4444', borderRadius: '50%', animation: 'pulse 1.5s infinite' }} />
                  <span style={{ color: '#FF6666', fontSize: '0.7rem', fontWeight: 600, fontFamily: 'Sora,sans-serif' }}>ACTIVE</span>
                </div>
              </div>
              <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, color: 'white' }}>
                Our Instagram <span style={{ color: 'var(--saffron)' }}>Reels</span>
              </h2>
              <p style={{ color: 'rgba(255,248,240,0.5)', fontSize: '0.9rem', marginTop: '8px', fontFamily: 'Sora,sans-serif' }}>
                Real food. Real people. Real love.
              </p>
            </div>
            <a href="https://www.instagram.com/graduatevadapavindia/" target="_blank" rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '4px', border: '1.5px solid rgba(255,248,240,0.2)', background: 'transparent', color: 'rgba(255,248,240,0.8)', fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '0.8rem', textDecoration: 'none', letterSpacing: '0.05em', textTransform: 'uppercase', transition: 'all 0.2s', flexShrink: 0 }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,248,240,0.1)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
            >
              View All <ExternalLink size={13} />
            </a>
          </div>

          {/* Reels Grid — phone aspect ratio cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '12px' }}>
            {instaReels.map((reel, i) => (
              <div
                key={reel.id}
                ref={addRef}
                className="reveal"
                style={{
                  transitionDelay: `${i * 0.08}s`,
                  aspectRatio: '9/16',
                  borderRadius: '16px',
                  background: reel.bg,
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onClick={() => setActiveReel(reel)}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04) translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.4)'; e.currentTarget.querySelector('.reel-overlay').style.opacity = '1'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.querySelector('.reel-overlay').style.opacity = '0'; }}
              >
                {/* Content */}
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '12px' }}>
                  <span style={{ fontSize: '3rem' }}>{reel.emoji}</span>
                </div>

                {/* Top — reel badge */}
                {reel.type === 'reel' && (
                  <div style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(0,0,0,0.5)', borderRadius: '6px', padding: '3px 8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Play size={10} fill="white" color="white" />
                    <span style={{ color: 'white', fontSize: '0.65rem', fontWeight: 600, fontFamily: 'Sora,sans-serif' }}>REEL</span>
                  </div>
                )}

                {/* Bottom — views + caption */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.75))', padding: '20px 10px 10px', borderRadius: '0 0 16px 16px' }}>
                  <p style={{ color: 'white', fontSize: '0.65rem', fontFamily: 'Sora,sans-serif', fontWeight: 500, lineHeight: 1.4, marginBottom: '4px' }}>{reel.label}</p>
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.6rem', fontFamily: 'Sora,sans-serif' }}>▶ {reel.views} views</span>
                </div>

                {/* Hover overlay */}
                <div
                  className="reel-overlay"
                  style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.3s', borderRadius: '16px' }}
                >
                  <div style={{ width: '44px', height: '44px', background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Play size={18} fill="var(--saffron)" color="var(--saffron)" style={{ marginLeft: '2px' }} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Follow CTA strip */}
          <div ref={addRef} className="reveal mt-10 flex flex-col sm:flex-row items-center justify-between gap-4"
            style={{ background: 'rgba(255,248,240,0.05)', border: '1px solid rgba(255,248,240,0.1)', borderRadius: '16px', padding: '24px 32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'linear-gradient(135deg,#F58529,#DD2A7B)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--saffron)', flexShrink: 0 }}>
                <span style={{ fontSize: '1.4rem' }}>🍔</span>
              </div>
              <div>
                <div style={{ color: 'white', fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: '0.95rem' }}>Graduate Vadapav India</div>
                <div style={{ color: 'rgba(255,248,240,0.5)', fontSize: '0.78rem', fontFamily: 'Sora,sans-serif' }}>Food • Mumbai Street • Lifestyle</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {[['Posts', '180+'], ['Followers', '4.2K'], ['Following', '210']].map(([k, v]) => (
                <div key={k} style={{ textAlign: 'center' }}>
                  <div style={{ color: 'white', fontFamily: 'Playfair Display,serif', fontWeight: 900, fontSize: '1.2rem' }}>{v}</div>
                  <div style={{ color: 'rgba(255,248,240,0.5)', fontSize: '0.72rem', fontFamily: 'Sora,sans-serif' }}>{k}</div>
                </div>
              ))}
              <a href="https://www.instagram.com/graduatevadapavindia/" target="_blank" rel="noreferrer"
                style={{ background: 'linear-gradient(135deg,#F58529,#DD2A7B)', color: 'white', padding: '10px 24px', borderRadius: '4px', fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: '0.82rem', textDecoration: 'none', letterSpacing: '0.05em', textTransform: 'uppercase', transition: 'opacity 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                Follow Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SHOP VIBES / PHOTOS BENTO ──────────────────────────── */}
      <section className="py-24" style={{ background: 'white' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div ref={addRef} className="reveal text-center mb-14">
            <div className="badge badge-green mb-4">Real Stall. Real People. Real Taste.</div>
            <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900 }}>
              The Graduate Vadapav <span className="gradient-text">Experience</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '12px', fontSize: '0.95rem', maxWidth: '500px', margin: '12px auto 0' }}>
              From the stall to your hands — a glimpse into the world of Graduate Vadapav.
            </p>
          </div>

          {/* Bento grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridTemplateRows: 'auto', gap: '14px' }}>
            {/* Large featured */}
            <div ref={addRef} className="reveal" style={{ gridColumn: 'span 2', gridRow: 'span 2', borderRadius: '20px', background: 'linear-gradient(135deg,#FF6B00,#D45500)', minHeight: '320px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', padding: '28px', position: 'relative', overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.01)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'none'}
            >
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-60%)', fontSize: '7rem' }}>🏪</div>
              <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(4px)', borderRadius: '12px', padding: '16px 20px', width: '100%' }}>
                <p style={{ fontFamily: 'Playfair Display,serif', fontWeight: 900, fontSize: '1.2rem', color: 'white' }}>Our Iconic Stall</p>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem', marginTop: '4px' }}>Come find us — we're always ready 🍔</p>
              </div>
            </div>

            {/* Top right — small */}
            {[
              { emoji: '🤝', label: 'Happy Customers',  caption: 'Regulars who never miss a day ❤️', bg: '#1A6B2F' },
              { emoji: '👨‍🍳', label: 'Master at Work', caption: 'Skill + passion in every batch', bg: '#D4A017' },
              { emoji: '🍔', label: 'Fresh Vada',       caption: 'Made every morning — no shortcuts', bg: '#8B4513' },
              { emoji: '🌶️', label: 'Chutney Bar',      caption: '5 chutneys — pick your fire level', bg: '#C0392B' },
            ].map((item, i) => (
              <div
                key={item.label}
                ref={addRef}
                className="reveal"
                style={{
                  transitionDelay: `${(i + 1) * 0.1}s`,
                  borderRadius: '16px',
                  background: `linear-gradient(135deg, ${item.bg}, ${item.bg}dd)`,
                  minHeight: '150px',
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  padding: '20px 16px', textAlign: 'center',
                  cursor: 'pointer', transition: 'transform 0.3s, box-shadow 0.3s',
                  position: 'relative', overflow: 'hidden',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.2)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>{item.emoji}</div>
                <p style={{ fontFamily: 'Playfair Display,serif', fontWeight: 700, fontSize: '0.88rem', color: 'white', marginBottom: '4px' }}>{item.label}</p>
                <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.4 }}>{item.caption}</p>
              </div>
            ))}
          </div>

          {/* Bottom strip — scrolling photos row */}
          <div ref={addRef} className="reveal mt-10" style={{ overflow: 'hidden', borderRadius: '16px' }}>
            <div style={{ display: 'flex', gap: '12px', width: 'max-content', animation: 'marquee 28s linear infinite' }}>
              {[...Array(2)].flatMap(() => [
                { emoji: '🍔', text: 'Classic Vadapav — ₹25' },
                { emoji: '🧀', text: 'Cheese Burst — ₹45' },
                { emoji: '🌶️', text: 'Spicy Special — ₹35' },
                { emoji: '🍱', text: 'Combo Meal — ₹65' },
                { emoji: '☕', text: 'Cold Coffee — ₹40' },
                { emoji: '🎉', text: 'Family Thali — ₹120' },
              ]).map((item, i) => (
                <div key={i} style={{ background: i % 3 === 0 ? 'var(--saffron)' : i % 3 === 1 ? 'var(--green)' : 'var(--dark)', borderRadius: '12px', padding: '20px 28px', display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0, minWidth: '200px' }}>
                  <span style={{ fontSize: '2rem' }}>{item.emoji}</span>
                  <span style={{ color: 'white', fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '0.85rem', whiteSpace: 'nowrap' }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHY US ──────────────────────────────────────────────── */}
      <section className="py-24 spice-pattern">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={addRef} className="reveal text-center mb-16">
            <div className="badge badge-green mb-4">Why Graduate Vadapav?</div>
            <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900 }}>
              More Than Just a Vadapav
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div key={f.title} ref={addRef} className="reveal" style={{ transitionDelay: `${i * 0.1}s`, background: 'white', borderRadius: '12px', padding: '32px 24px', border: '1px solid rgba(255,107,0,0.08)', textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.15rem', fontWeight: 700, marginBottom: '10px' }}>{f.title}</h3>
                <p style={{ fontSize: '0.85rem', lineHeight: 1.7, color: 'var(--text-muted)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CUSTOMER REVIEWS ───────────────────────────────────── */}
      <section className="py-24" style={{ background: 'var(--dark)', overflow: 'hidden', position: 'relative' }}>
        <div className="absolute inset-0 spice-pattern opacity-10" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div ref={addRef} className="reveal text-center mb-16">
            <div className="badge mb-4">Customer Love</div>
            <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, color: 'white' }}>
              Log Lete Hain, <span style={{ color: 'var(--saffron)' }}>Kehte Hain!</span>
            </h2>
            <p style={{ color: 'rgba(255,248,240,0.5)', marginTop: '10px', fontFamily: 'Sora,sans-serif', fontSize: '0.9rem' }}>
              Real reviews from real customers who keep coming back.
            </p>
          </div>

          {/* Featured rotating review */}
          <div ref={addRef} className="reveal max-w-2xl mx-auto mb-14">
            <div
              key={reviewIndex}
              style={{
                background: 'rgba(255,248,240,0.05)',
                border: '1px solid rgba(255,107,0,0.2)',
                borderRadius: '20px',
                padding: '40px',
                textAlign: 'center',
                animation: 'fadeIn 0.5s ease',
              }}
            >
              <Quote size={32} style={{ color: 'var(--saffron)', margin: '0 auto 20px', opacity: 0.6 }} />
              <p style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1rem,2vw,1.2rem)', fontStyle: 'italic', color: 'rgba(255,248,240,0.9)', lineHeight: 1.8, marginBottom: '24px' }}>
                "{reviews[reviewIndex].text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                <div style={{ width: '44px', height: '44px', background: 'var(--saffron)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>
                  {reviews[reviewIndex].avatar}
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ color: 'white', fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: '0.9rem' }}>{reviews[reviewIndex].name}</div>
                  <div style={{ color: 'rgba(255,248,240,0.5)', fontSize: '0.78rem' }}>{reviews[reviewIndex].loc}</div>
                </div>
                <div style={{ marginLeft: '8px' }}>
                  {'⭐'.repeat(reviews[reviewIndex].rating)}
                </div>
              </div>
            </div>
            {/* Dots */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '20px' }}>
              {reviews.map((_, i) => (
                <button key={i} onClick={() => setReviewIndex(i)}
                  style={{ width: i === reviewIndex ? '24px' : '8px', height: '8px', borderRadius: '4px', background: i === reviewIndex ? 'var(--saffron)' : 'rgba(255,248,240,0.2)', border: 'none', cursor: 'pointer', transition: 'all 0.3s', padding: 0 }}
                />
              ))}
            </div>
          </div>

          {/* All review cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {reviews.map((r, i) => (
              <div key={r.name} ref={addRef} className="reveal" style={{ transitionDelay: `${i * 0.1}s`, background: 'rgba(255,248,240,0.04)', border: '1px solid rgba(255,248,240,0.08)', borderRadius: '14px', padding: '20px', cursor: 'pointer', transition: 'border-color 0.3s, background 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,107,0,0.3)'; e.currentTarget.style.background = 'rgba(255,107,0,0.05)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,248,240,0.08)'; e.currentTarget.style.background = 'rgba(255,248,240,0.04)'; }}
              >
                <div style={{ fontSize: '0.85rem', marginBottom: '12px' }}>{'⭐'.repeat(r.rating)}</div>
                <p style={{ fontFamily: 'Sora,sans-serif', fontSize: '0.82rem', color: 'rgba(255,248,240,0.75)', lineHeight: 1.7, marginBottom: '14px' }}>"{r.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '32px', height: '32px', background: 'var(--saffron)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', flexShrink: 0 }}>{r.avatar}</div>
                  <div>
                    <div style={{ color: 'white', fontSize: '0.8rem', fontWeight: 600, fontFamily: 'Sora,sans-serif' }}>{r.name}</div>
                    <div style={{ color: 'rgba(255,248,240,0.4)', fontSize: '0.7rem' }}>{r.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── POPULAR ITEMS ───────────────────────────────────────── */}
      <section className="py-24 spice-pattern">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={addRef} className="reveal flex flex-col sm:flex-row items-start sm:items-end justify-between mb-14 gap-4">
            <div>
              <div className="badge mb-4">Fan Favourites</div>
              <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900 }}>Must-Try Items</h2>
            </div>
            <button className="btn-outline" onClick={() => setActivePage('Menu')}>
              Full Menu <ArrowRight size={14} style={{ display: 'inline', marginLeft: 4 }} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Classic Vadapav',       price: '₹25', emoji: '🍔', tag: 'Bestseller', desc: 'The timeless original — crispy vada, soft pav, tangy chutney.', color: 'var(--saffron)' },
              { name: 'Schezwan Spicy Vada',   price: '₹35', emoji: '🌶️', tag: 'Spicy',     desc: 'Indo-Chinese fusion heat that brings the fire to your taste buds.', color: '#C0392B' },
              { name: 'Cheese Burst Vadapav',  price: '₹45', emoji: '🧀', tag: 'New',        desc: 'Gooey melted cheese packed inside a golden crispy vada.', color: 'var(--green)' },
            ].map((item, i) => (
              <div key={item.name} ref={addRef} className="menu-card reveal" style={{ transitionDelay: `${i * 0.12}s`, background: 'white', borderRadius: '16px', padding: '28px', border: '1px solid rgba(255,107,0,0.1)' }}>
                <div style={{ fontSize: '3.5rem', textAlign: 'center', background: 'var(--cream)', borderRadius: '12px', padding: '20px', marginBottom: '16px' }}>{item.emoji}</div>
                <div className="flex items-start justify-between mb-3">
                  <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.1rem', fontWeight: 700 }}>{item.name}</h3>
                  <span className="badge" style={{ background: item.color }}>{item.tag}</span>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '16px' }}>{item.desc}</p>
                <div style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.4rem', fontWeight: 900, color: 'var(--saffron)' }}>{item.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ──────────────────────────────────────────── */}
      <section style={{ background: 'linear-gradient(135deg,var(--saffron-dark),var(--saffron),var(--gold))', padding: '80px 24px', textAlign: 'center' }}>
        <div ref={addRef} className="reveal max-w-2xl mx-auto">
          <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2rem,4vw,3.2rem)', fontWeight: 900, color: 'white', marginBottom: '16px' }}>
            Ready to Taste the Legend?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1rem', marginBottom: '36px', lineHeight: 1.7 }}>
            Visit us or get in touch to experience Mumbai's most iconic street food, reimagined.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button onClick={() => setActivePage('Contact')}
              style={{ background: 'white', color: 'var(--saffron-dark)', padding: '14px 32px', borderRadius: '4px', fontWeight: 700, fontFamily: 'Sora,sans-serif', fontSize: '0.85rem', letterSpacing: '0.05em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: 'transform 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              Contact Us
            </button>
            <button onClick={() => setActivePage('Menu')}
              style={{ background: 'transparent', color: 'white', padding: '14px 32px', borderRadius: '4px', fontWeight: 700, fontFamily: 'Sora,sans-serif', fontSize: '0.85rem', letterSpacing: '0.05em', textTransform: 'uppercase', border: '2px solid white', cursor: 'pointer', transition: 'transform 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              View Menu
            </button>
          </div>
        </div>
      </section>

      {/* Reel lightbox */}
      {activeReel && (
        <div onClick={() => setActiveReel(null)} style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(0,0,0,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
          <div onClick={e => e.stopPropagation()}
            style={{ background: 'var(--dark)', borderRadius: '20px', overflow: 'hidden', maxWidth: '340px', width: '100%', border: '1px solid rgba(255,248,240,0.1)' }}>
            <div style={{ aspectRatio: '9/16', background: activeReel.bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <span style={{ fontSize: '6rem' }}>{activeReel.emoji}</span>
              <div style={{ position: 'absolute', bottom: '20px', left: '16px', right: '16px' }}>
                <p style={{ color: 'white', fontFamily: 'Sora,sans-serif', fontSize: '0.85rem', lineHeight: 1.5 }}>{activeReel.caption}</p>
              </div>
            </div>
            <div style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <p style={{ color: 'white', fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '0.9rem' }}>{activeReel.label}</p>
                <p style={{ color: 'rgba(255,248,240,0.5)', fontSize: '0.75rem' }}>▶ {activeReel.views} views</p>
              </div>
              <a href="https://www.instagram.com/graduatevadapavindia/" target="_blank" rel="noreferrer"
                style={{ background: 'linear-gradient(135deg,#F58529,#DD2A7B)', color: 'white', padding: '8px 16px', borderRadius: '6px', fontFamily: 'Sora,sans-serif', fontSize: '0.78rem', fontWeight: 700, textDecoration: 'none' }}>
                Watch on IG
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(0.8); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}