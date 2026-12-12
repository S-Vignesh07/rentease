import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const { login } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try { await login(email, password); nav('/products'); } catch (e) { setErr(e.response?.data?.message || 'Error'); }
  };
  return (
    <div className="container" style={{ maxWidth: 420 }}>
      <h2 style={{ marginBottom: 16 }}>Login</h2>
      {err && <p style={{ color: 'red' }}>{err}</p>}
      <form onSubmit={submit} className="card">
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit" style={{ width: '100%' }}>Login</button>
        <p style={{ marginTop: 12, textAlign: 'center', fontSize: 13 }}>New? <Link to="/register" style={{ color: '#4f46e5' }}>Create account</Link></p>
      </form>
    </div>
  );
}