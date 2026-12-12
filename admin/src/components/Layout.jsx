import { Link, useNavigate, Outlet } from 'react-router-dom';

export default function Layout() {
  const nav = useNavigate();
  const logout = () => { localStorage.removeItem('admin_token'); nav('/'); };
  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      <aside style={{ width: 220, background: '#111827', color: 'white', padding: 20 }}>
        <h2 style={{ color: '#a5b4fc', marginBottom: 30 }}>RentEase Admin</h2>
        {[
          ['/', 'Dashboard'],
          ['/products', 'Products'],
          ['/orders', 'Orders'],
          ['/tickets', 'Tickets']
        ].map(([to, label]) => (
          <Link key={to} to={to} style={{ display: 'block', padding: '10px 0', color: 'white', opacity: 0.85 }}>{label}</Link>
        ))}
        <button onClick={logout} style={{ marginTop: 30, background: '#ef4444', width: '100%' }}>Logout</button>
      </aside>
      <main style={{ flex: 1, padding: 30, background: '#f7f8fa' }}>
        <Outlet />
      </main>
    </div>
  );
}