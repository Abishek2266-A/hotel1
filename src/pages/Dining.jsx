import { useState } from 'react';
import SEO from '../components/SEO';
import { Utensils, Award, Leaf, Clock, Phone, Sparkles } from 'lucide-react';

export default function Dining() {
  const [activeMenuTab, setActiveMenuTab] = useState('starters');

  const restaurants = [
    {
      name: "The Golden Leaf",
      concept: "Gourmet Kerala & Traditional Fine Dining",
      desc: "Our crown jewel. Offers authentic royal Kerala tasting platters, gourmet spice-infused delicacies, and spectacular traditional candlelight setups.",
      hours: "7:00 PM - 11:00 PM",
      img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Spice Wave",
      concept: "Panoramic Valley View Bistro",
      desc: "A stunning open-air pavilion hanging over the valley contours. Indulge in progressive Indian recipes, woodfired items, and organic coastal curries.",
      hours: "12:30 PM - 3:30 PM, 7:00 PM - 10:30 PM",
      img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "The Misty Terrace",
      concept: "Sunset Wellness Café & Organic High-Tea",
      desc: "Perched next to our infinity pool. Savor ayurvedic detox mocktails, fresh herbal infusions, and signature high-tea sets with panoramic views.",
      hours: "8:00 AM - 8:00 PM",
      img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const menuItems = {
    starters: [
      { name: "Malabar Spiced Scallops", desc: "Seared fresh bay scallops marinated in local ginger, red chili flakes, and toasted coconut oil.", price: "₹1,250" },
      { name: "Banana Flower Fritters (V)", desc: "Crisp organic banana blossoms cooked in light chickpea flour with roasted cumin seeds.", price: "₹850" },
      { name: "Tandoori Cardamom Broccoli", desc: "Broccoli flowerets steeped in greek yogurt, fresh cardamom powder, and gold leaf dust.", price: "₹950" }
    ],
    mains: [
      { name: "Monsoon Prawn Curry", desc: "Fresh river prawns simmered in wild kokum juice, creamy organic coconut milk, and green chilies.", price: "₹2,200" },
      { name: "Slow-Braised Malabar Lamb", desc: "Tender local lamb slow-cooked in traditional clay pot with fresh shallots and hand-ground black pepper.", price: "₹2,400" },
      { name: "Traditional Ayurvedic Sadhya (V)", desc: "A beautifully balanced platter of 14 seasonal curries, organic red rice, and light crisp poppadoms.", price: "₹1,850" }
    ],
    desserts: [
      { name: "Golden Elaneer Payasam", desc: "Chilled tender coconut water reduction flavored with sweet jaggery, saffron strands, and cashews.", price: "₹750" },
      { name: "Cardamom Charcoal Kulfi", desc: "Traditional slow-reduced milk cream ice cream infused with organic green cardamom pods.", price: "₹800" },
      { name: "Wellness Papaya Sorbet", desc: "Pure honey-sweetened organic red papaya pulp, cold churned with zero refined sugars.", price: "₹650" }
    ]
  };

  return (
    <div className="page-enter" style={{ paddingTop: '8rem' }}>
      <SEO 
        title="Gourmet Dining & Restaurants | Aura Grand Resort Kerala"
        description="Experience exceptional fine dining in Kerala at Aura Grand. Discover our signature restaurants, organic local ingredients, and authentic Ayurvedic cuisines."
        keywords="luxury restaurants kerala, traditional food kerala, malabar prawn curry, fine dining resort palakkad, ayurvedic menu hotel"
      />

      {/* Hero Narrative Section */}
      <section className="container" style={{ marginBottom: '4rem' }}>
        <div className="section-header">
          <span className="subtitle">Epicurean Artistry</span>
          <h1 className="title">Gourmet Culinary Sanctuary</h1>
          <div className="gold-line" />
          <p>Guided by our 'Harvest to Hearth' philosophy, our master chefs create culinary masterpieces using fresh spices and ingredients picked from our organic gardens.</p>
        </div>

        {/* Narrative Split */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 1fr',
          gap: '5rem',
          alignItems: 'center',
          marginTop: '4rem'
        }} className="responsive-grid">
          
          <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.2rem' }}>Cultivating Flavor in Harmony with Nature</h2>
            <div className="gold-line-left" />
            <p style={{ marginBottom: '1.5rem', lineHeight: '1.8' }}>
              At Aura Grand Resort, dining is an interactive journey that engages all your senses. Our organic farms situated inside the resort supply fresh herbs, greens, and spices, ensuring every dish preserves its natural healing nutrients and rich authentic flavor profile.
            </p>
            <p style={{ marginBottom: '2.2rem', lineHeight: '1.7' }}>
              Whether you are enjoying a traditional Kerala feast served on freshly cut banana leaves or a modern wellness fusion lunch looking out at the mountains, our custom culinary items are crafted to leave you deeply satisfied.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                <Leaf size={24} style={{ color: 'var(--primary)' }} />
                <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>100% Organic Farms</span>
              </div>
              <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                <Award size={24} style={{ color: 'var(--primary)' }} />
                <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Master Culinary Artisans</span>
              </div>
              <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                <Clock size={24} style={{ color: 'var(--primary)' }} />
                <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>All-day Private Dining</span>
              </div>
              <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                <Sparkles size={24} style={{ color: 'var(--primary)' }} />
                <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Ayurvedic Detox Menus</span>
              </div>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <img 
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80" 
              alt="Fine Dining Chef Presentation"
              style={{
                width: '100%',
                borderRadius: '8px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                display: 'block'
              }}
            />
          </div>

        </div>
      </section>

      {/* Restaurants List Showcase */}
      <section style={{ backgroundColor: 'var(--surface)', padding: '6rem 0' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '4rem' }}>
            <span className="subtitle">Signature Spaces</span>
            <h2 className="title">Our Dining Masterpieces</h2>
            <div className="gold-line" />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '2.5rem'
          }} className="responsive-grid">
            {restaurants.map((rest, idx) => (
              <div key={idx} className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ overflow: 'hidden', borderTopLeftRadius: '8px', borderTopRightRadius: '8px' }}>
                  <img 
                    src={rest.img} 
                    alt={rest.name}
                    style={{
                      width: '100%',
                      height: '220px',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.5s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                </div>
                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '1rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {rest.concept}
                  </span>
                  <h3 style={{ fontSize: '1.4rem' }}>{rest.name}</h3>
                  <p style={{ fontSize: '0.9rem', lineHeight: '1.6', flexGrow: 1 }}>{rest.desc}</p>
                  <div style={{ 
                    borderTop: '1px solid rgba(255,255,255,0.05)', 
                    paddingTop: '1rem', 
                    fontSize: '0.8rem', 
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <Clock size={14} style={{ color: 'var(--primary)' }} />
                    <span>Open: {rest.hours}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Sample Menu Preview */}
      <section className="container section-padding">
        <div className="section-header" style={{ marginBottom: '3.5rem' }}>
          <span className="subtitle">The Art of the Menu</span>
          <h2 className="title">Organic Sample Highlights</h2>
          <div className="gold-line" />
          <p>Explore some of the award-winning dishes waiting for you. Menu rotates daily based on local crop harvests.</p>
        </div>

        {/* Tab Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem',
          marginBottom: '3rem'
        }}>
          {['starters', 'mains', 'desserts'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveMenuTab(tab)}
              className="btn"
              style={{
                padding: '0.5rem 1.8rem',
                fontSize: '0.8rem',
                backgroundColor: activeMenuTab === tab ? 'var(--primary)' : 'transparent',
                color: activeMenuTab === tab ? 'var(--dark)' : 'var(--light)',
                border: '1px solid var(--primary)',
                borderRadius: '4px'
              }}
            >
              {tab === 'mains' ? 'Main Courses' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Menu Items List */}
        <div className="glass" style={{ padding: '3rem', maxWidth: '850px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {menuItems[activeMenuTab].map((item, idx) => (
              <div 
                key={idx} 
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'flex-start',
                  borderBottom: idx < menuItems[activeMenuTab].length - 1 ? '1px dashed rgba(255,255,255,0.08)' : 'none',
                  paddingBottom: '1.5rem',
                  gap: '2rem'
                }}
                className="menu-row"
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flexGrow: 1 }}>
                  <h4 style={{ fontSize: '1.2rem', color: 'var(--light)', fontFamily: 'var(--font-serif)' }}>{item.name}</h4>
                  <p style={{ fontSize: '0.88rem' }}>{item.desc}</p>
                </div>
                <span style={{ 
                  fontSize: '1.2rem', 
                  color: 'var(--primary)', 
                  fontFamily: 'var(--font-serif)',
                  fontWeight: '600'
                }}>
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Table Reservation Call-To-Action */}
      <section style={{ 
        backgroundColor: '#0a0a0a', 
        borderTop: '1px solid rgba(197, 168, 128, 0.15)',
        padding: '5rem 0',
        textAlign: 'center'
      }}>
        <div className="container" style={{ maxWidth: '650px' }}>
          <Utensils size={36} style={{ color: 'var(--primary)', marginBottom: '1.5rem' }} />
          <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>Secure Your Culinary Spot</h2>
          <p style={{ marginBottom: '2rem', fontSize: '0.95rem' }}>
            To reserve a private table at The Golden Leaf, or to organize custom dining events under the twilight canopy, dial our hospitality assistants direct.
          </p>
          <a 
            href="tel:+918608641266" 
            className="btn btn-primary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8rem', fontSize: '1.1rem', padding: '1rem 2.5rem' }}
          >
            <Phone size={18} /> Reserve Direct: +91 86086 41266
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
          .menu-row {
            flex-direction: column !important;
            gap: 0.8rem !important;
          }
          .menu-row > span {
            align-self: flex-start;
          }
        }
      `}</style>
    </div>
  );
}
