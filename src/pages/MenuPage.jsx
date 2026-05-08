import React, { useState, useEffect, useRef } from 'react';

const categories = ['All', 'Classic', 'Spicy', 'Fusion', 'Combos', 'Drinks'];

const menuItems = [
  { name: 'Classic Vadapav',         cat: 'Classic', price: '₹25', emoji: '🍔', tag: 'Bestseller', desc: 'Crispy golden vada, soft pav, dry garlic chutney & green chutney.', veg: true },
  { name: 'Butter Vadapav',          cat: 'Classic', price: '₹30', emoji: '🧈', tag: '',           desc: 'Extra butter roasted pav with our signature vada.', veg: true },
  { name: 'Schezwan Spicy Vada',     cat: 'Spicy',   price: '₹35', emoji: '🌶️', tag: 'Hot 🔥',   desc: 'Indo-Chinese heat meets Mumbai street fire.', veg: true },
  { name: 'Mirchi Vadapav',          cat: 'Spicy',   price: '₹30', emoji: '🫑', tag: 'Spicy',     desc: 'Extra green chilli coating for the brave.', veg: true },
  { name: 'Cheese Burst Vadapav',    cat: 'Fusion',  price: '₹45', emoji: '🧀', tag: 'New',       desc: 'Gooey molten cheese packed inside a golden vada.', veg: true },
  { name: 'Masala Paneer Vadapav',   cat: 'Fusion',  price: '₹50', emoji: '🍢', tag: 'Premium',   desc: 'Paneer stuffed spicy vada with tandoori masala.', veg: true },
  { name: 'Jain Vadapav',            cat: 'Classic', price: '₹25', emoji: '🌿', tag: 'Jain',      desc: 'No onion, no garlic. 100% Jain friendly.', veg: true },
  { name: 'Combo Meal (2+Drink)',     cat: 'Combos',  price: '₹65', emoji: '🍱', tag: 'Value',     desc: '2 Classic Vadapavs + Soft Drink of your choice.', veg: true },
  { name: 'Family Thali (5 pcs)',     cat: 'Combos',  price: '₹120',emoji: '🎉', tag: 'Value',     desc: '5 mixed vadapavs + 2 drinks + extra chutney.', veg: true },
  { name: 'Cold Coffee',             cat: 'Drinks',  price: '₹40', emoji: '☕', tag: '',           desc: 'Creamy chilled coffee, perfect with your vadapav.', veg: true },
  { name: 'Masala Chaas',            cat: 'Drinks',  price: '₹25', emoji: '🥛', tag: '',           desc: 'Spiced buttermilk for the perfect street food experience.', veg: true },
  { name: 'Lemonade',               cat: 'Drinks',  price: '₹20', emoji: '🍋', tag: 'Refreshing', desc: 'Fresh squeezed lemon with mint and chaat masala.', veg: true },
];

export default function MenuPage() {
  const [active, setActive] = useState('All');
  const [search, setSearch] = useState('');
  const revealRefs = useRef([]);

  const filtered = menuItems.filter(item =>
    (active === 'All' || item.cat === active) &&
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    revealRefs.current.forEach(r => r && obs.observe(r));
    return () => obs.disconnect();
  }, [filtered]);

  const addRef = el => { if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el); };

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Header */}
      <section style={{ background: 'linear-gradient(160deg, var(--dark) 0%, #3D1A00 100%)', padding: '80px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="absolute inset-0 spice-pattern opacity-20" />
        <div className="relative z-10">
          <div className="badge mb-5">Our Menu</div>
          <h1 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2.5rem,5vw,4rem)', fontWeight: 900, color: 'white' }}>
            Every Bite Tells a <span style={{ color: 'var(--saffron)' }}>Story</span>
          </h1>
          <p style={{ color: 'rgba(255,248,240,0.7)', marginTop: '16px', fontSize: '1rem', maxWidth: '500px', margin: '16px auto 0' }}>
            Handcrafted with love, seasoned with tradition. Explore our full range.
          </p>
          {/* Search */}
          <div style={{ maxWidth: '360px', margin: '32px auto 0', position: 'relative' }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search items..."
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', borderRadius: '6px', padding: '12px 20px', fontFamily: 'Sora,sans-serif' }}
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ background: 'white', borderBottom: '1px solid rgba(255,107,0,0.1)', position: 'sticky', top: '72px', zIndex: 40 }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-2 overflow-x-auto py-4" style={{ scrollbarWidth: 'none' }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setActive(cat)}
                style={{
                  padding: '8px 20px', borderRadius: '40px', fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer', whiteSpace: 'nowrap',
                  border: active === cat ? 'none' : '1.5px solid rgba(255,107,0,0.3)',
                  background: active === cat ? 'var(--saffron)' : 'transparent',
                  color: active === cat ? 'white' : 'var(--saffron)',
                  transition: 'all 0.2s ease',
                }}
              >{cat}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 spice-pattern">
        <div className="max-w-7xl mx-auto px-6">
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: '4rem' }}>🔍</div>
              <p style={{ marginTop: '16px', fontFamily: 'Playfair Display,serif', fontSize: '1.5rem' }}>No items found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((item, i) => (
                <div
                  key={item.name}
                  ref={addRef}
                  className="menu-card reveal"
                  style={{
                    transitionDelay: `${(i % 8) * 0.07}s`,
                    background: 'white',
                    borderRadius: '16px',
                    padding: '24px',
                    border: '1px solid rgba(255,107,0,0.08)',
                    position: 'relative',
                  }}
                >
                  {item.tag && (
                    <span className="badge" style={{ position: 'absolute', top: '16px', right: '16px', fontSize: '0.65rem', background: item.tag.includes('🔥') ? '#C0392B' : item.tag === 'New' ? 'var(--green)' : 'var(--saffron)' }}>
                      {item.tag}
                    </span>
                  )}
                  <div style={{ fontSize: '3rem', textAlign: 'center', background: 'var(--cream)', borderRadius: '12px', padding: '20px', marginBottom: '16px' }}>
                    {item.emoji}
                  </div>
                  <h3 style={{ fontFamily: 'Playfair Display,serif', fontWeight: 700, fontSize: '1rem', marginBottom: '6px' }}>{item.name}</h3>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '14px' }}>{item.desc}</p>
                  <div className="flex items-center justify-between">
                    <span style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.3rem', fontWeight: 900, color: 'var(--saffron)' }}>{item.price}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--green)', fontWeight: 600 }}>🌿 VEG</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Note */}
      <section style={{ background: 'var(--green)', padding: '40px 24px', textAlign: 'center' }}>
        <p style={{ color: 'white', fontFamily: 'Sora,sans-serif', fontSize: '0.9rem' }}>
          🌿 All items are <strong>100% vegetarian</strong>. Prices are inclusive of taxes. Menu subject to change seasonally.
        </p>
      </section>
    </div>
  );
}