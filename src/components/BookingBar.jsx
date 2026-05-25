import { useState } from 'react';
import { Calendar, Users, Home, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function BookingBar() {
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomType: 'pool-villa'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate booking search and pass query params or state to contact page
    navigate('/contact', { state: { bookingQuery: bookingData } });
  };

  // Get tomorrow's date format for check-in limit
  const getTodayString = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="glass"
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 0.8fr 1.2fr auto',
        alignItems: 'center',
        padding: '1.5rem 2rem',
        gap: '1.5rem',
        width: '100%',
        marginTop: '-3.5rem',
        position: 'relative',
        zIndex: 10,
        borderRadius: '8px'
      }}
    >
      {/* Check In */}
      <div className="input-group">
        <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Calendar size={12} style={{ color: 'var(--primary)' }} />
          Check In
        </label>
        <input 
          type="date" 
          name="checkIn"
          required
          min={getTodayString()}
          value={bookingData.checkIn}
          onChange={handleChange}
          className="input-field"
          style={{ background: 'rgba(255,255,255,0.02)' }}
        />
      </div>

      {/* Check Out */}
      <div className="input-group">
        <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Calendar size={12} style={{ color: 'var(--primary)' }} />
          Check Out
        </label>
        <input 
          type="date" 
          name="checkOut"
          required
          min={bookingData.checkIn || getTodayString()}
          value={bookingData.checkOut}
          onChange={handleChange}
          className="input-field"
          style={{ background: 'rgba(255,255,255,0.02)' }}
        />
      </div>

      {/* Guests */}
      <div className="input-group">
        <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Users size={12} style={{ color: 'var(--primary)' }} />
          Guests
        </label>
        <select 
          name="guests"
          value={bookingData.guests}
          onChange={handleChange}
          className="input-field"
          style={{ background: 'rgba(255,255,255,0.02)', cursor: 'pointer', appearance: 'none' }}
        >
          <option value="1" style={{ background: 'var(--surface)' }}>1 Guest</option>
          <option value="2" style={{ background: 'var(--surface)' }}>2 Guests</option>
          <option value="3" style={{ background: 'var(--surface)' }}>3 Guests</option>
          <option value="4" style={{ background: 'var(--surface)' }}>4+ Guests</option>
        </select>
      </div>

      {/* Room Category */}
      <div className="input-group">
        <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Home size={12} style={{ color: 'var(--primary)' }} />
          Select Suite / Villa
        </label>
        <select 
          name="roomType"
          value={bookingData.roomType}
          onChange={handleChange}
          className="input-field"
          style={{ background: 'rgba(255,255,255,0.02)', cursor: 'pointer' }}
        >
          <option value="deluxe" style={{ background: 'var(--surface)' }}>Deluxe Garden View Room</option>
          <option value="pool-villa" style={{ background: 'var(--surface)' }}>Ayurvedic Pool Villa</option>
          <option value="executive-suite" style={{ background: 'var(--surface)' }}>Executive Cliff Edge Suite</option>
          <option value="presidential" style={{ background: 'var(--surface)' }}>Aura Grand Presidential Villa</option>
        </select>
      </div>

      {/* Button */}
      <div style={{ display: 'flex', alignSelf: 'flex-end', height: '100%', alignItems: 'center', marginTop: '1.2rem' }}>
        <button 
          type="submit" 
          className="btn btn-primary"
          style={{ padding: '0.9rem 2.2rem', whiteSpace: 'nowrap' }}
        >
          Check Availability <ArrowRight size={16} />
        </button>
      </div>

      {/* CSS overrides for responsive layout */}
      <style>{`
        @media (max-width: 992px) {
          form {
            grid-template-columns: 1fr 1fr !important;
            margin-top: -1.5rem !important;
            padding: 1.5rem !important;
          }
          form > div:last-child {
            grid-column: span 2;
            justify-content: stretch;
            width: 100%;
          }
          form > div:last-child button {
            width: 100%;
          }
        }
        @media (max-width: 576px) {
          form {
            grid-template-columns: 1fr !important;
          }
          form > div:last-child {
            grid-column: span 1;
          }
        }
      `}</style>
    </form>
  );
}
