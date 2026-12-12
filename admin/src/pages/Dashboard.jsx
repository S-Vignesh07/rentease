import { useEffect, useState } from 'react';
import api from '../api/axios';

const Stat = ({ label, value }) => (
  <div style={{ background: 'white', padding: 20, borderRadius: 12, flex: 1, minWidth: 180 }}>
    <p style={{ color: '#6b7280', fontSize: 13 }}>{label}</p>
    <p style={{ fontSize: 28, fontWeight: 800 }}>{value}</p>
  </div>
);

export default function Dashboard() {
  const [s, setS] = useState(null);
  useEffect(() => { api.get('/admin/stats').then(r => setS(r.data)); }, []);
  if (!s) return <p>Loading...</p>;
  return (
    <div>
      <h1>Dashboard</h1>
      <div style={{ display: 'flex', gap: 20, marginTop: 20, flexWrap: 'wrap' }}>
        <Stat label="Active Rentals" value={s.activeRentals} />
        <Stat label="Monthly Recurring Revenue" value={`₹${s.mrr}`} />
        <Stat label="Products" value={s.products} />
        <Stat label="Users" value={s.users} />
        <Stat label="Open Tickets" value={s.tickets} />
        <Stat label="Utilization %" value={`${s.utilization}%`} />
      </div>
    </div>
  );
}