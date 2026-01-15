
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { PRODUCTS } from '../constants';

const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=2000" 
            alt="Premium coffee in glass" 
            className="w-full h-full object-cover brightness-[0.6]"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <h1 className="font-serif text-6xl md:text-8xl font-bold mb-6 leading-none">
            Awaken the <br /> <span className="italic text-amber-200">Exquisite.</span>
          </h1>
          <p className="text-xl md:text-2xl font-light mb-10 max-w-xl opacity-90 leading-relaxed">
            Sustainably sourced, artisanally roasted beans delivered from the world's most pristine highlands to your cup.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/shop" className="bg-white text-black px-10 py-5 text-sm font-bold uppercase tracking-widest hover:bg-amber-100 transition-colors flex items-center justify-center">
              Shop Collection <ArrowRight className="ml-2" size={18} />
            </Link>
            <Link to="/about" className="border border-white/40 bg-white/5 backdrop-blur-sm text-white px-10 py-5 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
              Discover Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Intro */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-amber-800 text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Our Philosophy</span>
          <h2 className="font-serif text-4xl md:text-5xl font-medium mb-12 max-w-3xl mx-auto leading-snug">
            Coffee is not just a drink. It's a <span className="italic">moment of clarity</span> in a loud world.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16 text-left">
            <div className="p-8 border border-gray-100 bg-[#FAF9F6]">
              <div className="w-12 h-12 bg-amber-900/10 flex items-center justify-center rounded-full mb-6">
                <Star className="text-amber-900" size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold mb-4">Single Origin</h3>
              <p className="text-gray-600 leading-relaxed">We source exclusively from micro-lots to ensure traceability and distinctive regional flavor profiles.</p>
            </div>
            <div className="p-8 border border-gray-100 bg-[#FAF9F6]">
              <div className="w-12 h-12 bg-amber-900/10 flex items-center justify-center rounded-full mb-6">
                <Star className="text-amber-900" size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold mb-4">Sustainable Impact</h3>
              <p className="text-gray-600 leading-relaxed">Committed to direct trade practices that empower farmers and preserve the biodiversity of coffee regions.</p>
            </div>
            <div className="p-8 border border-gray-100 bg-[#FAF9F6]">
              <div className="w-12 h-12 bg-amber-900/10 flex items-center justify-center rounded-full mb-6">
                <Star className="text-amber-900" size={24} />
              </div>
              <h3 className="font-serif text-xl font-bold mb-4">Master Roasting</h3>
              <p className="text-gray-600 leading-relaxed">Our roasters treat every bean with reverence, balancing heat and time to unlock hidden aromatics.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-amber-800 text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Curated</span>
              <h2 className="font-serif text-5xl font-bold">The Signature Roasts</h2>
            </div>
            <Link to="/shop" className="text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:text-amber-900 hover:border-amber-900 transition-colors hidden md:block">
              View All Products
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <Link to={`/product/${product.id}`}>
                  <div className="relative overflow-hidden mb-6 aspect-[4/5] bg-gray-200">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="font-serif text-2xl font-medium">{product.name}</h3>
                      <span className="text-lg font-light">${product.price.toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-gray-500 font-medium uppercase tracking-widest">
                      {product.roast} Roast / {product.origin}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 bg-white overflow-hidden relative">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-amber-50 rounded-full blur-3xl opacity-50"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-serif text-5xl font-bold mb-6 italic tracking-tighter">Join the Brew Club</h2>
          <p className="text-gray-500 text-lg mb-10">Receive brewing tips, exclusive early access to rare drops, and more.</p>
          <form className="flex flex-col md:flex-row gap-4">
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              className="flex-1 bg-transparent border-b-2 border-black/10 py-4 px-2 focus:outline-none focus:border-black transition-colors uppercase text-sm tracking-widest"
              required
            />
            <button className="bg-black text-white px-12 py-4 text-xs font-bold uppercase tracking-widest hover:bg-amber-900 transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
