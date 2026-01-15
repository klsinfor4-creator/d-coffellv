
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutProps {
  cart: CartItem[];
  clearCart: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, clearCart }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'card'
  });

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) {
      setStep(step + 1);
    } else {
      // Mock processing
      setStep(3);
      setTimeout(() => {
        clearCart();
      }, 500);
    }
  };

  if (step === 3) {
    return (
      <div className="min-h-screen pt-40 pb-24 text-center px-4">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-8 mx-auto">
            <CheckCircle2 size={48} className="text-green-600" />
          </div>
          <h1 className="font-serif text-4xl font-bold mb-6">Order Confirmed</h1>
          <p className="text-gray-500 mb-10 leading-relaxed">
            Thank you for choosing d'coffellv. We've sent a confirmation email to <span className="text-black font-medium">{formData.email}</span>. Your exquisite beans will be roasting shortly.
          </p>
          <button 
            onClick={() => navigate('/')}
            className="w-full bg-black text-white py-5 text-xs font-bold uppercase tracking-widest hover:bg-amber-900 transition-colors"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-4 text-xs font-bold uppercase tracking-widest mb-12">
          <span className={step >= 1 ? 'text-black' : 'text-gray-300'}>Information</span>
          <ChevronRight size={12} className="text-gray-300" />
          <span className={step >= 2 ? 'text-black' : 'text-gray-300'}>Payment</span>
          <ChevronRight size={12} className="text-gray-300" />
          <span className="text-gray-300">Success</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <form onSubmit={handleSubmit} className="space-y-10">
            {step === 1 ? (
              <div className="space-y-6">
                <h2 className="font-serif text-3xl font-bold italic mb-8">Contact Information</h2>
                <input 
                  type="email" 
                  placeholder="EMAIL" 
                  required
                  className="w-full bg-transparent border-b border-black/10 py-4 px-2 focus:outline-none focus:border-black transition-colors uppercase text-xs tracking-widest"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
                
                <h2 className="font-serif text-3xl font-bold italic mt-12 mb-8">Shipping Details</h2>
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    placeholder="FIRST NAME" 
                    required
                    className="w-full bg-transparent border-b border-black/10 py-4 px-2 focus:outline-none focus:border-black transition-colors uppercase text-xs tracking-widest"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  />
                  <input 
                    placeholder="LAST NAME" 
                    required
                    className="w-full bg-transparent border-b border-black/10 py-4 px-2 focus:outline-none focus:border-black transition-colors uppercase text-xs tracking-widest"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  />
                </div>
                <input 
                  placeholder="ADDRESS" 
                  required
                  className="w-full bg-transparent border-b border-black/10 py-4 px-2 focus:outline-none focus:border-black transition-colors uppercase text-xs tracking-widest"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    placeholder="CITY" 
                    required
                    className="w-full bg-transparent border-b border-black/10 py-4 px-2 focus:outline-none focus:border-black transition-colors uppercase text-xs tracking-widest"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                  />
                  <input 
                    placeholder="ZIP CODE" 
                    required
                    className="w-full bg-transparent border-b border-black/10 py-4 px-2 focus:outline-none focus:border-black transition-colors uppercase text-xs tracking-widest"
                    value={formData.zipCode}
                    onChange={(e) => setFormData({...formData, zipCode: e.target.value})}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <h2 className="font-serif text-3xl font-bold italic mb-8">Payment Method</h2>
                <div className="space-y-4">
                  <label className="flex items-center p-6 border border-black cursor-pointer bg-[#FAF9F6]">
                    <input type="radio" checked={formData.paymentMethod === 'card'} onChange={() => setFormData({...formData, paymentMethod: 'card'})} className="accent-black mr-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">Credit or Debit Card</span>
                  </label>
                  <label className="flex items-center p-6 border border-black/10 cursor-pointer hover:bg-gray-50 transition-colors">
                    <input type="radio" checked={formData.paymentMethod === 'paypal'} onChange={() => setFormData({...formData, paymentMethod: 'paypal'})} className="accent-black mr-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">PayPal</span>
                  </label>
                </div>
                <div className="pt-6 space-y-4">
                   <input placeholder="CARD NUMBER" className="w-full bg-transparent border-b border-black/10 py-4 px-2 focus:outline-none focus:border-black transition-colors uppercase text-xs tracking-widest" />
                   <div className="grid grid-cols-2 gap-4">
                     <input placeholder="EXPIRY DATE (MM/YY)" className="w-full bg-transparent border-b border-black/10 py-4 px-2 focus:outline-none focus:border-black transition-colors uppercase text-xs tracking-widest" />
                     <input placeholder="CVV" className="w-full bg-transparent border-b border-black/10 py-4 px-2 focus:outline-none focus:border-black transition-colors uppercase text-xs tracking-widest" />
                   </div>
                </div>
              </div>
            )}

            <button type="submit" className="w-full bg-black text-white py-6 text-xs font-bold uppercase tracking-widest hover:bg-amber-900 transition-colors mt-12">
              {step === 1 ? 'Continue to Payment' : `Pay $${total.toFixed(2)}`}
            </button>
          </form>

          <div className="hidden lg:block">
            <div className="bg-[#FAF9F6] p-10 sticky top-32 border border-gray-100">
              <h3 className="font-serif text-2xl font-bold mb-8 italic">Order Details</h3>
              <div className="space-y-6 mb-8">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center">
                    <div className="relative w-16 h-20 bg-white mr-4">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium">{item.name}</h4>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{item.category}</p>
                    </div>
                    <span className="text-sm font-light">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-black/5 pt-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 uppercase tracking-widest">Subtotal</span>
                  <span className="font-light">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span className="uppercase tracking-widest">Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
