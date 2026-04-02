import { ShoppingCart, Trash2, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartCount, cartTotal } = useCart();

  return (
    <>
      <div className="cart-header">
        <div className="container">
          <h1>
            <ShoppingCart size={32} color="#ffb8a8" /> Your Cart
          </h1>
          <p>{cartCount} items • ₹{cartTotal.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
        </div>
      </div>
      
      <div className="container" style={{ paddingBottom: '4rem' }}>
        <div className="cart-tabs">
          <div className="tab active">1 Cart ({cartCount})</div>
          <div className="tab">2 Delivery & Payment</div>
        </div>
        
        {cartItems.length === 0 ? (
          <div className="page-container" style={{ minHeight: '40vh', paddingTop: 0 }}>
            <div className="empty-cart">
              <ShoppingCart size={64} className="empty-cart-icon" />
              <h2>Your cart is empty</h2>
              <p>Discover handmade, organic and unique products from local artisans</p>
              <Link to="/" className="btn-primary" style={{ padding: '0.85rem 2rem' }}>
                Start Shopping
              </Link>
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginTop: '2rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cartItems.map((item) => (
                <div key={item.id} style={{ display: 'flex', gap: '1rem', backgroundColor: 'white', padding: '1rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                  <img src={item.imageUrl} alt={item.name} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{item.name}</h3>
                      <p style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>₹{item.price}</p>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--color-bg-light)', padding: '4px 8px', borderRadius: '20px' }}>
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ background: 'none', padding: '4px' }}><Minus size={14} /></button>
                        <span style={{ fontSize: '0.9rem', fontWeight: 'bold', width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ background: 'none', padding: '4px' }}><Plus size={14} /></button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} style={{ color: 'var(--color-text-muted)', background: 'none' }}><Trash2 size={18} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', height: 'fit-content' }}>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>Order Summary</h2>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--color-text-muted)' }}>
                <span>Subtotal ({cartCount} items)</span>
                <span>₹{cartTotal.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontWeight: 'bold', fontSize: '1.2rem', borderTop: '1px solid #eee', paddingTop: '1rem' }}>
                <span>Total</span>
                <span>₹{cartTotal.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</span>
              </div>
              <button className="btn-primary w-full" style={{ padding: '1rem', fontSize: '1rem' }}>Proceed to Checkout</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
