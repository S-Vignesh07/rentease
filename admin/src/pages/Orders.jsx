import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const load = () => api.get('/admin/orders').then(r => setOrders(r.data));
  useEffect(() => { load(); }, []);

  const update = async (id, status) => { await api.put(`/admin/orders/${id}`, { status }); load(); };

  return (
    <div>
      <h1>Orders</h1>
      <table style={{ width: '100%', marginTop: 20, background: 'white', borderRadius: 12, overflow: 'hidden' }}>
        <thead style={{ background: '#f3f4f6' }}>
          <tr>
            <th style={{ padding: 10 }}>Order</th><th>Customer</th><th>Items</th><th>MRR</th><th>Status</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o._id} style={{ borderTop: '1px solid #e5e7eb' }}>
              <td style={{ padding: 10 }}>#{o._id.slice(-6)}</td>
              <td>{o.user?.name}</td>
              <td>{o.items.map(i => i.name).join(', ')}</td>
              <td>₹{o.monthlyTotal}</td>
              <td><strong>{o.status}</strong></td>
              <td>
                <select value={o.status} onChange={e => update(o._id, e.target.value)}>
                  {['pending', 'active', 'return-requested', 'returned', 'cancelled'].map(s => <option key={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}