import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="container">
      <section style={{ textAlign: 'center', padding: '60px 20px' }}>
        <h1 style={{ fontSize: 40, marginBottom: 12 }}>Furnish your home in 48 hours.</h1>
        <p style={{ color: '#6b7280', fontSize: 18, marginBottom: 24 }}>
          Monthly rentals for furniture & appliances. No purchase, no hassle.
        </p>
        <Link to="/products"><button style={{ fontSize: 16 }}>Browse Products</button></Link>
      </section>
      <section className="grid">
        {['Furniture', 'Appliance'].map(c => (
          <div key={c} className="card" style={{ textAlign: 'center', padding: 30 }}>
            <h2>{c}</h2>
            <Link to={`/products?cat=${c}`}><button className="secondary" style={{ marginTop: 12 }}>Explore</button></Link>
          </div>
        ))}
      </section>
    </div>
  );
}