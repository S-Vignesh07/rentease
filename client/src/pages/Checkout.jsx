import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Checkout() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const [address, setAddress] = useState('');
  const [date, setDate] = useState(new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10));
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  const placeOrder = async () => {
    if (!address) return setMsg('Please enter delivery address');
    setLoading(true);
    try {
      await api.post('/orders', {
        items: cart.map(c => ({ product: c.product, qty: c.qty })),
        tenureMonths: cart[0]?.tenure || 1,
        deliveryDate: date,
        address
      });
      localStorage.removeItem('cart');
      setMsg('✅ Order placed! Redirecting...');
      setTimeout(() => nav('/dashboard'), 1200);
    } catch (e) {
      setMsg(e.response?.data?.message || 'Order failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="container" style={{ maxWidth: 500 }}>
      <h2>Checkout</h2>
      <div className="card" style={{ marginTop: 12 }}>
        <label>Delivery address</label>
        <textarea rows={3} value={address} onChange={e => setAddress(e.target.value)} placeholder="Full address with pincode" />
        <label>Preferred delivery date</label>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
        <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 12 }}>
          (Payment gateway integration optional – order is treated as pay-on-delivery in this demo.)
        </p>
        <button onClick={placeOrder} disabled={loading}>{loading ? 'Placing...' : 'Place Order'}</button>
        {msg && <p style={{ marginTop: 10 }}>{msg}</p>}
      </div>
    </div>
  );
}