import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function ProductCard({ id, name, price, imageUrl, shopName }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link to={`/product/${id}`}>
        <img src={imageUrl || "https://placehold.co/400x300/e2e8f0/475569?text=Product"} alt={name} className="product-img" />
      </Link>
      <div className="product-info">
        <Link to={`/product/${id}`}>
          <h4>{name}</h4>
        </Link>
        <div className="price">₹{price}</div>
        {shopName && <div style={{ fontSize: '0.75rem', opacity: 0.6, marginTop: '4px' }}>By {shopName}</div>}
        
        <button 
          onClick={() => addToCart({ id, name, price, imageUrl, shopName })}
          className="btn-primary w-full mt-4" 
          style={{ padding: '0.5rem', fontSize: '0.85rem' }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
