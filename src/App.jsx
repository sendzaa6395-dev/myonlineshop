import React from 'react';
import { ProductList } from './components/ProductInfo';
import './App.css';

export default function App() {
  return (
    <div className="terminal-wrapper">
      <header className="terminal-header">
        <h1>My Online Shop</h1>
      </header>
      
      <ProductList />
    </div>
  );
}