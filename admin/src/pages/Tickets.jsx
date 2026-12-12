import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const load = () => api.get('/admin/tickets').then(r => setTickets(r.data));
  useEffect(() => { load(); }, []);
  const update = async (id, status) => { await api.put(`/admin/tickets/${id}`, { status }); load(); };

  return (
    <div>
      <h1>Maintenance Tickets</h1>
      {tickets.map(t => (
        <div key={t._id} style={{ background: 'white', padding: 20, borderRadius: 12, marginTop: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <strong>{t.subject}</strong>
              <p style={{ color: '#6b7280', fontSize: 13 }}>From: {t.user?.name} ({t.user?.email})</p>
              <p style={{ fontSize: 13, marginTop: 6 }}>{t.description}</p>
            </div>
            <select value={t.status} onChange={e => update(t._id, e.target.value)}>
              {['open', 'in-progress', 'resolved'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
      ))}
      {!tickets.length && <p style={{ marginTop: 12 }}>No tickets yet.</p>}
    </div>
  );
}