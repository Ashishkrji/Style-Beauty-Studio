import PageHero from '../components/ui/PageHero';
import { SERVICES } from '../data/mockData';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

export default function Services() {
  return (
    <div className="w-full bg-surface">
      <PageHero 
        title="Our Services" 
        subtitle="Unmatched Luxury in Every Treatment"
        image="https://images.unsplash.com/photo-1512496015851-a1dc8a477858?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="font-poppins text-lg text-gray-600">
            From transcendent bridal transformations to rejuvenating skin therapies, explore our comprehensive menu of premium beauty services designed for excellence.
          </p>
        </div>

        <div className="space-y-24">
          {SERVICES.map((category, index) => (
            <div key={index} className="bg-white p-8 md:p-12 shadow-xl border border-gray-100 relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-luxury"></div>
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-navy mb-10 text-center">{category.category}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                {category.services.map((service, idx) => (
                  <div key={idx} className="group border-b border-gray-100 pb-4">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="font-playfair text-xl font-bold text-burgundy group-hover:text-gold transition-colors">{service.name}</h3>
                      <span className="font-poppins font-semibold text-ink pl-4 whitespace-nowrap">{service.price}</span>
                    </div>
                    <p className="font-poppins text-sm text-gray-500">{service.desc}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 text-center">
                <Button variant="outline" asChild>
                  <Link to={`/book?service=${encodeURIComponent(category.category)}`}>Book {category.category}</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
