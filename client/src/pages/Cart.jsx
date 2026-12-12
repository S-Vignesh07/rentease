import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const [cart, setCart] = useState([]);
  const nav = useNavigate();

  useEffect(() => { setCart(JSON.parse(localStorage.getItem('cart') || '[]')); }, []);
  const save = (c) => { setCart(c); localStorage.setItem('cart', JSON.stringify(c)); };
  const remove = (i) => save(cart.filter((_, idx) => idx !== i));

  const monthly = cart.reduce((s, i) => s + i.monthlyRent * i.qty, 0);
  const deposit = cart.reduce((s, i) => s + i.securityDeposit * i.qty, 0);

  return (
    <div className="container">
      <h2>Your Cart</h2>
      {!cart.length && <p style={{ marginTop: 12 }}>Cart is empty. <a href="/products" style={{ color: '#4f46e5' }}>Browse products</a>.</p>}
      {cart.map((i, idx) => (
        <div key={idx} className="card" style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
          <div>
            <strong>{i.name}</strong>
            <p style={{ fontSize: 13, color: '#6b7280' }}>₹{i.monthlyRent}/mo · Deposit ₹{i.securityDeposit} · {i.tenure} months</p>
          </div>
          <button className="secondary" onClick={() => remove(idx)}>Remove</button>
        </div>
      ))}
      {!!cart.length && (
        <div className="card" style={{ marginTop: 20 }}>
          <p>Monthly rent: <strong>₹{monthly}</strong></p>
          <p>Refundable deposit: <strong>₹{deposit}</strong></p>
          <button style={{ marginTop: 12 }} onClick={() => nav('/checkout')}>Proceed to Checkout</button>
        </div>
      )}
    </div>
  );
}