import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Star, Users, Award, Heart, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { TESTIMONIALS, SERVICES } from '../data/mockData';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <LazyLoadImage
            src="https://images.unsplash.com/photo-1595959223781-7977a4b08dcf?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury Bridal Portrait"
            effect="blur"
            className="w-full h-full object-cover scale-105 animate-[zoomInOut_20s_ease-in-out_infinite]"
            wrapperClassName="w-full h-full absolute inset-0 style-hero-wrapper"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/30 to-burgundy/80"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight drop-shadow-lg">
              Redefining Beauty With <span className="text-gold italic">Elegance & Perfection</span>
            </h1>
            <p className="font-poppins text-lg md:text-xl text-gray-200 mb-10 tracking-wide">
              Premium Bridal Makeup, Hair Styling & Beauty Services in Ludhiana
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Button size="lg" asChild>
                <Link to="/book">Book Appointment</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-gold text-gold hover:bg-gold hover:text-navy" asChild>
                <Link to="/services">View Services</Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-sm font-medium tracking-wider">
              <div className="flex items-center"><Star className="text-gold mr-2" size={18} fill="currentColor"/> 4.9 Star Rating</div>
              <div className="hidden sm:block text-gold">•</div>
              <div className="flex items-center"><Heart className="text-gold mr-2" size={18} fill="currentColor"/> 660+ Reviews</div>
              <div className="hidden sm:block text-gold">•</div>
              <div className="flex items-center"><Award className="text-gold mr-2" size={18} fill="currentColor"/> Bridal Experts</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Stats */}
      <section className="bg-blush py-12 border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-burgundy/20">
            <div className="p-4">
              <div className="text-4xl font-playfair font-bold text-burgundy mb-2">660+</div>
              <div className="text-sm font-poppins text-ink/70">Customer Reviews</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-playfair font-bold text-burgundy mb-2">4.9<span className="text-2xl text-gold">★</span></div>
              <div className="text-sm font-poppins text-ink/70">Google Rating</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-playfair font-bold text-burgundy mb-2">5000+</div>
              <div className="text-sm font-poppins text-ink/70">Happy Clients</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-playfair font-bold text-burgundy mb-2">20+</div>
              <div className="text-sm font-poppins text-ink/70">Premium Services</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80" alt="Salon Interior" className="w-full h-[500px] object-cover rounded-sm shadow-2xl" />
                <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-blush -z-10 rounded-sm border border-gold/30"></div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h4 className="text-gold font-cormorant font-bold text-xl mb-2 tracking-widest uppercase">Welcome To Style</h4>
              <h2 className="text-4xl md:text-5xl font-playfair font-bold text-navy mb-6 leading-tight">Your Luxury Beauty Destination in Ludhiana</h2>
              <p className="font-poppins text-gray-600 mb-6 leading-relaxed">
                Step into a world of elegance. At Style Beauty Studio, we believe every individual deserves to feel magnificent. Our certified professionals use only the finest international products to create bespoke looks tailored to your unique personality.
              </p>
              <ul className="space-y-4 mb-8">
                {['Bridal Makeup Specialists', 'Premium Beauty Products', 'Hygienic Environment', 'Personalized Consultations'].map((feature, i) => (
                  <li key={i} className="flex items-center text-ink font-medium">
                    <CheckCircle2 className="text-burgundy mr-3" size={20} />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button asChild>
                <Link to="/about">Discover Our Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Services Highlight */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h4 className="text-gold font-cormorant font-bold text-xl mb-2 tracking-widest uppercase">What We Offer</h4>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-navy mb-6">Our Premium Services</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.slice(0, 4).map((serviceCat, i) => (
              <div key={i} className="bg-white p-8 border border-gray-100 hover:shadow-xl transition-shadow duration-300 group">
                <h3 className="font-playfair text-2xl font-bold text-burgundy mb-4">{serviceCat.category}</h3>
                <ul className="space-y-3 mb-6">
                  {serviceCat.services.slice(0, 3).map((s, idx) => (
                    <li key={idx} className="font-poppins text-sm text-gray-600 border-b border-gray-50 pb-2 last:border-0">{s.name}</li>
                  ))}
                </ul>
                <Link to="/services" className="text-gold font-semibold font-poppins text-sm uppercase tracking-wider group-hover:text-burgundy transition-colors inline-block">
                  View All &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-navy text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h4 className="text-gold font-cormorant font-bold text-xl mb-2 tracking-widest uppercase">Client Diaries</h4>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-16">Words From Our Stunning Brides</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, i) => (
              <div key={i} className="bg-white/5 p-8 border border-white/10 backdrop-blur-sm">
                <div className="flex justify-center mb-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover border-2 border-gold" />
                </div>
                <div className="flex justify-center space-x-1 mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={16} fill={idx < Math.floor(testimonial.rating) ? "#D4AF37" : "none"} color="#D4AF37" />
                  ))}
                </div>
                <p className="font-poppins text-sm text-gray-300 italic mb-4">"{testimonial.review}"</p>
                <div className="font-playfair font-bold text-gold">{testimonial.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes zoomInOut {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
