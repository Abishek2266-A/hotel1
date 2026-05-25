import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Hotel } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const emailInput = e.target.querySelector('input[type="email"]');
    const email = emailInput ? emailInput.value : '';
    const API_BASE = import.meta.env.VITE_API_URL || '';

    try {
      const response = await fetch(`${API_BASE}/api/newsletter`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (data.success) {
        alert(data.message || 'Thank you for subscribing to Aura Grand exclusives!');
        e.target.reset();
      } else {
        alert(data.message || 'Failed to complete subscription.');
      }
    } catch (error) {
      console.error('Error subscribing to exclusives newsletter:', error);
      alert('Could not connect to newsletter server. Please try again later!');
    }
  };

  return (
    <footer style={{ 
      backgroundColor: '#0a0a0a', 
      borderTop: '1px solid rgba(197, 168, 128, 0.15)',
      paddingTop: '6rem',
      paddingBottom: '2.5rem',
      color: 'var(--text-muted)'
    }}>
      <div className="container">
        <div className="footer-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1.5fr 1fr 1fr 1.5fr',
          gap: '3rem',
          marginBottom: '4.5rem'
        }}>
          
          {/* Brand Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Hotel style={{ color: 'var(--primary)', width: '28px', height: '28px' }} />
              <span style={{ 
                fontFamily: 'var(--font-serif)', 
                fontSize: '1.4rem', 
                fontWeight: '600', 
                letterSpacing: '0.04em',
                color: 'var(--light)'
              }}>
                Aura <span style={{ color: 'var(--primary)' }}>Grand</span>
              </span>
            </Link>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.7' }}>
              A sanctuary of peaceful luxury and ancient Ayurvedic healing nestled in the lush, serene landscapes of Kerala. Experience high-end living in harmony with nature.
            </p>
          </div>

          {/* Quick Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <h4 style={{ 
              fontSize: '1rem', 
              color: 'var(--light)', 
              textTransform: 'uppercase', 
              letterSpacing: '0.12em',
              marginBottom: '0.5rem'
            }}>
              Explore
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem' }}>
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/rooms" className="footer-link">Rooms & Suites</Link></li>
              <li><Link to="/dining" className="footer-link">Gourmet Dining</Link></li>
              <li><Link to="/amenities" className="footer-link">Amenities & Spa</Link></li>
              <li><Link to="/contact" className="footer-link">Contact & Book</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <h4 style={{ 
              fontSize: '1rem', 
              color: 'var(--light)', 
              textTransform: 'uppercase', 
              letterSpacing: '0.12em',
              marginBottom: '0.5rem'
            }}>
              Direct Bookings
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
              <a href="tel:+918608641266" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--light)', fontWeight: '500' }}>
                <Phone size={16} style={{ color: 'var(--primary)' }} />
                +91 86086 41266
              </a>
              <a href="mailto:reservations@auragrandresort.com" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }} className="footer-link">
                <Mail size={16} style={{ color: 'var(--primary)' }} />
                reservations@auragrand.com
              </a>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', lineHeight: '1.5' }}>
                <MapPin size={18} style={{ color: 'var(--primary)', flexShrink: '0', marginTop: '3px' }} />
                <span>Anaikatti Foothills, Palakkad Valley, Kerala, India</span>
              </div>
            </div>
          </div>

          {/* Newsletter Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <h4 style={{ 
              fontSize: '1rem', 
              color: 'var(--light)', 
              textTransform: 'uppercase', 
              letterSpacing: '0.12em',
              marginBottom: '0.5rem'
            }}>
              Exclusives Newsletter
            </h4>
            <p style={{ fontSize: '0.9rem' }}>
              Subscribe to unlock private offers, ayurvedic seasonal guides, and villa updates.
            </p>
            <form onSubmit={handleSubscribe} style={{ display: 'flex', width: '100%', gap: '0.5rem', marginTop: '0.3rem' }}>
              <input 
                type="email" 
                placeholder="Your email address" 
                required
                className="input-field"
                style={{ 
                  flexGrow: 1, 
                  padding: '0.7rem 1rem', 
                  fontSize: '0.85rem',
                  borderTopRightRadius: 0,
                  borderBottomRightRadius: 0
                }}
              />
              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ 
                  padding: '0.7rem 1.2rem',
                  borderTopLeftRadius: 0,
                  borderBottomLeftRadius: 0
                }}
              >
                <Send size={16} />
              </button>
            </form>
          </div>

        </div>

        {/* Footer Base bar */}
        <div style={{ 
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          paddingTop: '2.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
          fontSize: '0.8rem'
        }}>
          <p>© {currentYear} Aura Grand Resort & Spa. All rights reserved. Direct Booking Line: +91 86086 41266</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Direct Booking Terms</a>
            <a href="#" className="footer-link">Sitemap</a>
          </div>
        </div>

      </div>

      {/* Footer-specific hover styles */}
      <style>{`
        .footer-link {
          transition: var(--transition-fast);
        }
        .footer-link:hover {
          color: var(--primary) !important;
          padding-left: 3px;
        }
        @media (max-width: 992px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 576px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </footer>
  );
}
