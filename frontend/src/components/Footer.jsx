import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-logo">
            <ShoppingCart size={24} />
            <span>Bazaar</span>
          </div>
          <p style={{ opacity: 0.7, fontSize: '0.85rem', maxWidth: '250px', marginTop: '1rem', lineHeight: 1.6 }}>
            India's local marketplace connecting artisans and small businesses with customers who care.
          </p>
        </div>
        
        <div>
          <h3>Shop</h3>
          <div className="footer-links">
            <Link to="/">Handmade Crafts</Link>
            <Link to="/">Fashion</Link>
            <Link to="/">Food & Grocery</Link>
            <Link to="/">Home Decor</Link>
          </div>
        </div>
        
        <div>
          <h3>Sell</h3>
          <div className="footer-links">
            <Link to="/sell">Start Selling</Link>
            <Link to="/">Vendor Dashboard</Link>
            <Link to="/">Pricing</Link>
            <Link to="/">Support</Link>
          </div>
        </div>
        
        <div>
          <h3>Company</h3>
          <div className="footer-links">
            <Link to="/">About Us</Link>
            <Link to="/">Blog</Link>
            <Link to="/">Careers</Link>
            <Link to="/">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
