import PageHero from '../components/ui/PageHero';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

export default function Bridal() {
  return (
    <div className="w-full bg-white">
      <PageHero 
        title="Luxury Bridal Makeovers" 
        subtitle="For the Most Important Day of Your Life"
        image="https://images.unsplash.com/photo-1595959223781-7977a4b08dcf?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h4 className="text-gold font-cormorant font-bold text-xl mb-2 tracking-widest uppercase">The Bridal Experience</h4>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-navy mb-6">Your Perfect Bridal Transformation Starts Here</h2>
            
            <p className="font-poppins text-gray-600 mb-8 leading-relaxed">
              We specialize in HD and Airbrush bridal makeup that looks flawless in person and on camera. Our bridal packages are completely customized, ensuring a look that complements your attire, jewelry, and personal aesthetic.
            </p>

            <div className="space-y-6">
              {[
                { title: 'HD Bridal Makeup', desc: 'Premium foundations that hide imperfections beautifully without looking heavy.' },
                { title: 'Airbrush Makeup', desc: 'Ultra-longevity and sweat-resistant formula with an immaculately smooth finish.' },
                { title: 'Bridal Hair Styling', desc: 'From classic floral buns to modern glamorous waves, tailored to your face shape.' },
                { title: 'Complete Draping', desc: 'Expert Saree and Lehenga draping with secure jewelry setting.' }
              ].map((item, i) => (
                <div key={i} className="flex">
                  <CheckCircle2 className="text-gold mt-1 mr-4 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-playfair text-xl font-bold text-burgundy">{item.title}</h3>
                    <p className="font-poppins text-sm text-gray-500 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <Button size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/book">Consult a Bridal Expert</Link>
              </Button>
            </div>
          </div>
          
          <div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80" alt="Bridal Detail" className="w-full h-[300px] object-cover rounded-sm" />
              <img src="https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&q=80" alt="Bridal Finish" className="w-full h-[300px] object-cover rounded-sm mt-12" />
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Bridal Banner */}
      <section className="bg-blush py-20 border-y border-gold/20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-playfair font-bold text-navy mb-6">Pre-Bridal Regimen</h2>
          <p className="font-poppins text-gray-700 text-lg mb-8">
            Start glowing weeks before your big day. Our pre-bridal packages include full body polishing, luxury facials, deep conditioning hair spas, and intense skin hydration therapies.
          </p>
          <Button variant="outline" className="border-navy text-navy hover:bg-navy hover:text-white" asChild>
            <Link to="/contact">Request Pricing</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
