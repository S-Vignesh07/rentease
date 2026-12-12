import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <nav style={{ background: 'white', borderBottom: '1px solid #e5e7eb' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16 }}>
        <Link to="/" style={{ fontWeight: 800, fontSize: 20, color: '#4f46e5' }}>RentEase</Link>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <Link to="/products">Products</Link>
          {user ? (
            <>
              <Link to="/dashboard">My Rentals</Link>
              <Link to="/cart">🛒 Cart</Link>
              <span style={{ color: '#6b7280' }}>Hi, {user.name}</span>
              <button className="secondary" onClick={() => { logout(); nav('/'); }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register"><button>Sign Up</button></Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}