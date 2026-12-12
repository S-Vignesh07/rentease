import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [err, setErr] = useState('');
  const { register } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try { await register(form); nav('/products'); } catch (e) { setErr(e.response?.data?.message || 'Error'); }
  };

  return (
    <div className="container" style={{ maxWidth: 420 }}>
      <h2 style={{ marginBottom: 16 }}>Create your RentEase account</h2>
      {err && <p style={{ color: 'red', marginBottom: 10 }}>{err}</p>}
      <form onSubmit={submit} className="card">
        <input placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required minLength={6} />
        <button type="submit" style={{ width: '100%' }}>Sign Up</button>
        <p style={{ marginTop: 12, textAlign: 'center', fontSize: 13 }}>Already have an account? <Link to="/login" style={{ color: '#4f46e5' }}>Login</Link></p>
      </form>
    </div>
  );
}