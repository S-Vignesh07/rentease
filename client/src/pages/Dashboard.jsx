import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [subject, setSubject] = useState('');
  const [desc, setDesc] = useState('');
  const [msg, setMsg] = useState('');

  const load = async () => {
    const [o, t] = await Promise.all([api.get('/orders/my'), api.get('/tickets/my')]);
    setOrders(o.data); setTickets(t.data);
  };
  useEffect(() => { load(); }, []);

  const requestReturn = async (id) => {
    await api.post(`/orders/${id}/return`); load();
  };
  const raiseTicket = async (e) => {
    e.preventDefault();
    if (!subject) return;
    await api.post('/tickets', { subject, description: desc, order: orders[0]?._id });
    setSubject(''); setDesc(''); setMsg('Ticket raised ✅'); load();
  };

  return (
    <div className="container">
      <h2>My Rentals</h2>
      {!orders.length && <p style={{ marginTop: 12 }}>No active rentals yet.</p>}
      {orders.map(o => (
        <div key={o._id} className="card" style={{ marginTop: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <strong>Order #{o._id.slice(-6)}</strong>
              <p style={{ fontSize: 13, color: '#6b7280' }}>{o.items.map(i => i.name).join(', ')}</p>
              <p style={{ fontSize: 13 }}>₹{o.monthlyTotal}/month · Deposit ₹{o.depositTotal} · Tenure {o.tenureMonths} mo</p>
              <p style={{ fontSize: 13 }}>Delivery: {new Date(o.deliveryDate).toDateString()}</p>
              <p style={{ fontSize: 13 }}>Status: <strong>{o.status}</strong></p>
            </div>
            {o.status === 'active' && (
              <button className="secondary" onClick={() => requestReturn(o._id)}>Request Return</button>
            )}
          </div>
        </div>
      ))}

      <h2 style={{ marginTop: 30 }}>Raise a Maintenance Request</h2>
      <form className="card" onSubmit={raiseTicket} style={{ marginTop: 10 }}>
        <input placeholder="Subject (e.g. Chair wobbly)" value={subject} onChange={e => setSubject(e.target.value)} />
        <textarea rows={2} placeholder="Describe the issue" value={desc} onChange={e => setDesc(e.target.value)} />
        <button type="submit">Submit Ticket</button>
        {msg && <p style={{ marginTop: 8, color: 'green' }}>{msg}</p>}
      </form>

      <h2 style={{ marginTop: 30 }}>My Tickets</h2>
      {tickets.map(t => (
        <div key={t._id} className="card" style={{ marginTop: 10 }}>
          <strong>{t.subject}</strong> — <span style={{ color: '#4f46e5' }}>{t.status}</span>
          <p style={{ fontSize: 13, color: '#6b7280' }}>{t.description}</p>
        </div>
      ))}
    </div>
  );
}