import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product._id}`} className="card">
      <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: 8, marginBottom: 10 }} />
      <h3 style={{ fontSize: 16 }}>{product.name}</h3>
      <p style={{ color: '#6b7280', fontSize: 13 }}>{product.category}</p>
      <p style={{ marginTop: 8, fontWeight: 700, color: '#4f46e5' }}>₹{product.monthlyRent}/mo</p>
      <p style={{ fontSize: 12, color: '#6b7280' }}>Deposit ₹{product.securityDeposit}</p>
    </Link>
  );
}