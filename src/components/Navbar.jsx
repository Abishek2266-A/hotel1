import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Hotel } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Handle header scroll backdrop triggers
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close drawer when routing occurs
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Rooms & Suites', path: '/rooms' },
    { name: 'Gourmet Dining', path: '/dining' },
    { name: 'Spa & Amenities', path: '/amenities' },
    { name: 'Contact & Booking', path: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-4' : 'bg-transparent py-6'
      }`}
      style={{
        transition: 'var(--transition-smooth)',
        borderBottom: isScrolled ? '1px solid var(--glass-border)' : '1px solid transparent'
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* Brand Logo */}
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

        {/* Desktop Nav Links */}
        <nav className="desktop-menu" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              style={({ isActive }) => ({
                fontSize: '0.85rem',
                fontWeight: '500',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: isActive ? 'var(--primary)' : 'var(--light)',
                borderBottom: isActive ? '1px solid var(--primary)' : '1px solid transparent',
                paddingBottom: '4px',
                transition: 'var(--transition-fast)'
              })}
              onMouseEnter={(e) => {
                if (location.pathname !== link.path) {
                  e.target.style.color = 'var(--primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (location.pathname !== link.path) {
                  e.target.style.color = 'var(--light)';
                }
              }}
            >
              {link.name}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-primary" style={{ padding: '0.6rem 1.4rem', fontSize: '0.8rem' }}>
            Book Direct
          </Link>
        </nav>

        {/* Mobile Hamburger Trigger */}
        <button 
          className="mobile-menu-trigger" 
          onClick={() => setIsOpen(!isOpen)}
          style={{ display: 'none', color: 'var(--light)', cursor: 'pointer' }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Drawer Panel */}
      {isOpen && (
        <div 
          className="mobile-drawer glass" 
          style={{
            position: 'fixed',
            top: '0',
            right: '0',
            width: '100%',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '2.5rem',
            zIndex: 49
          }}
        >
          <button 
            onClick={() => setIsOpen(false)}
            style={{ position: 'absolute', top: '1.8rem', right: '2rem', cursor: 'pointer' }}
          >
            <X size={28} />
          </button>
          
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              style={({ isActive }) => ({
                fontSize: '1.2rem',
                fontFamily: 'var(--font-serif)',
                fontWeight: '500',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: isActive ? 'var(--primary)' : 'var(--light)',
                borderBottom: isActive ? '2px solid var(--primary)' : '2px solid transparent',
                paddingBottom: '6px'
              })}
            >
              {link.name}
            </NavLink>
          ))}

          <Link 
            to="/contact" 
            className="btn btn-primary" 
            style={{ width: '200px', marginTop: '1rem' }}
          >
            Book Direct
          </Link>
        </div>
      )}

      {/* Inline styles helper for responsive breakpoints */}
      <style>{`
        @media (max-width: 1024px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-menu-trigger {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
}
