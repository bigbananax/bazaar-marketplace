import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, ArrowLeft, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`http://localhost:8000/get_product.php?id=${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          // Map snake_case to camelCase
          const p = data.product;
          setProduct({
            id: p.id,
            name: p.name,
            price: p.price,
            imageUrl: p.image_url,
            description: p.description,
            shopName: p.shop_name,
            location: `${p.city}, ${p.state}`
          });
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching product:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="page-container" style={{ minHeight: '60vh' }}><p>Loading...</p></div>;
  
  if (!product) return (
    <div className="page-container" style={{ minHeight: '60vh' }}>
      <h2>Product not found</h2>
      <Link to="/" className="btn-primary mt-4">Return Home</Link>
    </div>
  );

  return (
    <div className="container" style={{ padding: '4rem 1rem' }}>
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--color-text-muted)', fontWeight: '500' }}>
        <ArrowLeft size={16} /> Back to Products
      </Link>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', alignItems: 'flex-start' }}>
        <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-md)', backgroundColor: '#fff', padding: '1rem' }}>
          <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius-md)', objectFit: 'cover' }} />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <div style={{ display: 'inline-block', backgroundColor: 'var(--color-bg-accent)', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--color-primary)', marginBottom: '1rem' }}>
              Handcrafted
            </div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', lineHeight: '1.2' }}>{product.name}</h1>
            <p style={{ fontSize: '1rem', color: 'var(--color-text-muted)' }}>Sold by <span style={{ fontWeight: '600', color: 'var(--color-text-dark)' }}>{product.shopName}</span> from {product.location}</p>
          </div>
          
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
            ₹{product.price}
          </div>
          
          <div style={{ lineHeight: '1.7', color: 'var(--color-text-muted)' }}>
            <h3 style={{ fontSize: '1.1rem', color: 'var(--color-text-dark)', marginBottom: '0.5rem' }}>Description</h3>
            <p>{product.description || 'Authentic product brought to you directly by local artisans.'}</p>
          </div>
          
          <button 
            onClick={() => addToCart(product)}
            className="btn-primary" 
            style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem', marginTop: '1rem', display: 'flex', gap: '0.75rem' }}
          >
            <ShoppingCart size={20} /> Add to Cart
          </button>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem', borderTop: '1px solid #eee', paddingTop: '2rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'var(--color-text-muted)' }}>
              <ShieldCheck size={24} color="var(--color-primary)" />
              <div>
                <strong style={{ display: 'block', color: 'var(--color-text-dark)' }}>Secure Transactions</strong>
                <span style={{ fontSize: '0.9rem' }}>100% money back guarantee</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'var(--color-text-muted)' }}>
              <Truck size={24} color="var(--color-primary)" />
              <div>
                <strong style={{ display: 'block', color: 'var(--color-text-dark)' }}>Fast Delivery</strong>
                <span style={{ fontSize: '0.9rem' }}>Direct dispatch from {product.location}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'var(--color-text-muted)' }}>
              <RefreshCw size={24} color="var(--color-primary)" />
              <div>
                <strong style={{ display: 'block', color: 'var(--color-text-dark)' }}>Easy Returns</strong>
                <span style={{ fontSize: '0.9rem' }}>Hassle-free 7 day replacement</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
