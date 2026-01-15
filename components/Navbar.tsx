
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cart: CartItem[];
}

const Navbar: React.FC<NavbarProps> = ({ cart }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="fixed w-full z-50 bg-[#FAF9F6]/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <Link to="/" className="font-serif text-2xl font-bold tracking-tighter">
              d'coffellv
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-12">
            <Link to="/" className="nav-link text-sm font-medium uppercase tracking-widest text-gray-800 hover:text-black">Home</Link>
            <Link to="/shop" className="nav-link text-sm font-medium uppercase tracking-widest text-gray-800 hover:text-black">Shop</Link>
            <Link to="/about" className="nav-link text-sm font-medium uppercase tracking-widest text-gray-800 hover:text-black">About</Link>
            <Link to="/contact" className="nav-link text-sm font-medium uppercase tracking-widest text-gray-800 hover:text-black">Contact</Link>
          </div>

          <div className="flex items-center space-x-6">
            <Link to="/cart" className="relative p-2 text-gray-800 hover:text-black transition-colors">
              <ShoppingBag size={22} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-[10px] font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-amber-900 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-gray-800"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#FAF9F6] border-b border-black/5 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-4">
            <Link to="/" onClick={() => setIsOpen(false)} className="block text-lg font-medium py-2">Home</Link>
            <Link to="/shop" onClick={() => setIsOpen(false)} className="block text-lg font-medium py-2">Shop</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="block text-lg font-medium py-2">About</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="block text-lg font-medium py-2">Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
