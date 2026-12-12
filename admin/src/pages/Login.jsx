import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Login() {
  const [email, setEmail] = useState('admin@rentease.com');
  const [password, setPassword] = useState('admin123');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { email, password });
      if (data.user.role !== 'admin') return setErr('Not an admin account');
      localStorage.setItem('admin_token', data.token);
      nav('/');
    } catch (e) { setErr(e.response?.data?.message || 'Error'); }
  };

  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: '100vh', fontFamily: 'system-ui' }}>
      <form onSubmit={submit} style={{ background: 'white', padding: 30, borderRadius: 12, width: 340, boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
        <h2 style={{ marginBottom: 16 }}>Admin Login</h2>
        {err && <p style={{ color: 'red', marginBottom: 10 }}>{err}</p>}
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" style={{ padding: 10, width: '100%', marginBottom: 10, borderRadius: 6, border: '1px solid #ccc' }} />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" style={{ padding: 10, width: '100%', marginBottom: 10, borderRadius: 6, border: '1px solid #ccc' }} />
        <button style={{ width: '100%', padding: 10, background: '#4f46e5', color: 'white', border: 'none', borderRadius: 6 }}>Login</button>
        <p style={{ fontSize: 12, marginTop: 10, color: '#6b7280' }}>Default: admin@rentease.com / admin123</p>
      </form>
    </div>
  );
}