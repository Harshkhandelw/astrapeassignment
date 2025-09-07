import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Listings from './pages/Listings';
import Cart from './pages/Cart';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import PrivateRoute from './components/PrivateRoute';

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
            <Link to="/listings" style={{ marginRight: 10 }}>Listings</Link>
            <Link to="/cart" style={{ marginRight: 10 }}>Cart</Link>
            <Link to="/login" style={{ marginRight: 10 }}>Login</Link>
            <Link to="/signup">Signup</Link>
          </nav>
          <Routes>
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/listings" element={<Listings />} />
            <Route path="/cart" element={
              <PrivateRoute>
                <Cart />
              </PrivateRoute>
            } />
            <Route path="*" element={<Listings />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}