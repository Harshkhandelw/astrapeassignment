import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';

const PRODUCTS = [
  { id: 1, name: 'Apple', category: 'Fruit', price: 1 },
  { id: 2, name: 'Banana', category: 'Fruit', price: 0.5 },
  { id: 3, name: 'Carrot', category: 'Vegetable', price: 0.8 },
  { id: 4, name: 'Broccoli', category: 'Vegetable', price: 1.2 },
  { id: 5, name: 'Chicken', category: 'Meat', price: 5 },
  { id: 6, name: 'Beef', category: 'Meat', price: 7 },
];

const CATEGORIES = ['All', 'Fruit', 'Vegetable', 'Meat'];

export default function Listings() {
  const [filter, setFilter] = useState('All');
  const { addToCart } = useCart();

  const filteredProducts = filter === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  return (
    <div style={{ padding: 20 }}>
      <h2>Product Listings</h2>
      <div>
        <label>Filter by category: </label>
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredProducts.map(product => (
          <li key={product.id} style={{ margin: '10px 0', borderBottom: '1px solid #ccc', paddingBottom: 10 }}>
            <strong>{product.name}</strong> - ${product.price.toFixed(2)} ({product.category})
            <button style={{ marginLeft: 10 }} onClick={() => addToCart(product)}>Add to Cart</button>
          </li>
        ))}
      </ul>
    </div>
  );
}