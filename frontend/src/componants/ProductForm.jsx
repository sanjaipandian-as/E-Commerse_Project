import React, { useState } from 'react';
import API from '../api/api';

export default function ProductForm({ onCreated }) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);
  const [category, setCategory] = useState('');
  const [desc, setDesc] = useState('');
  const [images, setImages] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title, price: Number(price), stock: Number(stock), category, description: desc,
        images: images ? images.split(',').map(s=>s.trim()) : []
      };
      await API.post('/products', payload);
      setTitle(''); setPrice(0); setStock(0); setCategory(''); setDesc(''); setImages('');
      alert('Created');
      if (onCreated) onCreated();
    } catch (err) {
      alert(err.response?.data?.message || 'Create failed');
    }
  };

  return (
    <form onSubmit={submit}>
      <h3>Create Product</h3>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} /><br/>
      <input placeholder="Price" type="number" value={price} onChange={e=>setPrice(e.target.value)} /><br/>
      <input placeholder="Stock" type="number" value={stock} onChange={e=>setStock(e.target.value)} /><br/>
      <input placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} /><br/>
      <textarea placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} /><br/>
      <input placeholder="Images (comma separated URLs)" value={images} onChange={e=>setImages(e.target.value)} /><br/>
      <button type="submit">Create</button>
    </form>
  );
}
