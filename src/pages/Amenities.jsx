import SEO from '../components/SEO';
import { Heart, MapPin, Sparkles, ChevronRight, Phone } from 'lucide-react';

export default function Amenities() {
  const amens = [
    {
      name: "Ananda Ayurvedic Spa",
      tagline: "Authentic Healing Treatments",
      desc: "Our sanctuary of traditional healing. Experience specialized Ayurvedic treatments including Abhyanga (massage), Shirodhara, and Panchakarma therapies guided by certified medical Vaidyas.",
      img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "The Infinity Valley Pool",
      tagline: "Panoramic Dusk Vistas",
      desc: "A breathtaking 30-meter heated infinity pool suspended over the valley ridges. Watch the afternoon mist roll over the forest canopy from our elegant submerged sun-beds.",
      img: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Yoga & Meditation Shala",
      tagline: "Tranquility in the Clouds",
      desc: "An open-air pavilion built from hand-carved local timber and bamboo, overlooking mountain peaks. Join daily guided sessions led by resident yogic masters.",
      img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "The Elite Club Gym",
      tagline: "State-of-the-art Fitness Hub",
      desc: "Equipped with advanced training machines, strength-conditioning equipment, and an indoor rock-climbing wall. Personal training consultants are available upon request.",
      img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const dayTimeline = [
    { time: "06:30 AM", title: "Sunrise Pranayama & Meditation", desc: "Awaken your physical core with soft mountain breeze breath control exercises in our serene Bamboo Shala." },
    { time: "09:00 AM", title: "Ayurvedic consultation & Abhyanga", desc: "Custom full-body herbal oil massage designed by doctors to improve blood circulation and dissolve muscle tension." },
    { time: "01:00 PM", title: "Organic Wellness Lunch", desc: "Savor gourmet, low-sodium organic recipes individually balanced to nourish your energetic bio-elements." },
    { time: "04:30 PM", title: "Anaikatti Forest Walk", desc: "Enjoy a guided hiking exploration through local mountain pathways to watch beautiful tropical bird species." },
    { time: "07:30 PM", title: "Flute Music & Twilight High-Tea", desc: "Listen to peaceful live music while enjoying hot herbal infusions on our outdoor view terrace." }
  ];

  return (
    <div className="page-enter" style={{ paddingTop: '8rem' }}>
      <SEO 
        title="Resort Amenities & Ayurvedic Wellness Spa | Aura Grand Resort"
        description="Indulge in absolute wellness at Aura Grand Resort & Spa. Discover our traditional Ayurvedic packages, 30m infinity valley pool, bamboo yoga pavilion, and gym."
        keywords="ayurvedic spa package kerala, luxury resort infinity pool, hotel amenities, meditation retreat india, anaikatti hiking"
      />

      {/* Header section */}
      <section className="container" style={{ marginBottom: '4rem' }}>
        <div className="section-header">
          <span className="subtitle">Sanctuary Comforts</span>
          <h1 className="title">World-Class Facilities</h1>
          <div className="gold-line" />
          <p>Immerse yourself in world-class spaces crafted to provide comprehensive recovery, physical restoration, and luxurious active relaxation.</p>
        </div>
      </section>

      {/* Amenities Grid Showcase */}
      <section className="container" style={{ marginBottom: '6rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '3rem'
        }} className="responsive-grid">
          {amens.map((amen, idx) => (
            <div 
              key={idx} 
              className="glass"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                overflow: 'hidden',
                borderRadius: '8px',
                border: '1px solid rgba(197, 168, 128, 0.15)'
              }}
            >
              <div style={{ overflow: 'hidden', height: '260px' }}>
                <img 
                  src={amen.img} 
                  alt={amen.name} 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.6s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
              </div>
              <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Sparkles size={16} style={{ color: 'var(--primary)' }} />
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--primary)', fontWeight: '600' }}>
                    {amen.tagline}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.6rem', fontFamily: 'var(--font-serif)', color: 'var(--light)' }}>
                  {amen.name}
                </h3>
                <p style={{ fontSize: '0.92rem', lineHeight: '1.7', flexGrow: 1 }}>
                  {amen.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Section */}
      <section style={{ backgroundColor: 'var(--surface)', padding: '6rem 0' }}>
        <div className="container" style={{ maxWidth: '850px' }}>
          <div className="section-header" style={{ marginBottom: '4rem' }}>
            <span className="subtitle">Curated Rhythms</span>
            <h2 className="title">A Day in Aura Grand</h2>
            <div className="gold-line" />
            <p>Experience a standard day itinerary filled with complete physical replenishment and serene mountain activities.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
            
            {/* Center line helper */}
            <div style={{
              position: 'absolute',
              left: '50px',
              top: '10px',
              bottom: '10px',
              width: '1px',
              backgroundColor: 'rgba(197, 168, 128, 0.25)'
            }} />

            {dayTimeline.map((item, index) => (
              <div 
                key={index}
                style={{
                  display: 'flex',
                  gap: '3rem',
                  marginBottom: '2.5rem',
                  position: 'relative',
                  alignItems: 'flex-start'
                }}
              >
                {/* Time Indicator */}
                <div 
                  className="glass"
                  style={{
                    width: '100px',
                    padding: '0.5rem',
                    textAlign: 'center',
                    border: '1px solid var(--primary)',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    color: 'var(--primary)',
                    fontWeight: '600',
                    flexShrink: 0,
                    zIndex: 2,
                    backgroundColor: 'var(--dark)'
                  }}
                >
                  {item.time}
                </div>

                {/* Details card */}
                <div className="glass-card" style={{ padding: '1.8rem 2.5rem', flexGrow: 1 }}>
                  <h4 style={{ 
                    fontSize: '1.2rem', 
                    color: 'var(--light)', 
                    fontFamily: 'var(--font-serif)', 
                    marginBottom: '0.6rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <ChevronRight size={16} style={{ color: 'var(--primary)' }} />
                    {item.title}
                  </h4>
                  <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Spa Direct Booking Panel */}
      <section style={{ 
        backgroundColor: '#0a0a0a', 
        borderTop: '1px solid rgba(197, 168, 128, 0.15)',
        padding: '5rem 0',
        textAlign: 'center'
      }}>
        <div className="container" style={{ maxWidth: '650px' }}>
          <Heart size={36} style={{ color: 'var(--primary)', marginBottom: '1.5rem' }} />
          <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>Schedule Wellness Sessions</h2>
          <p style={{ marginBottom: '2rem', fontSize: '0.95rem' }}>
            Book custom 3-day or 7-day Ayurvedic detox therapies with our medical specialists in advance to guarantee therapy room slot priorities.
          </p>
          <a 
            href="tel:+918608641266" 
            className="btn btn-primary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8rem', fontSize: '1.1rem', padding: '1rem 2.5rem' }}
          >
            <Phone size={18} /> Call Spa Direct: +91 86086 41266
          </a>
        </div>
      </section>

      <style>{`
        @media (max-width: 992px) {
          .responsive-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
        @media (max-width: 576px) {
          /* Adjust timeline for smaller screens */
          div[style*="gap: 3rem"] {
            gap: 1rem !important;
            flex-direction: column !important;
          }
          div[style*="position: absolute; left: 50px"] {
            left: 20px !important;
          }
          div[style*="width: 100px"] {
            width: 80px !important;
            font-size: 0.7rem !important;
          }
        }
      `}</style>
    </div>
  );
}
