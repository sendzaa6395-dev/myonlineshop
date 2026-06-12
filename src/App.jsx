import React from 'react';
import ProductList from './components/ProductCard.jsx';
import './App.css';

export default function App() {
  return (
    <div className="terminal-wrapper">
      <header className="terminal-header">
        <h1>My Online Shop</h1>
      </header>
      
      <main className="terminal-content">
        <ProductList />
      </main>
    </div>
  );
}