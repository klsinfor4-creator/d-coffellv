
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-20">
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544787210-2827233c36a2?auto=format&fit=crop&q=80&w=2000" 
            alt="Artisanal coffee in glass" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <span className="text-amber-200 text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Our Origin</span>
          <h1 className="font-serif text-6xl md:text-8xl font-bold italic">The d'coffellv Way</h1>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12 text-center mb-24">
            <h2 className="font-serif text-4xl md:text-5xl font-medium leading-tight">
              We believe great coffee starts with <span className="italic">respect</span> for the earth and the hands that nurture it.
            </h2>
            <div className="w-16 h-1 bg-amber-900 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
            <div>
              <h3 className="font-serif text-3xl font-bold mb-6">The Ritual</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Founded in 2018, d'coffellv was born out of a simple frustration: coffee had become a commodity, stripped of its soul and nuance. We set out to reclaim the ceremony of the cup.
              </p>
              <p className="text-gray-600 leading-relaxed">
                For us, the process is as vital as the product. From the misty mountains of Yirgacheffe to our roasting studio, every step is deliberate, measured, and fueled by a pursuit of sensory perfection.
              </p>
            </div>
            <div className="bg-gray-100 aspect-square overflow-hidden">
              <img src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800" alt="Coffee in glass" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center flex-row-reverse">
            <div className="order-2 md:order-1 bg-gray-100 aspect-square overflow-hidden">
              <img src="https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&q=80&w=800" alt="Glass coffee carafe" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
            </div>
            <div className="order-1 md:order-2">
              <h3 className="font-serif text-3xl font-bold mb-6">Direct Trade</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                We don't just buy beans; we build relationships. By bypassing traditional brokers, we ensure that a fair share of every dollar goes directly back to the farmers who make our brand possible.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Sustainability isn't a marketing buzzword for us—it's the only way forward. We invest in regenerative farming techniques to ensure the longevity of high-altitude coffee.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
