import PageHero from '../components/ui/PageHero';
import { TESTIMONIALS } from '../data/mockData';
import { Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <div className="w-full bg-surface">
      <PageHero 
        title="Client Reviews" 
        subtitle="Stories of Beauty & Confidence"
        image="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-playfair font-bold text-navy mb-4">Trusted by Hundreds</h2>
          <div className="flex justify-center items-center space-x-2 text-2xl font-bold text-burgundy">
            <span>4.9</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="#D4AF37" color="#D4AF37" />)}
            </div>
          </div>
          <p className="font-poppins text-gray-500 mt-4">Based on 662 Google Reviews</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, i) => (
            <div key={i} className="bg-white p-8 shadow-sm border border-gold/20 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-16 h-16 rounded-full object-cover border-2 border-blush mr-4"
                />
                <div>
                  <h4 className="font-playfair font-bold text-lg text-navy">{testimonial.name}</h4>
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={14} fill={idx < Math.floor(testimonial.rating) ? "#D4AF37" : "none"} color="#D4AF37" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="font-poppins text-gray-600 text-sm italic leading-relaxed">
                "{testimonial.review}"
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
