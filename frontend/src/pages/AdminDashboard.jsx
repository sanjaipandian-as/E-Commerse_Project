import React, { useEffect, useState } from 'react';
import API from '../api/api';
import ProductForm from '../componants/ProductForm';

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const load = () => API.get('/products').then(r=>setProducts(r.data)).catch(console.error);
  useEffect(()=>{ load() }, []);

  return (
    <div>
      <h2>Admin / Seller Dashboard</h2>
      <ProductForm onCreated={load} />
      <hr/>
      <div>
        {products.map(p => (
          <div key={p._id} style={{ border: '1px solid #ddd', margin:'0.5rem', padding:'0.5rem' }}>
            <strong>{p.title}</strong> — ₹{p.price} — stock: {p.stock}
          </div>
        ))}
      </div>
    </div>
  );
}
