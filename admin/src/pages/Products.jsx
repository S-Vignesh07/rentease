import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', category: 'Furniture', monthlyRent: '', securityDeposit: '', stock: 5, description: '' });
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = () => api.get('/products').then(r => setProducts(r.data));
  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('category', form.category);
      formData.append('monthlyRent', form.monthlyRent);
      formData.append('securityDeposit', form.securityDeposit);
      formData.append('stock', form.stock);
      formData.append('description', form.description);
      if (imageFile) {
        formData.append('image', imageFile);
      }

      await api.post('/products', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setForm({ name: '', category: 'Furniture', monthlyRent: '', securityDeposit: '', stock: 5, description: '' });
      setImageFile(null);
      document.getElementById('imageInput').value = null;
      load();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to add product. Check backend logs.');
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id) => { await api.delete(`/products/${id}`); load(); };

  return (
    <div>
      <h1>Products</h1>
      
      {/* Show Error if it fails */}
      {error && <div style={{ background: '#fee2e2', color: '#b91c1c', padding: 10, borderRadius: 6, marginBottom: 10 }}>Error: {error}</div>}

      <form onSubmit={create} style={{ background: 'white', padding: 20, borderRadius: 12, marginTop: 20, display: 'grid', gap: 10, gridTemplateColumns: '1fr 1fr' }}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
          <option>Furniture</option><option>Appliance</option>
        </select>
        <input type="number" placeholder="Monthly rent ₹" value={form.monthlyRent} onChange={e => setForm({ ...form, monthlyRent: e.target.value })} required />
        <input type="number" placeholder="Security deposit ₹" value={form.securityDeposit} onChange={e => setForm({ ...form, securityDeposit: e.target.value })} required />
        <input type="number" placeholder="Stock" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
        <input placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={{ display: 'block', marginBottom: 5, fontSize: 14 }}>Product Image (Optional):</label>
          <input 
            id="imageInput"
            type="file" 
            accept="image/*" 
            onChange={e => setImageFile(e.target.files[0])} 
          />
        </div>

        <button type="submit" disabled={loading} style={{ gridColumn: '1 / -1', padding: 10, background: loading ? '#9ca3af' : '#4f46e5', color: 'white', border: 'none', borderRadius: 6 }}>
          {loading ? 'Adding...' : 'Add Product'}
        </button>
      </form>

      <table style={{ width: '100%', marginTop: 20, background: 'white', borderRadius: 12, overflow: 'hidden' }}>
        <thead style={{ background: '#f3f4f6' }}>
          <tr><th style={{ padding: 10, textAlign: 'left' }}>Image</th><th>Name</th><th>Category</th><th>Rent</th><th>Deposit</th><th>Stock</th><th></th></tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p._id} style={{ borderTop: '1px solid #e5e7eb' }}>
              <td style={{ padding: 10 }}>
                <img src={p.image} alt={p.name} style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 4 }} />
              </td>
              <td>{p.name}</td>
              <td style={{ textAlign: 'center' }}>{p.category}</td>
              <td style={{ textAlign: 'center' }}>₹{p.monthlyRent}</td>
              <td style={{ textAlign: 'center' }}>₹{p.securityDeposit}</td>
              <td style={{ textAlign: 'center' }}>{p.stock}</td>
              <td style={{ textAlign: 'center' }}><button style={{ background: '#ef4444', padding: '6px 10px', borderRadius: 6, color: 'white', border: 'none' }} onClick={() => remove(p._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}