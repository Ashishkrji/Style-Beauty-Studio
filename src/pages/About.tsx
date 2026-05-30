import PageHero from '../components/ui/PageHero';

export default function About() {
  return (
    <div className="w-full bg-white">
      <PageHero 
        title="About Style Beauty Studio" 
        subtitle="Our Journey of Redefining Elegance"
        image="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h4 className="text-gold font-cormorant font-bold text-xl mb-2 tracking-widest uppercase">Our Story</h4>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-navy mb-6 leading-tight">Crafting Confidence Through Beauty</h2>
            <div className="space-y-6 font-poppins text-gray-600 leading-relaxed text-lg">
              <p>
                Founded in Ludhiana, Style Beauty Studio has quickly become the city's premier destination for luxury bridal makeup and top-tier beauty services. We understand that your wedding day, or any special occasion, demands nothing but perfection.
              </p>
              <p>
                Our philosophy is simple: Beauty is personal. Our highly skilled team of cosmetologists, makeup artists, and hair stylists work closely with you. We don't just apply makeup; we enhance your natural grace, ensuring you leave our studio feeling confidently radiant.
              </p>
              <p>
                Featuring an ultra-hygienic environment, plush interiors, and an exclusive curation of international cosmetic brands (MAC, Huda Beauty, Bobbi Brown, Charlotte Tilbury), we offer a transformative beauty experience tailored perfectly to your individual aesthetic.
              </p>
            </div>
            
            <div className="mt-12 p-6 bg-blush border-l-4 border-burgundy">
              <h3 className="font-playfair text-xl font-bold text-navy mb-2">Our Mission</h3>
              <p className="font-poppins text-ink/80 italic">
                "To deliver unparalleled beauty experiences that inspire confidence, utilizing expert techniques, luxury products, and exceptional customer service."
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1616422285623-14fb7956cbd7?auto=format&fit=crop&q=80" alt="Salon Artist" className="w-full h-80 object-cover rounded-sm shadow-lg" />
            <img src="https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&q=80" alt="Makeup Products" className="w-full h-80 object-cover rounded-sm shadow-lg mt-12" />
          </div>
        </div>
      </section>
    </div>
  );
}
