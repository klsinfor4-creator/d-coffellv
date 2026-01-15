
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Filter } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface ShopProps {
  addToCart: (product: Product, quantity: number) => void;
}

const Shop: React.FC<ShopProps> = ({ addToCart }) => {
  const [filter, setFilter] = useState<'All' | 'Beans' | 'Equipment' | 'Apparel'>('All');

  const filteredProducts = filter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-16">
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-8">Collection</h1>
          <div className="flex flex-wrap items-center gap-8 border-b border-black/5 pb-8">
            <button 
              onClick={() => setFilter('All')}
              className={`text-sm font-bold uppercase tracking-widest transition-colors ${filter === 'All' ? 'text-amber-900 underline underline-offset-8 decoration-2' : 'text-gray-400 hover:text-black'}`}
            >
              All Products
            </button>
            <button 
              onClick={() => setFilter('Beans')}
              className={`text-sm font-bold uppercase tracking-widest transition-colors ${filter === 'Beans' ? 'text-amber-900 underline underline-offset-8 decoration-2' : 'text-gray-400 hover:text-black'}`}
            >
              Coffee Beans
            </button>
            <button 
              onClick={() => setFilter('Equipment')}
              className={`text-sm font-bold uppercase tracking-widest transition-colors ${filter === 'Equipment' ? 'text-amber-900 underline underline-offset-8 decoration-2' : 'text-gray-400 hover:text-black'}`}
            >
              Equipment
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-20">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group">
              <Link to={`/product/${product.id}`} className="block relative aspect-[4/5] bg-gray-100 overflow-hidden mb-6">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      addToCart(product, 1);
                    }}
                    className="bg-white text-black p-4 shadow-xl hover:bg-black hover:text-white transition-colors"
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </Link>
              
              <div className="space-y-1">
                <div className="flex justify-between items-start">
                  <Link to={`/product/${product.id}`} className="hover:text-amber-900 transition-colors">
                    <h3 className="font-serif text-2xl font-medium leading-tight">{product.name}</h3>
                  </Link>
                  <span className="text-lg font-light">${product.price.toFixed(2)}</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-gray-400 font-bold uppercase tracking-widest">
                  <span>{product.category}</span>
                  {product.roast && (
                    <>
                      <span>•</span>
                      <span>{product.roast} Roast</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
