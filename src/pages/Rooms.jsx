import { useState } from 'react';
import SEO from '../components/SEO';
import { useNavigate } from 'react-router-dom';
import { Maximize2, Users, Flame, Star, Check } from 'lucide-react';

export default function Rooms() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');

  const roomData = [
    {
      id: 'deluxe',
      title: 'Deluxe Garden View Room',
      category: 'room',
      price: '₹14,500',
      size: '480 sq ft',
      capacity: '2 Adults',
      img: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
      description: 'Elegant rooms featuring contemporary design, private sit-outs, and hand-selected garden views, providing complete calmness.',
      amenities: ['King-sized Bed', 'Organic Mini-bar', 'Private Sit-out', 'Marble Rain Shower']
    },
    {
      id: 'pool-villa',
      title: 'Ayurvedic Pool Villa',
      category: 'villa',
      price: '₹26,000',
      size: '850 sq ft',
      capacity: '3 Adults',
      img: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80',
      description: 'An premium oasis featuring a private temperature-controlled plunge pool, open-air shower, and dedicated yoga deck.',
      amenities: ['Private Plunge Pool', 'Open-air Ayurvedic Bath', 'Dedicated Yoga Pavilion', '24/7 Butler Service']
    },
    {
      id: 'executive-suite',
      title: 'Executive Cliff Edge Suite',
      category: 'suite',
      price: '₹22,000',
      size: '720 sq ft',
      capacity: '2 Adults',
      img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
      description: 'Suspended high above the valley. Features a spectacular glass balcony, private outdoor jacuzzi, and separate lounge room.',
      amenities: ['Outdoor Balcony Jacuzzi', 'Separate Living Saloon', 'Pre-stocked Wine Cooler', 'Panoramic Valley Views']
    },
    {
      id: 'presidential',
      title: 'Aura Grand Presidential Villa',
      category: 'villa',
      price: '₹48,000',
      size: '1,650 sq ft',
      capacity: '5 Guests',
      img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
      description: 'The pinnacle of five-star luxury. An expansive two-bedroom sanctuary with a 15-meter infinity pool, private therapy room, and chef pantry.',
      amenities: ['15m Private Infinity Pool', '2 Grand En-suite Bedrooms', 'Private Ayurvedic Massage Table', 'In-villa Fine Dining Chef']
    }
  ];

  const filteredRooms = activeFilter === 'all' 
    ? roomData 
    : roomData.filter(room => room.category === activeFilter);

  const handleBookRoom = (roomName) => {
    navigate('/contact', { state: { selectedRoom: roomName } });
  };

  return (
    <div className="page-enter" style={{ paddingTop: '8rem' }}>
      <SEO 
        title="Rooms & Luxury Suites | Aura Grand Resort Kerala"
        description="Discover luxury rooms and suites in Kerala at Aura Grand. Book our signature Ayurvedic Pool Villas or Cliff Edge Suites with private outdoor jacuzzis."
        keywords="luxury hotel rooms, pool villa booking kerala, executive suite hotel, aura grand resort rooms, spa villa palakkad"
      />

      {/* Header Info */}
      <section className="container" style={{ marginBottom: '4rem' }}>
        <div className="section-header" style={{ marginBottom: '3rem' }}>
          <span className="subtitle">Signature Sanctuaries</span>
          <h1 className="title">Luxury Rooms & Suites</h1>
          <div className="gold-line" />
          <p>Each villa and suite is designed to integrate seamlessly with Kerala’s serene landscape, while offering high-end interior appointments.</p>
        </div>

        {/* Filter Navigation */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
          marginBottom: '2rem'
        }}>
          {['all', 'villa', 'suite', 'room'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className="btn"
              style={{
                padding: '0.6rem 1.6rem',
                fontSize: '0.8rem',
                backgroundColor: activeFilter === filter ? 'var(--primary)' : 'rgba(255, 255, 255, 0.03)',
                color: activeFilter === filter ? 'var(--dark)' : 'var(--light)',
                border: activeFilter === filter ? '1px solid var(--primary)' : '1px solid rgba(255,255,255,0.06)'
              }}
            >
              {filter === 'all' ? 'All Accommodations' : `${filter}s`}
            </button>
          ))}
        </div>
      </section>

      {/* Rooms Showcase Grid */}
      <section className="container section-padding" style={{ paddingTop: 0 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '4rem'
        }}>
          {filteredRooms.map((room) => (
            <div 
              key={room.id}
              className="glass room-row"
              style={{
                display: 'grid',
                gridTemplateColumns: '1.2fr 1fr',
                overflow: 'hidden',
                borderRadius: '12px'
              }}
            >
              
              {/* Room Image */}
              <div style={{ overflow: 'hidden', height: '100%', minHeight: '380px', position: 'relative' }}>
                <img 
                  src={room.img} 
                  alt={room.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: '1.5rem',
                  left: '1.5rem',
                  backgroundColor: 'rgba(18, 18, 18, 0.85)',
                  padding: '0.4rem 1rem',
                  borderRadius: '4px',
                  border: '1px solid var(--primary)',
                  fontSize: '0.8rem',
                  color: 'var(--primary)',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase'
                }}>
                  {room.category}
                </div>
              </div>

              {/* Room Details Column */}
              <div style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} className="room-details">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.2rem' }}>
                  <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', color: 'var(--light)', flexGrow: 1 }}>
                    {room.title}
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <span style={{ fontSize: '1.6rem', color: 'var(--primary)', fontFamily: 'var(--font-serif)', fontWeight: '600' }}>
                      {room.price}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      per night
                    </span>
                  </div>
                </div>

                <div className="gold-line-left" />

                <p style={{ fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '2rem' }}>
                  {room.description}
                </p>

                {/* Specs */}
                <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', fontSize: '0.85rem', color: 'var(--light)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Maximize2 size={16} style={{ color: 'var(--primary)' }} />
                    <span>{room.size}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Users size={16} style={{ color: 'var(--primary)' }} />
                    <span>{room.capacity}</span>
                  </div>
                </div>

                {/* Amenities checklist */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '0.8rem',
                  marginBottom: '2.5rem',
                  borderTop: '1px solid rgba(255,255,255,0.05)',
                  paddingTop: '1.5rem'
                }} className="amenities-grid">
                  {room.amenities.map((amenity, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem' }}>
                      <Check size={14} style={{ color: 'var(--primary)' }} />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>

                {/* Booking Trigger Buttons */}
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <button 
                    onClick={() => handleBookRoom(room.title)}
                    className="btn btn-primary"
                    style={{ flexGrow: 1 }}
                  >
                    Direct Book Request
                  </button>
                  <a 
                    href="tel:+918608641266" 
                    className="btn btn-outline"
                    style={{ padding: '0.9rem 1.5rem' }}
                  >
                    Call Direct
                  </a>
                </div>

              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Styled Responsive overrides */}
      <style>{`
        @media (max-width: 992px) {
          .room-row {
            grid-template-columns: 1fr !important;
          }
          .room-details {
            padding: 2.2rem !important;
          }
        }
        @media (max-width: 576px) {
          .amenities-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
