
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, ChevronRight, Minus, Plus } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface ProductDetailProps {
  addToCart: (product: Product, quantity: number) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ addToCart }) => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const found = PRODUCTS.find(p => p.id === id);
    if (found) setProduct(found);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 text-center">
        <h2 className="text-2xl font-serif">Product not found.</h2>
        <Link to="/shop" className="mt-4 text-amber-900 underline">Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-gray-400 mb-12">
          <Link to="/shop" className="hover:text-black">Shop</Link>
          <ChevronRight size={14} />
          <span className="text-black">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="bg-gray-100 overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover aspect-[4/5] hover:scale-105 transition-transform duration-1000"
            />
          </div>

          <div className="flex flex-col justify-center">
            <span className="text-amber-800 text-xs font-bold uppercase tracking-[0.3em] mb-4">
              {product.category} {product.origin ? `• ${product.origin}` : ''}
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">{product.name}</h1>
            <p className="text-2xl font-light mb-8">${product.price.toFixed(2)}</p>
            <div className="w-12 h-1 bg-black mb-10"></div>
            
            <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-lg">
              {product.description}
            </p>

            {product.roast && (
              <div className="mb-10">
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Roast Profile</h4>
                <div className="flex space-x-2 items-center">
                  <span className="text-sm font-medium">{product.roast} Roast</span>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div 
                        key={i} 
                        className={`w-3 h-3 rounded-full ${
                          (product.roast === 'Light' && i <= 2) ||
                          (product.roast === 'Medium' && i <= 3) ||
                          (product.roast === 'Dark' && i <= 5)
                            ? 'bg-amber-900' 
                            : 'bg-gray-200'
                        }`} 
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
              <div className="flex items-center border border-black/10 px-4 py-3 bg-white">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1 hover:text-amber-900 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="mx-6 font-medium min-w-[20px] text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-1 hover:text-amber-900 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button 
                onClick={handleAddToCart}
                disabled={added}
                className={`flex-1 w-full sm:w-auto bg-black text-white px-10 py-5 text-sm font-bold uppercase tracking-widest transition-all ${added ? 'bg-green-600' : 'hover:bg-amber-900'}`}
              >
                {added ? 'Successfully Added' : 'Add to Bag'}
              </button>
            </div>

            <div className="space-y-4 border-t border-black/5 pt-8 text-xs text-gray-500 font-medium uppercase tracking-widest">
              <p>Free Standard Shipping over $50</p>
              <p>Ethically Sourced & Freshly Roasted</p>
              <p>Resealable valve-seal packaging</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
