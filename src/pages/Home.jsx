import SEO from '../components/SEO';
import BookingBar from '../components/BookingBar';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Flame, Sparkles, Star, ArrowRight, Phone } from 'lucide-react';

export default function Home() {
  const experiences = [
    {
      title: "Villas & Suites",
      desc: "Immerse yourself in our private pool sanctuary villas, designed with traditional Kerala architectural roofs and premium modern interiors.",
      img: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80",
      link: "/rooms"
    },
    {
      title: "Ayurvedic Spa & Wellness",
      desc: "Restore harmony to your body, mind, and spirit with tailored therapies curated by our master resident Vaidyas and therapists.",
      img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80",
      link: "/amenities"
    },
    {
      title: "Gourmet Culinary",
      desc: "Indulge in organic, farm-to-table cuisine prepared with freshly picked local spices and overlooking the misty hills.",
      img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
      link: "/dining"
    }
  ];

  const testimonials = [
    {
      name: "Victoria Montgomery",
      location: "London, UK",
      quote: "An absolute slice of heaven on earth. The Ayurvedic spa treatments were deeply transformational, and the villa's private infinity pool overlooking the valley was breathtaking.",
      stars: 5
    },
    {
      name: "Rajesh K. Nair",
      location: "Mumbai, India",
      quote: "Outstanding hospitality and extreme attention to detail. Staying at the Cliff Edge Suite felt like floating above the clouds. Direct booking was simple and had great perks.",
      stars: 5
    },
    {
      name: "Dr. Elena Rostova",
      location: "Berlin, Germany",
      quote: "A perfect blend of luxury and natural wellness. The organic culinary items were masterpieces. Aura Grand is a true sanctuary. We will definitely return next winter.",
      stars: 5
    }
  ];

  return (
    <div className="page-enter">
      {/* SEO configuration */}
      <SEO 
        title="Luxury Resort in Kerala | Boutique Wellness Retreat Anaikatti"
        description="Escape to Aura Grand Resort & Spa in Anaikatti, Kerala. A premium five-star resort featuring private pool villas, authentic Ayurvedic therapies, and gourmet dining."
        keywords="luxury resort kerala, aura grand, hotel anaikatti, booking resort kerala, pool villas kerala, wellness hotel south india, boutique luxury hotel"
        ogImage="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
      />

      {/* Hero Section */}
      <section 
        style={{
          position: 'relative',
          height: '95vh',
          display: 'flex',
          alignItems: 'center',
          background: 'linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.45)), url("https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          overflow: 'hidden'
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="animate-fade-in-up" style={{ maxWidth: '750px', marginTop: '4rem' }}>
            <span style={{ 
              color: 'var(--primary)', 
              textTransform: 'uppercase', 
              letterSpacing: '0.25em', 
              fontSize: '0.85rem',
              fontWeight: '600',
              display: 'block',
              marginBottom: '1rem'
            }}>
              A Luxury Sanctuary in Kerala
            </span>
            <h1 style={{ 
              fontSize: '4.5rem', 
              fontFamily: 'var(--font-serif)', 
              color: 'var(--light)',
              lineHeight: '1.1',
              marginBottom: '1.8rem',
              letterSpacing: '-0.02em'
            }}>
              Where Luxury Meets Pure <span style={{ color: 'var(--primary)', fontStyle: 'italic' }}>Tranquility</span>
            </h1>
            <p style={{ 
              fontSize: '1.15rem', 
              color: '#d1d5db', 
              marginBottom: '2.5rem', 
              lineHeight: '1.7',
              maxWidth: '620px'
            }}>
              Nestled gracefully in the mystical foothills of Anaikatti, Aura Grand Resort invites you to experience premium villas, holistic Ayurvedic wellness, and dining beyond compare.
            </p>
            <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap' }}>
              <Link to="/rooms" className="btn btn-primary">
                Explore Our Suites
              </Link>
              <a href="tel:+918608641266" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                <Phone size={16} /> Book Direct: +91 86086 41266
              </a>
            </div>
          </div>
        </div>

        {/* Ambient overlay shadow at bottom */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '150px',
          background: 'linear-gradient(to top, var(--dark) 0%, transparent 100%)',
          zIndex: 1
        }} />
      </section>

      {/* Floating Booking Panel Container */}
      <section style={{ position: 'relative', zIndex: 10 }}>
        <div className="container">
          <BookingBar />
        </div>
      </section>

      {/* Narrative Welcome Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--dark)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.1fr',
            gap: '5rem',
            alignItems: 'center'
          }} className="responsive-grid">
            
            {/* Story Image Container */}
            <div style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute',
                top: '-20px',
                left: '-20px',
                width: '100%',
                height: '100%',
                border: '2px solid var(--primary)',
                borderRadius: '8px',
                zIndex: 1
              }} />
              <img 
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80" 
                alt="Aura Grand Pool Vista" 
                style={{
                  width: '100%',
                  borderRadius: '8px',
                  display: 'block',
                  position: 'relative',
                  zIndex: 2,
                  boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
                }}
              />
            </div>

            {/* Welcome Story content */}
            <div>
              <span style={{
                fontSize: '0.85rem',
                fontWeight: '600',
                color: 'var(--primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                display: 'block',
                marginBottom: '0.8rem'
              }}>
                The Aura Grand Heritage
              </span>
              <h2 style={{ fontSize: '2.8rem', marginBottom: '1.5rem' }}>
                Unveiling Nature's Finest Hidden Treasure
              </h2>
              <div className="gold-line-left" />
              <p style={{ marginBottom: '1.5rem', fontSize: '1.05rem', lineHeight: '1.8' }}>
                Spread across lush, rolling acres overlooking the pristine valley views of Palakkad, Aura Grand Resort is a masterpiece of eco-luxury hospitality. Designed to capture the calm essence of traditional Kerala living, every element is curated to provide pure, absolute serenity.
              </p>
              <p style={{ marginBottom: '2.2rem', fontSize: '1rem', lineHeight: '1.7' }}>
                Here, your mornings start with beautiful birdsongs and sweeping mountain mists, while your evenings dissolve into golden sunsets by the infinity pool. Experience premium relaxation wrapped in five-star elegance.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <Award size={24} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Award-Winning Spa</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <Sparkles size={24} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Ayurvedic Healing</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <Flame size={24} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Gourmet Cuisine</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <ShieldCheck size={24} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Five-Star Security</span>
                </div>
              </div>
              <Link to="/amenities" className="btn btn-outline">
                Discover Wellness
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Experiences Grid */}
      <section className="section-padding" style={{ backgroundColor: 'var(--surface)' }}>
        <div className="container">
          <div className="section-header">
            <span className="subtitle">Signature Experiences</span>
            <h2 className="title">Crafted for Pure Indulgence</h2>
            <div className="gold-line" />
            <p>Every aspect of your stay is curated to perfection. Explore our world-class guest spaces and premium resort programs.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '2.5rem'
          }} className="responsive-grid">
            {experiences.map((exp, idx) => (
              <div key={idx} className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ overflow: 'hidden', borderTopLeftRadius: '8px', borderTopRightRadius: '8px' }}>
                  <img 
                    src={exp.img} 
                    alt={exp.title}
                    style={{
                      width: '100%',
                      height: '240px',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.6s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                </div>
                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '1rem' }}>
                  <h3 style={{ fontSize: '1.4rem' }}>{exp.title}</h3>
                  <p style={{ fontSize: '0.95rem', lineHeight: '1.6', flexGrow: 1 }}>{exp.desc}</p>
                  <Link to={exp.link} className="btn-text" style={{ display: 'inline-flex', alignItems: 'center' }}>
                    Explore More <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exclusive Direct Booking Benefits section */}
      <section className="section-padding" style={{
        background: 'linear-gradient(rgba(18,18,18,0.85), rgba(18,18,18,0.85)), url("https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        textAlign: 'center'
      }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <span style={{
            fontSize: '0.85rem',
            fontWeight: '600',
            color: 'var(--primary)',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            display: 'block',
            marginBottom: '1rem'
          }}>
            Exclusive Offerings
          </span>
          <h2 style={{ fontSize: '3rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem' }}>
            Book Directly & Secure Premium Privileges
          </h2>
          <div className="gold-line" />
          <p style={{ color: '#d1d5db', fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: '1.8' }}>
            By booking direct with our reservation desk via our direct calling line, you unlock special handpicked benefits not available on third-party channels.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '2rem',
            marginBottom: '3rem',
            textAlign: 'left'
          }} className="responsive-grid">
            <div className="glass" style={{ padding: '1.5rem', border: '1px solid rgba(197, 168, 128, 0.2)' }}>
              <h4 style={{ color: 'var(--primary)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Best Rates Guaranteed</h4>
              <p style={{ fontSize: '0.85rem' }}>No middleman booking commissions. You always get the direct premier price.</p>
            </div>
            <div className="glass" style={{ padding: '1.5rem', border: '1px solid rgba(197, 168, 128, 0.2)' }}>
              <h4 style={{ color: 'var(--primary)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Complimentary High-Tea</h4>
              <p style={{ fontSize: '0.85rem' }}>Enjoy aromatic Kerala tea and signature organic bites on our sunset terrace.</p>
            </div>
            <div className="glass" style={{ padding: '1.5rem', border: '1px solid rgba(197, 168, 128, 0.2)' }}>
              <h4 style={{ color: 'var(--primary)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Early Check-in Priority</h4>
              <p style={{ fontSize: '0.85rem' }}>Subject to availability, enjoy early entry to start your dream retreat early.</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '0.9rem', color: '#e5e7eb', letterSpacing: '0.05em' }}>
              DIRECT RESERVATION ASSISTANT:
            </span>
            <a 
              href="tel:+918608641266" 
              className="btn btn-primary animate-pulse"
              style={{
                fontSize: '1.25rem',
                padding: '1.2rem 3rem',
                animation: 'pulseGold 2s infinite',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.8rem'
              }}
            >
              <Phone size={20} /> +91 86086 41266
            </a>
          </div>
        </div>
      </section>

      {/* Guest Reviews Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--dark)' }}>
        <div className="container">
          <div className="section-header">
            <span className="subtitle">Guest Affection</span>
            <h2 className="title">Voices of Grand Experiences</h2>
            <div className="gold-line" />
            <p>Read about the high-end escapes experienced by our cherished global travelers.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '2.5rem'
          }} className="responsive-grid">
            {testimonials.map((test, idx) => (
              <div 
                key={idx} 
                className="glass-card" 
                style={{
                  padding: '2.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.2rem',
                  borderTop: '3px solid var(--primary)'
                }}
              >
                {/* Rating stars */}
                <div style={{ display: 'flex', gap: '0.2rem' }}>
                  {[...Array(test.stars)].map((_, s) => (
                    <Star key={s} size={16} fill="var(--gold-accent)" stroke="var(--gold-accent)" />
                  ))}
                </div>
                
                {/* Quote */}
                <p style={{ 
                  fontStyle: 'italic', 
                  fontSize: '0.95rem', 
                  lineHeight: '1.8',
                  color: 'var(--light)',
                  flexGrow: 1
                }}>
                  "{test.quote}"
                </p>

                {/* Author Info */}
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                  <h4 style={{ fontSize: '1.05rem', fontFamily: 'var(--font-serif)', color: 'var(--light)' }}>
                    {test.name}
                  </h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>
                    {test.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Responsiveness Inline Media Queries */}
      <style>{`
        @media (max-width: 992px) {
          .responsive-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </div>
  );
}
