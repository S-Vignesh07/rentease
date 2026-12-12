import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [params, setParams] = useSearchParams();
  const category = params.get('cat') || '';

  useEffect(() => {
    api.get('/products', { params: { category } }).then(r => setProducts(r.data));
  }, [category]);

  return (
    <div className="container">
      <h2 style={{ marginBottom: 16 }}>Browse Rentals</h2>
      <div style={{ marginBottom: 20, display: 'flex', gap: 10 }}>
        {['', 'Furniture', 'Appliance'].map(c => (
          <button key={c || 'all'} className={c === category ? '' : 'secondary'}
            onClick={() => c ? setParams({ cat: c }) : setParams({})}>
            {c || 'All'}
          </button>
        ))}
      </div>
      <div className="grid">
        {products.map(p => <ProductCard key={p._id} product={p} />)}
        {!products.length && <p>No products found.</p>}
      </div>
    </div>
  );
}