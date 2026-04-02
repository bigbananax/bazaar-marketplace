import { useState } from 'react';
import { ShoppingCart, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('buyer');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8000/register.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role })
      });
      const data = await res.json();
      if (data.status === 'success') {
        alert('User registration successful! You can now sign in.');
      } else {
        alert(data.message || 'Registration failed');
      }
    } catch (err) {
      alert('Error fetching registration. Check backend server.');
    }
  };

  return (
    <div className="page-container" style={{ backgroundColor: 'var(--color-bg-light)' }}>
      <div className="page-header" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <ShoppingCart size={40} color="#cbd5e1" />
        </div>
        <h1>Create an Account</h1>
        <p>Already have an account? <Link to="/login" style={{ color: 'var(--color-primary)' }}>Sign In</Link></p>
      </div>
      
      <div className="auth-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name *</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Rahul Sharma" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          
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

          <div className="form-group">
            <label>I want to *</label>
            <select 
              className="form-control"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="buyer">Buy Products</option>
              <option value="vendor">Sell Products</option>
            </select>
          </div>
          
          <button type="submit" className="btn-primary w-full mt-4" style={{ padding: '0.85rem' }}>
            <LogIn size={18} style={{ marginRight: '0.5rem', display: 'inline' }} /> Register
          </button>
          
          {role === 'vendor' && (
            <p className="text-center mt-4" style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
              Note: You can also directly <Link to="/sell" style={{ color: 'var(--color-primary)' }}>register your shop here</Link>.
            </p>
          )}
        </form>
      </div>
      
      <div className="mt-8 text-center">
        <Link to="/" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>← Back to Home</Link>
      </div>
    </div>
  );
}
