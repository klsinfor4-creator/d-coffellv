
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <span className="text-amber-800 text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Get in Touch</span>
            <h1 className="font-serif text-6xl font-bold mb-10 italic">How can we help your <span className="underline decoration-amber-900/20 underline-offset-8">ritual?</span></h1>
            
            <p className="text-gray-600 text-xl leading-relaxed mb-16 max-w-md">
              Whether you're looking for wholesale opportunities, brewing advice, or just want to talk beans, our team is here for you.
            </p>

            <div className="space-y-10">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-[#1A1A1A] text-white flex items-center justify-center mr-6">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Email Us</h4>
                  <p className="text-lg font-medium">hello@dcoffellv.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-[#1A1A1A] text-white flex items-center justify-center mr-6">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Call Us</h4>
                  <p className="text-lg font-medium">+1 (555) 234-5678</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-[#1A1A1A] text-white flex items-center justify-center mr-6">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Visit Studio</h4>
                  <p className="text-lg font-medium">1200 Roaster's Lane, Portland, OR</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#FAF9F6] p-12 border border-gray-100">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-20 h-20 bg-black text-white rounded-full flex items-center justify-center mb-8">
                  <Send size={32} />
                </div>
                <h3 className="font-serif text-3xl font-bold mb-4">Message Sent</h3>
                <p className="text-gray-500">We'll get back to you within 24 hours.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-xs font-bold uppercase tracking-widest underline decoration-2"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="space-y-8">
                  <input 
                    placeholder="NAME" 
                    required 
                    className="w-full bg-transparent border-b border-black/10 py-4 px-2 focus:outline-none focus:border-black transition-colors uppercase text-xs tracking-widest"
                  />
                  <input 
                    type="email" 
                    placeholder="EMAIL ADDRESS" 
                    required 
                    className="w-full bg-transparent border-b border-black/10 py-4 px-2 focus:outline-none focus:border-black transition-colors uppercase text-xs tracking-widest"
                  />
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Your Message</label>
                    <textarea 
                      rows={4} 
                      placeholder="HOW CAN WE HELP?" 
                      className="w-full bg-transparent border-b border-black/10 py-4 px-2 focus:outline-none focus:border-black transition-colors uppercase text-xs tracking-widest resize-none"
                    ></textarea>
                  </div>
                </div>
                <button className="w-full bg-black text-white py-6 text-xs font-bold uppercase tracking-widest hover:bg-amber-900 transition-colors">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
