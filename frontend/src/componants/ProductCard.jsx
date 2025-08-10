import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: '1rem' }}>
      <img src={product.images?.[0] || 'https://via.placeholder.com/150'} alt={product.title} style={{ width: '100%', height: 150, objectFit: 'cover' }} />
      <h3>{product.title}</h3>
      <p>₹{product.price}</p>
      <Link to={`/product/${product._id}`}>View</Link>
    </div>
  );
}
