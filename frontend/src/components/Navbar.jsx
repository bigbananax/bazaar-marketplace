import { Link } from 'react-router-dom';
import { ShoppingCart, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cartCount } = useCart();
  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="nav-logo">
          <ShoppingCart size={24} color="white" />
          <span>Bazaar</span>
        </Link>
        
        <div className="nav-search">
          <input type="text" placeholder="Search handmade, spices, fashion..." />
          <button><Search size={18} /></button>
        </div>
        
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/">Shop</Link>
          <Link to="/login">Sign In</Link>
          <Link to="/cart" className="cart-icon" style={{ position: 'relative' }}>
            <ShoppingCart size={20} color="#ffb8a8" />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                fontSize: '10px',
                fontWeight: 'bold',
                padding: '2px 6px',
                borderRadius: '50%'
              }}>
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
