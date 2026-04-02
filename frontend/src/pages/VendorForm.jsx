import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';

export default function VendorForm() {
  const [formData, setFormData] = useState({
    shopName: '',
    shopDescription: '',
    category: 'handmade',
    shopIcon: 'pottery',
    city: '',
    state: '',
    gstNumber: ''
  });

  const icons = ['🏺', '🧵', '🌶️', '🎨', '🪴', '📚', '🧶', '💍', '🪡', '🧴', '🧁', '🛡️'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8000/register_vendor.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.status === 'success') {
        alert('Shop created successfully!');
      } else {
        alert(data.message || 'Failed to create shop');
      }
    } catch (err) {
      alert('Error registering shop. Please ensure the backend is running.');
    }
  };

  return (
    <div className="page-container" style={{ backgroundColor: 'var(--color-bg-light)' }}>
      <div className="page-header">
        <h1>Start Selling on Bazaar</h1>
        <p>Join India's fastest growing marketplace for local businesses</p>
      </div>
      
      <div className="vendor-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Shop Name *</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Priya's Handlooms" 
              required
              value={formData.shopName}
              onChange={e => setFormData({...formData, shopName: e.target.value})}
            />
          </div>
          
          <div className="form-group">
            <label>Shop Description</label>
            <textarea 
              className="form-control" 
              placeholder="Tell buyers about your shop..." 
              rows="3"
              value={formData.shopDescription}
              onChange={e => setFormData({...formData, shopDescription: e.target.value})}
            ></textarea>
          </div>
          
          <div className="grid-2">
            <div className="form-group">
              <label>Category *</label>
              <select 
                className="form-control"
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value})}
              >
                <option value="handmade">Handmade</option>
                <option value="fashion">Fashion</option>
                <option value="spices">Food & Spices</option>
                <option value="decor">Home Decor</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Shop Icon</label>
              <div className="icon-grid">
                {icons.map((icon, idx) => (
                  <button 
                    key={idx} 
                    type="button" 
                    className={`icon-btn ${formData.shopIcon === icon ? 'active' : ''}`}
                    onClick={() => setFormData({...formData, shopIcon: icon})}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="grid-2">
            <div className="form-group">
              <label>City *</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Jaipur" 
                required
                value={formData.city}
                onChange={e => setFormData({...formData, city: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>State *</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Rajasthan" 
                required
                value={formData.state}
                onChange={e => setFormData({...formData, state: e.target.value})}
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>GST Number (optional)</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="27AABCU9603R1ZX" 
              value={formData.gstNumber}
              onChange={e => setFormData({...formData, gstNumber: e.target.value})}
            />
          </div>
          
          <button type="submit" className="btn-primary w-full mt-4 flex items-center justify-center" style={{ gap: '0.5rem', padding: '1rem' }}>
            🚀 Launch My Shop
          </button>
        </form>
      </div>
    </div>
  );
}
