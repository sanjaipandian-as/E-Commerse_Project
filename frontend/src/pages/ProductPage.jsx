import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/api';
import { AuthContext } from '../contexts/AuthContext';

export default function ProductPage(){
  const { id } = useParams();
  const [p, setP] = useState(null);
  const { user } = useContext(AuthContext);
  const nav = useNavigate();

  useEffect(() => { API.get(`/products/${id}`).then(r=>setP(r.data)).catch(console.error) }, [id]);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const found = cart.find(i => i.product === id);
    if (found) found.quantity += 1;
    else cart.push({ product: id, title: p.title, price: p.price, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart');
  };

  if (!p) return <div>Loading...</div>;
  return (
    <div>
      <h2>{p.title}</h2>
      <img src={p.images?.[0] || 'https://via.placeholder.com/300'} alt={p.title} style={{ width:300 }} />
      <p>{p.description}</p>
      <p>₹{p.price}</p>
      <button onClick={addToCart}>Add to cart</button>
      <button onClick={() => nav('/checkout')}>Buy now</button>
    </div>
  );
}
