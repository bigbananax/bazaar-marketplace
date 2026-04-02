import { useState } from 'react';
import { ShoppingCart, KeyRound } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8000/login.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.status === 'success') {
        alert(`Welcome back, ${data.user.name || data.user.email}!`);
      } else {
        alert(data.message || 'Login failed');
      }
    } catch (err) {
      alert('Error fetching login. Check backend server.');
    }
  };

  return (
    <div className="page-container" style={{ backgroundColor: 'var(--color-bg-light)' }}>
      <div className="page-header" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <ShoppingCart size={40} color="#cbd5e1" />
        </div>
        <h1>Welcome Back</h1>
        <p>Don't have an account? <Link to="/register" style={{ color: 'var(--color-primary)' }}>Register</Link></p>
      </div>
      
      <div className="auth-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email *</label>
            <input 
              type="email" 
              className="form-control" 
              placeholder="rahul@email.com" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label>Password *</label>
            <input 
              type="password" 
              className="form-control" 
              placeholder="••••••••" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          <button type="submit" className="btn-primary w-full mt-4" style={{ padding: '0.85rem' }}>
            <KeyRound size={18} /> Sign In
          </button>
          
          <p className="text-center mt-4" style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            Demo: try <strong>priya@bazaar.com</strong> (vendor) or <strong>rahul@bazaar.com</strong> (buyer) with any password
          </p>
        </form>
      </div>
      
      <div className="mt-8">
        <Link to="/" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>← Back to Home</Link>
      </div>
    </div>
  );
}
