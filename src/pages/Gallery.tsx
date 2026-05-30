import PageHero from '../components/ui/PageHero';
import { GALLERY_IMAGES } from '../data/mockData';
import { useState } from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', ...new Set(GALLERY_IMAGES.map(img => img.category))];
  
  const filteredImages = filter === 'All' 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === filter);

  return (
    <div className="w-full bg-white">
      <PageHero 
        title="Our Portfolio" 
        subtitle="A Glimpse Into Our Studio & Artistry"
        image="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-poppins text-sm uppercase tracking-wide transition-all ${
                filter === cat 
                  ? 'bg-burgundy text-white shadow-md' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gold hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredImages.map((img, i) => (
            <div key={i} className="break-inside-avoid group relative overflow-hidden rounded-sm shadow-md cursor-pointer block style-gallery-wrapper w-full">
              <LazyLoadImage 
                src={img.src} 
                alt={img.alt}
                effect="blur"
                className="w-full h-auto object-cover transform group-hover:scale-110 transition-transform duration-700 block"
                wrapperClassName="w-full h-auto block"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-playfair text-xl tracking-wider font-bold">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>

      </section>
    </div>
  );
}
