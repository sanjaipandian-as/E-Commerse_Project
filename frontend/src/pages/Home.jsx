import React, { useEffect, useState } from 'react';
import API from '../api/api';
import ProductCard from '../componants/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    API.get('/products').then(res => setProducts(res.data)).catch(console.error);
  }, []);
  return (
    <div>
        <h1 className="text-2xl p-4">Welcome to My E-Commerce</h1>
      <h2>Products</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem' }}>
        {products.map(p => <ProductCard key={p._id} product={p} />)}
      </div>
    </div>
  );
}
