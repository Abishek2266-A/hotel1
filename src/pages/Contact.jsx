import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SEO from '../components/SEO';
import { Phone, Mail, MapPin, CheckCircle, ChevronDown, ChevronUp, Clock, MessageSquare } from 'lucide-react';

export default function Contact() {
  const routerLocation = useLocation();
  
  // Parse redirected parameters
  const redirectedRoom = routerLocation.state?.selectedRoom || '';
  const redirectedQuery = routerLocation.state?.bookingQuery || null;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    roomType: 'pool-villa',
    arrivalDate: '',
    departureDate: '',
    guests: '2',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [bookingReceipt, setBookingReceipt] = useState(null);

  // Apply state parameters if redirected
  useEffect(() => {
    if (redirectedRoom) {
      let mappedKey = 'pool-villa';
      if (redirectedRoom.includes('Garden')) mappedKey = 'deluxe';
      if (redirectedRoom.includes('Cliff')) mappedKey = 'executive-suite';
      if (redirectedRoom.includes('Presidential')) mappedKey = 'presidential';

      setFormData(prev => ({ 
        ...prev, 
        roomType: mappedKey,
        message: `Direct inquiry for booking: ${redirectedRoom}` 
      }));
    } else if (redirectedQuery) {
      setFormData(prev => ({
        ...prev,
        arrivalDate: redirectedQuery.checkIn || '',
        departureDate: redirectedQuery.checkOut || '',
        guests: redirectedQuery.guests || '2',
        roomType: redirectedQuery.roomType || 'pool-villa',
        message: 'Availability inquiry from homepage booking widget.'
      }));
    }
  }, [redirectedRoom, redirectedQuery]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const API_BASE = import.meta.env.VITE_API_URL || '';
    try {
      const response = await fetch(`${API_BASE}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (data.success) {
        setBookingReceipt(data.booking);
        setSubmitted(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          roomType: 'pool-villa',
          arrivalDate: '',
          departureDate: '',
          guests: '2',
          message: ''
        });
      } else {
        alert(data.message || 'Failed to submit direct reservation.');
      }
    } catch (error) {
      console.error('Error submitting booking query:', error);
      alert('Could not establish connection to booking server. Please try booking direct via +91 86086 41266!');
    }
  };

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: "How do I reach Aura Grand Resort & Spa in Anaikatti?",
      a: "Aura Grand is located in the scenic hills of Anaikatti, Palakkad. We are just a 90-minute scenic drive (48 km) from Coimbatore International Airport (CJB) and 40 km from Palakkad Central Railway Junction. Direct private luxury cab transfers can be organized through our desk upon booking."
    },
    {
      q: "What benefits do I get by booking directly via +91 86086 41266?",
      a: "Our book-direct guests enjoy our best guaranteed rates, complimentary gourmet sunset high-tea on the misty patio, flexible early check-in or late check-out privileges (subject to room availability), and custom Ayurvedic consult scheduling."
    },
    {
      q: "Do you cater to specialized nutritional and Ayurvedic diet plans?",
      a: "Absolutely. Our culinary crew works in tandem with our resident Ayurvedic doctors. We prepare customized organic detox meal plans according to individual body configurations (Vata, Pitta, Kapha) at zero extra cost."
    },
    {
      q: "What is your standard cancellation and deposit policy?",
      a: "We offer completely flexible cancellation up to 72 hours before arrival for all direct-dial bookings. A minimal 1-night room deposit is secured to reserve rooms, which is fully refundable during the flexible window."
    }
  ];

  return (
    <div className="page-enter" style={{ paddingTop: '8rem' }}>
      <SEO 
        title="Contact & Direct Bookings | Aura Grand Resort Kerala"
        description="Connect with Aura Grand Resort in Anaikatti, Kerala. Submit direct booking inquiries, find our location guide, or call our team at +91 86086 41266."
        keywords="book hotel direct kerala, contact aura grand resort, hotel contact details, resort map palakkad, hotel reservation line"
      />

      <section className="container" style={{ marginBottom: '4rem' }}>
        <div className="section-header">
          <span className="subtitle">Connect With Us</span>
          <h1 className="title">Direct Booking & Enquiries</h1>
          <div className="gold-line" />
          <p>Contact our dedicated reservations desk directly to plan your custom wellness escape, or submit an immediate online request.</p>
        </div>
      </section>

      {/* Main Split Grid */}
      <section className="container section-padding" style={{ paddingTop: 0 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: '5rem',
          alignItems: 'start'
        }} className="responsive-grid">
          
          {/* Left Column: Direct Info & Map */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            
            {/* Info Cards */}
            <div className="glass" style={{ padding: '2.5rem', border: '1px solid rgba(197, 168, 128, 0.2)' }}>
              <h3 style={{ fontSize: '1.6rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem', color: 'var(--light)' }}>
                Direct Booking Desk
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <a 
                  href="tel:+918608641266" 
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--light)' }}
                  onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                  onMouseLeave={(e) => e.target.style.color = 'var(--light)'}
                >
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(197, 168, 128, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary)',
                    flexShrink: 0
                  }}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Phone Direct (Complimentary Consults)</span>
                    <span style={{ fontSize: '1.25rem', fontWeight: '600' }}>+91 86086 41266</span>
                  </div>
                </a>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(197, 168, 128, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary)',
                    flexShrink: 0
                  }}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>General Email</span>
                    <a href="mailto:reservations@auragrandresort.com" style={{ fontSize: '1.1rem', fontWeight: '500' }} onMouseEnter={(e) => e.target.style.color = 'var(--primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--light)'}>
                      reservations@auragrand.com
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(197, 168, 128, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary)',
                    flexShrink: 0,
                    marginTop: '3px'
                  }}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Resort Location</span>
                    <span style={{ fontSize: '1rem', lineHeight: '1.5', display: 'block' }}>
                      Anaikatti Foothills, Palakkad Valley, Kerala, 678101, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Stylized Map box */}
            <div 
              className="glass" 
              style={{ 
                height: '320px', 
                position: 'relative', 
                overflow: 'hidden',
                borderRadius: '8px',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.3)), url("https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                textAlign: 'center',
                padding: '2rem'
              }}
            >
              <MapPin size={48} style={{ color: 'var(--primary)', marginBottom: '1rem', animation: 'bounce 2s infinite' }} />
              <h4 style={{ fontSize: '1.3rem', fontFamily: 'var(--font-serif)', color: 'var(--light)', marginBottom: '0.5rem' }}>Nestled in the Anaikatti Foothills</h4>
              <p style={{ fontSize: '0.85rem', color: '#e5e7eb', maxWidth: '300px' }}>
                Coimbatore Hills Border, Palakkad, Kerala. Click below to retrieve live GPS navigation route guides.
              </p>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noreferrer"
                className="btn btn-outline" 
                style={{ marginTop: '1.5rem', padding: '0.5rem 1.5rem', fontSize: '0.8rem' }}
              >
                Get Directions
              </a>
            </div>

          </div>

          {/* Right Column: Reservation Request Form */}
          <div className="glass contact-form-panel" style={{ padding: '3.5rem', borderRadius: '12px' }}>
            <h3 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '0.5rem' }}>Direct Request Booking</h3>
            <p style={{ fontSize: '0.85rem', marginBottom: '2.5rem' }}>Specify your preferences below. Our desk will contact you via your phone within 15 minutes to secure your suite booking.</p>

            {submitted ? (
              <div 
                className="glass"
                style={{
                  padding: '3rem 2rem',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '1.2rem',
                  border: '1px solid var(--primary)',
                  backgroundColor: 'rgba(197, 168, 128, 0.05)'
                }}
              >
                <CheckCircle size={56} style={{ color: 'var(--primary)' }} />
                <h4 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', color: 'var(--light)' }}>
                  Inquiry Successfully Received
                </h4>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: '#d1d5db' }}>
                  Thank you! Your direct luxury reservation inquiry has been registered under Reference ID: <strong style={{ color: 'var(--primary)', letterSpacing: '0.04em' }}>{bookingReceipt?.id}</strong>. An executive concierge will call you on your phone number shortly to verify details and lock your booking discount.
                </p>
                <a 
                  href={`https://wa.me/919843541266?text=${encodeURIComponent(
                    `Hello Aura Grand! I just submitted a booking request for the "${bookingReceipt?.roomType?.replace('-', ' ')}" room from ${bookingReceipt?.arrivalDate} to ${bookingReceipt?.departureDate} under Reference Code: ${bookingReceipt?.id}. Please confirm my direct-booking discount!`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                  style={{ 
                    marginTop: '1rem', 
                    width: '100%',
                    backgroundColor: '#25D366',
                    color: '#fff',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.6rem'
                  }}
                >
                  <MessageSquare size={16} /> Confirm via WhatsApp
                </a>
                <button 
                  onClick={() => {
                    setSubmitted(false);
                    setBookingReceipt(null);
                  }}
                  className="btn btn-outline"
                  style={{ marginTop: '0.5rem', padding: '0.6rem 1.5rem', fontSize: '0.8rem', width: '100%' }}
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                
                {/* Name */}
                <div className="input-group">
                  <label className="input-label">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Johnathan Doe"
                    className="input-field"
                  />
                </div>

                {/* Email & Phone Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="responsive-form-row">
                  <div className="input-group">
                    <label className="input-label">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. john@example.com"
                      className="input-field"
                    />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 99999 99999"
                      className="input-field"
                    />
                  </div>
                </div>

                {/* Room Select & Guests */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem' }} className="responsive-form-row">
                  <div className="input-group">
                    <label className="input-label">Preferred Accommodation</label>
                    <select 
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                      className="input-field"
                      style={{ cursor: 'pointer' }}
                    >
                      <option value="deluxe" style={{ background: 'var(--surface)' }}>Deluxe Garden View Room</option>
                      <option value="pool-villa" style={{ background: 'var(--surface)' }}>Ayurvedic Pool Villa</option>
                      <option value="executive-suite" style={{ background: 'var(--surface)' }}>Executive Cliff Edge Suite</option>
                      <option value="presidential" style={{ background: 'var(--surface)' }}>Aura Grand Presidential Villa</option>
                    </select>
                  </div>
                  <div className="input-group">
                    <label className="input-label">Guests Count</label>
                    <select 
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="input-field"
                      style={{ cursor: 'pointer' }}
                    >
                      <option value="1" style={{ background: 'var(--surface)' }}>1 Guest</option>
                      <option value="2" style={{ background: 'var(--surface)' }}>2 Guests</option>
                      <option value="3" style={{ background: 'var(--surface)' }}>3 Guests</option>
                      <option value="4" style={{ background: 'var(--surface)' }}>4+ Guests</option>
                    </select>
                  </div>
                </div>

                {/* Dates Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="responsive-form-row">
                  <div className="input-group">
                    <label className="input-label">Arrival Date</label>
                    <input 
                      type="date" 
                      name="arrivalDate"
                      required
                      value={formData.arrivalDate}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Departure Date</label>
                    <input 
                      type="date" 
                      name="departureDate"
                      required
                      value={formData.departureDate}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="input-group">
                  <label className="input-label">Custom Requests / Wellness Preferences</label>
                  <textarea 
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Specify physical details, airport transfer, or dietary preferences..."
                    className="input-field"
                    style={{ resize: 'none' }}
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '1rem', marginTop: '0.5rem' }}
                >
                  Send Booking Request
                </button>

              </form>
            )}
          </div>

        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section style={{ backgroundColor: 'var(--surface)', padding: '6rem 0' }}>
        <div className="container" style={{ maxWidth: '850px' }}>
          <div className="section-header" style={{ marginBottom: '3.5rem' }}>
            <span className="subtitle">Common Inquiries</span>
            <h2 className="title">Direct Booking FAQs</h2>
            <div className="gold-line" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {faqs.map((faq, idx) => {
              const isSelected = openFaq === idx;
              return (
                <div 
                  key={idx}
                  className="glass"
                  style={{ 
                    borderRadius: '6px', 
                    border: '1px solid rgba(255, 255, 255, 0.04)',
                    overflow: 'hidden'
                  }}
                >
                  {/* Question header */}
                  <button 
                    onClick={() => setOpenFaq(isSelected ? -1 : idx)}
                    style={{
                      width: '100%',
                      padding: '1.5rem 2rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      textAlign: 'left',
                      cursor: 'pointer',
                      background: isSelected ? 'rgba(197, 168, 128, 0.04)' : 'transparent',
                      transition: 'var(--transition-fast)'
                    }}
                  >
                    <span style={{ 
                      fontSize: '1.1rem', 
                      fontFamily: 'var(--font-serif)', 
                      color: isSelected ? 'var(--primary)' : 'var(--light)',
                      fontWeight: '500'
                    }}>
                      {faq.q}
                    </span>
                    {isSelected ? <ChevronUp size={18} style={{ color: 'var(--primary)' }} /> : <ChevronDown size={18} />}
                  </button>

                  {/* Answer body */}
                  {isSelected && (
                    <div style={{ 
                      padding: '1.5rem 2rem 2rem 2rem', 
                      borderTop: '1px solid rgba(255, 255, 255, 0.03)',
                      fontSize: '0.92rem',
                      lineHeight: '1.7',
                      color: 'var(--text-muted)'
                    }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {styleDefinitions}
    </div>
  );
}

// Media query overrides style block
const styleDefinitions = (
  <style>{`
    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    @media (max-width: 992px) {
      .responsive-grid {
        grid-template-columns: 1fr !important;
        gap: 3rem !important;
      }
      .contact-form-panel {
        padding: 2.2rem !important;
      }
    }
    @media (max-width: 576px) {
      .responsive-form-row {
        grid-template-columns: 1fr !important;
        gap: 1.5rem !important;
      }
    }
  `}</style>
);
