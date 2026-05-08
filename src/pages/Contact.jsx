import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
 Send,
  CheckCircle,
  Camera
} from 'lucide-react';

const info = [
  { icon: <Phone size={22}/>,    title: 'Phone',    value: '+91 98765 43210',           sub: 'Mon–Sat, 9am to 9pm' },
  { icon: <Mail size={22}/>,     title: 'Email',    value: 'hello@graduatevadapav.in',  sub: 'We reply within 24 hours' },
  { icon: <MapPin size={22}/>,   title: 'Location', value: 'Mumbai, Maharashtra',       sub: 'India' },
  { icon: <Clock size={22}/>,    title: 'Hours',    value: '9:00 AM – 9:00 PM',         sub: 'Monday to Saturday' },
];

export default function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const revealRefs = useRef([]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    revealRefs.current.forEach(r => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  const addRef = el => { if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el); };

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Header */}
      <section style={{ background: 'linear-gradient(160deg, var(--dark), #3D1A00)', padding: '80px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="absolute inset-0 spice-pattern opacity-20" />
        <div className="relative z-10">
          <div className="badge mb-5">Get In Touch</div>
          <h1 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2.5rem,5vw,4rem)', fontWeight: 900, color: 'white' }}>
            We'd Love to <span style={{ color: 'var(--saffron)' }}>Hear From You</span>
          </h1>
          <p style={{ color: 'rgba(255,248,240,0.7)', marginTop: '16px', fontSize: '1rem', maxWidth: '500px', margin: '16px auto 0' }}>
            Questions, feedback, or just want to say hi? Reach out — we're always here.
          </p>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-20" style={{ background: 'white' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {info.map((card, i) => (
              <div key={card.title} ref={addRef} className="reveal" style={{ transitionDelay: `${i * 0.1}s`, background: 'var(--cream)', borderRadius: '16px', padding: '28px 24px', border: '1px solid rgba(255,107,0,0.1)' }}>
                <div style={{ width: '50px', height: '50px', background: 'linear-gradient(135deg,var(--saffron),var(--saffron-dark))', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', marginBottom: '16px' }}>
                  {card.icon}
                </div>
                <div style={{ fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>{card.title}</div>
                <div style={{ fontFamily: 'Playfair Display,serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text-dark)', marginBottom: '4px' }}>{card.value}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{card.sub}</div>
              </div>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Form */}
            <div ref={addRef} className="reveal">
              <div className="badge mb-5">Send a Message</div>
              <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: '2rem', fontWeight: 900, marginBottom: '28px' }}>
                Drop Us a Line
              </h2>

              {submitted ? (
                <div style={{ background: 'var(--cream)', borderRadius: '16px', padding: '48px', textAlign: 'center', border: '1px solid rgba(26,107,47,0.2)' }}>
                  <CheckCircle size={48} style={{ color: 'var(--green)', margin: '0 auto 16px' }} />
                  <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.5rem', fontWeight: 900, marginBottom: '10px' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>Thank you for reaching out! We'll get back to you within 24 hours.</p>
                  <button className="btn-primary mt-6" onClick={() => { setSubmitted(false); setForm({ name:'', email:'', phone:'', message:'' }); }}>
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '6px', fontFamily: 'Sora,sans-serif' }}>Full Name *</label>
                      <input name="name" required value={form.name} onChange={handleChange} placeholder="Your name" />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '6px', fontFamily: 'Sora,sans-serif' }}>Phone Number</label>
                      <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 00000 00000" />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '6px', fontFamily: 'Sora,sans-serif' }}>Email Address *</label>
                    <input name="email" type="email" required value={form.email} onChange={handleChange} placeholder="your@email.com" />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '6px', fontFamily: 'Sora,sans-serif' }}>Message *</label>
                    <textarea name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Tell us how we can help..." style={{ resize: 'vertical' }} />
                  </div>
                  <button type="submit" className="btn-primary" disabled={loading} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: loading ? 0.7 : 1 }}>
                    {loading ? 'Sending...' : <><Send size={15} /> Send Message</>}
                  </button>
                </form>
              )}
            </div>

            {/* Right side */}
            <div ref={addRef} className="reveal" style={{ transitionDelay: '0.2s' }}>
              <div className="badge mb-5">Connect Online</div>
              <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: '2rem', fontWeight: 900, marginBottom: '20px' }}>
                Find Us Online
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '28px' }}>
                Follow Graduate Vadapav India on Instagram for daily updates, behind-the-scenes content, and mouth-watering food photographs.
              </p>

              <a
  href="https://www.instagram.com/graduatevadapavindia/"
  target="_blank"
  rel="noreferrer"
  style={{
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    background: 'linear-gradient(135deg, #F58529, #DD2A7B, #8134AF)',
    borderRadius: '12px',
    padding: '20px 24px',
    textDecoration: 'none',
    marginBottom: '16px',
    transition: 'transform 0.2s, box-shadow 0.2s',
  }}
  onMouseEnter={e => {
    e.currentTarget.style.transform = 'translateY(-3px)';
    e.currentTarget.style.boxShadow = '0 12px 40px rgba(221,42,123,0.3)';
  }}
  onMouseLeave={e => {
    e.currentTarget.style.transform = 'none';
    e.currentTarget.style.boxShadow = 'none';
  }}
>
  <Camera size={28} style={{ color: 'white', flexShrink: 0 }} />

  <div>
    <div
      style={{
        color: 'white',
        fontWeight: 700,
        fontFamily: 'Sora,sans-serif',
        fontSize: '0.95rem',
      }}
    >
      @graduatevadapavindia
    </div>

    <div
      style={{
        color: 'rgba(255,255,255,0.8)',
        fontSize: '0.78rem',
        marginTop: '2px',
      }}
    >
      Follow us for updates & offers
    </div>
  </div>
</a>

              {/* FAQ */}
              <div style={{ marginTop: '32px' }}>
                <h3 style={{ fontFamily: 'Playfair Display,serif', fontWeight: 700, fontSize: '1.1rem', marginBottom: '16px' }}>Frequently Asked</h3>
                {[
                  { q: 'Do you do home delivery?', a: 'Currently we operate dine-in and takeaway. Online ordering is coming soon!' },
                  { q: 'Are all items vegetarian?', a: 'Yes! Every single item on our menu is 100% vegetarian.' },
                  { q: 'Do you offer bulk/catering orders?', a: 'Yes, we do! Please contact us via phone or email for bulk order inquiries.' },
                ].map(faq => (
                  <details key={faq.q} style={{ marginBottom: '10px', background: 'var(--cream)', borderRadius: '8px', padding: '14px 18px', border: '1px solid rgba(255,107,0,0.1)' }}>
                    <summary style={{ fontFamily: 'Sora,sans-serif', fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer', color: 'var(--text-dark)' }}>{faq.q}</summary>
                    <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.7, marginTop: '10px' }}>{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}