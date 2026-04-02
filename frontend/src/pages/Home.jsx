import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Box, Truck, Coins, ArrowRightLeft } from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8000/get_products.php')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          // Map snake_case to camelCase
          const mappedProducts = data.products.map(p => ({
            id: p.id,
            name: p.name,
            price: p.price,
            imageUrl: p.image_url,
            shopName: p.shop_name
          }));
          setProducts(mappedProducts);
        }
      })
      .catch(err => console.error("Error fetching products:", err));
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <div>
            <div className="hero-badge">In India's Local Marketplace</div>
            <h1 className="hero-title">
              Buy <span>Direct</span> from Local Artisans & Small Businesses
            </h1>
            <p className="hero-desc">
              Discover handmade crafts, organic foods, and unique fashion directly from small-scale entrepreneurs across India. Every purchase empowers a local family.
            </p>
            <div className="flex gap-4">
              <Link to="/" className="btn-primary">
                <ShoppingBag size={18} /> Shop Now
              </Link>
              <Link to="/sell" className="btn-secondary">
                <Box size={18} /> Sell on Bazaar
              </Link>
            </div>
            
            <div className="hero-stats">
              <div className="stat-item">
                <h4>2,400+</h4>
                <p>Artisans</p>
              </div>
              <div className="stat-item">
                <h4>18,000+</h4>
                <p>Products</p>
              </div>
              <div className="stat-item">
                <h4>4.8★</h4>
                <p>Avg Rating</p>
              </div>
            </div>
          </div>
          
          <div className="hero-products">
            {products.slice(0, 4).map(p => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Ribbon */}
      <section className="features-ribbon">
        <div className="container features-grid">
          <div className="feature-item">
            <div className="feature-icon">🏺</div>
            <h4>Authentic Handmade</h4>
            <p>Verified artisan products with quality guarantee</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🚚</div>
            <h4>Pan-India Delivery</h4>
            <p>We ship to every pincode in India</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">💰</div>
            <h4>Direct Prices</h4>
            <p>Buy direct from makers — no middlemen</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🔁</div>
            <h4>7-Day Returns</h4>
            <p>Hassle-free returns on all orders</p>
          </div>
        </div>
      </section>

      {/* Explore Products Section */}
      <section className="container section-title">
        <h2>Explore Handcrafted Products</h2>
        <p>A curated selection of authentic items direct from local businesses</p>
        <div className="divider" style={{marginBottom: '2rem'}}></div>
        
        <div className="products-grid">
          {products.map(p => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      </section>

      {/* Meet Our Sellers Section */}
      <section className="container section-title" style={{paddingTop: '2rem'}}>
        <h2>Meet Our Sellers</h2>
        <p>Real people, real businesses, real passion</p>
        <div className="divider"></div>
        {/* Placeholder for seller list or content */}
        <div style={{ height: '100px' }}></div>
      </section>
    </>
  );
}
