
import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  cart: CartItem[];
  updateQuantity: (id: string, q: number) => void;
  removeFromCart: (id: string) => void;
}

const Cart: React.FC<CartProps> = ({ cart, updateQuantity, removeFromCart }) => {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center pt-20 px-4">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-8">
          <ShoppingBag size={40} className="text-gray-300" />
        </div>
        <h2 className="font-serif text-4xl mb-6">Your bag is empty</h2>
        <p className="text-gray-500 mb-10 max-w-sm text-center">Looks like you haven't added any of our exquisite coffees to your bag yet.</p>
        <Link to="/shop" className="bg-black text-white px-12 py-5 text-sm font-bold uppercase tracking-widest hover:bg-amber-900 transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-5xl font-bold mb-16">Your Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <div className="space-y-12">
              {cart.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center py-8 border-b border-black/5 first:pt-0">
                  <div className="w-32 h-40 bg-gray-100 overflow-hidden mr-8 mb-6 sm:mb-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <h3 className="font-serif text-2xl font-medium">{item.name}</h3>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
                      {item.category} {item.roast ? `• ${item.roast} Roast` : ''}
                    </p>
                    <div className="flex items-center space-x-6 pt-4">
                      <div className="flex items-center border border-black/10 px-3 py-2 bg-white">
                        <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="hover:text-amber-900 transition-colors">
                          <Minus size={14} />
                        </button>
                        <span className="mx-4 text-sm font-medium">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="hover:text-amber-900 transition-colors">
                          <Plus size={14} />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors flex items-center text-xs font-bold uppercase tracking-widest"
                      >
                        <Trash2 size={16} className="mr-2" /> Remove
                      </button>
                    </div>
                  </div>
                  <div className="text-right sm:ml-8 mt-4 sm:mt-0 w-full sm:w-auto">
                    <span className="text-xl font-light">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-[#FAF9F6] p-10 border border-gray-100 sticky top-32">
              <h3 className="font-serif text-2xl font-bold mb-8 italic">Order Summary</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-[10px] text-amber-800 font-bold uppercase tracking-widest">
                    Add ${(50 - subtotal).toFixed(2)} for free shipping
                  </p>
                )}
                <div className="border-t border-black/5 pt-4 flex justify-between font-bold text-xl">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <Link to="/checkout" className="block w-full bg-black text-white py-5 text-center text-xs font-bold uppercase tracking-widest hover:bg-amber-900 transition-colors">
                Proceed to Checkout
              </Link>
              <div className="mt-8 pt-8 border-t border-black/5 flex justify-center space-x-4 grayscale opacity-40">
                <div className="w-10 h-6 bg-gray-300 rounded" />
                <div className="w-10 h-6 bg-gray-300 rounded" />
                <div className="w-10 h-6 bg-gray-300 rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
