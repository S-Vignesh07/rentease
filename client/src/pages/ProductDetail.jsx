import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [tenure, setTenure] = useState(3);
  const { user } = useAuth();
  const nav = useNavigate();

  useEffect(() => { 
    api.get(`/products/${id}`).then(r => setP(r.data)); 
  }, [id]);

  if (!p) return <div className="container">Loading...</div>;

  const addToCart = () => {
    if (!user) return nav('/login');
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push({ 
      product: p._id, 
      name: p.name, 
      monthlyRent: p.monthlyRent, 
      securityDeposit: p.securityDeposit, 
      qty: 1, 
      tenure 
    });
    localStorage.setItem('cart', JSON.stringify(cart));
    nav('/cart');
  };

  return (
    <div className="container">
      <div className="card" style={{ display: 'flex', gap: 30 }}>
        <img src={p.image} alt={p.name} style={{ width: 340, borderRadius: 10 }} />
        <div style={{ flex: 1 }}>
          <h1 style={{ marginBottom: 8 }}>{p.name}</h1>
          <p style={{ color: '#6b7280', marginBottom: 12 }}>{p.category} · {p.condition}</p>
          <p style={{ marginBottom: 16 }}>{p.description}</p>
          <p style={{ fontSize: 24, fontWeight: 800, color: '#4f46e5' }}>₹{p.monthlyRent}/month</p>
          <p style={{ color: '#6b7280', marginBottom: 16 }}>Refundable deposit: ₹{p.securityDeposit}</p>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontWeight: 600, marginRight: 10 }}>Tenure:</label>
            <select value={tenure} onChange={e => setTenure(Number(e.target.value))} style={{ width: 150, display: 'inline-block' }}>
              {p.tenureOptions?.map(t => <option key={t} value={t}>{t} month{t > 1 ? 's' : ''}</option>)}
            </select>
          </div>
          <button onClick={addToCart} disabled={p.stock === 0}>
            {p.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );
}