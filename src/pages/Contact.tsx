import PageHero from '../components/ui/PageHero';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function Contact() {
  return (
    <div className="w-full bg-white">
      <PageHero 
        title="Contact Us" 
        subtitle="We Are Here To Assist You"
        image="https://images.unsplash.com/photo-1512496015851-a1dc8a477858?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Details */}
          <div>
            <h2 className="text-4xl font-playfair font-bold text-navy mb-8">Get In Touch</h2>
            <p className="font-poppins text-gray-600 mb-12">
              Have questions about our bridal packages, or want to schedule a consultation? Connect with us via phone, email, or visit our studio in Ludhiana.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-blush rounded-full flex items-center justify-center mr-6 flex-shrink-0 text-burgundy">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-playfair font-bold text-xl text-navy">Our Studio</h4>
                  <p className="font-poppins text-gray-600 mt-1">
                    SCO-22, Sector 32 Market, <br />
                    Ludhiana-Chandigarh NH, Near Domino's Pizza, <br />
                    Sector 32A, Ludhiana, Punjab 141003
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-blush rounded-full flex items-center justify-center mr-6 flex-shrink-0 text-burgundy">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-playfair font-bold text-xl text-navy">Call Us</h4>
                  <p className="font-poppins text-gray-600 mt-1">099156 65037</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-blush rounded-full flex items-center justify-center mr-6 flex-shrink-0 text-burgundy">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-playfair font-bold text-xl text-navy">Opening Hours</h4>
                  <p className="font-poppins text-gray-600 mt-1">Monday - Sunday: 10:00 AM – 8:00 PM</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12">
              <Button asChild>
                <a href="tel:09915665037">Call Now</a>
              </Button>
            </div>
          </div>

          {/* Map */}
          <div className="w-full h-[500px] bg-gray-200 rounded-sm overflow-hidden shadow-lg border border-gold/20">
            {/* Embedded Google Maps Placeholder - Use a stylized iframe for realism */}
            <iframe
              title="Style Beauty Studio Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3423.829873138864!2d75.8943183!3d30.8913988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a82f347895063%3A0xea6ae9304a95defa!2sLudhiana%2C%20Punjab!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'sepia(0.3) hue-rotate(-15deg) saturate(1.8) contrast(1.1)' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
