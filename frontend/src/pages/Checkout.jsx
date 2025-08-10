import React, { useState } from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');

  const placeOrder = async () => {
    setLoading(true);
    try {
      const payload = { items: cart.map(i => ({ product: i.product, quantity: i.quantity })) };
      await API.post('/orders', payload);
      localStorage.removeItem('cart');
      alert('Order placed');
      nav('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Order failed');
    } finally { setLoading(false); }
  };

  const total = cart.reduce((s,i)=>s + i.price * i.quantity, 0);
  return (
    <div>
      <h2>Checkout</h2>
      {cart.map(i => <div key={i.product}>{i.title} x {i.quantity} — ₹{i.price}</div>)}
      <h3>Total: ₹{total}</h3>
      <button onClick={placeOrder} disabled={loading || cart.length===0}>{loading ? 'Placing...' : 'Place Order'}</button>
    </div>
  );
}
