import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Navbar from './componants/Navbar';
import ProductPage from './pages/ProductPage';
import AdminDashboard from './pages/AdminDashboard';
import Checkout from './pages/Checkout';
import ProtectedRoute from './componants/ProtectedRoute';

export default function App() {
  return (
    <div>
      <header style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>
        <Link to="/">Home</Link> | <Link to="/admin">Admin</Link>
      </header>

      <main style={{ padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute roles={['admin']} ><AdminDashboard /></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  );
}
