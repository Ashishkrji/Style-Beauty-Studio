import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-16 pb-8 border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div>
            <div className="flex flex-col mb-6">
              <span className="font-playfair text-3xl font-bold text-white">STYLE</span>
              <span className="font-poppins text-xs tracking-[0.2em] text-gold uppercase mt-1">Beauty Studio</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6 font-poppins">
              Redefining beauty with elegance and perfection. Ludhiana's premier destination for luxury bridal makeup, hair styling, and beauty services.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-xl mb-6 text-gold">Quick Navigation</h4>
            <ul className="space-y-3 font-poppins text-sm text-gray-300">
              <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-gold transition-colors">Services</Link></li>
              <li><Link to="/bridal" className="hover:text-gold transition-colors">Bridal Makeup</Link></li>
              <li><Link to="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-playfair text-xl mb-6 text-gold">Our Services</h4>
            <ul className="space-y-3 font-poppins text-sm text-gray-300">
              <li>HD & Airbrush Bridal Makeup</li>
              <li>Pre-Bridal Packages</li>
              <li>Hair Styling & Color</li>
              <li>Keratin & Smoothening</li>
              <li>Luxury Skin Treatments</li>
              <li>Nail Art & Extensions</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-playfair text-xl mb-6 text-gold">Contact Us</h4>
            <ul className="space-y-4 font-poppins text-sm text-gray-300">
              <li className="flex items-start">
                <MapPin className="text-gold mt-1 mr-3 flex-shrink-0" size={18} />
                <span>SCO-22, Sector 32 Market, Ludhiana-Chandigarh NH, Near Domino's Pizza, Ludhiana, Punjab 141003</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-gold mr-3 flex-shrink-0" size={18} />
                <span>099156 65037</span>
              </li>
              <li className="flex items-center">
                <Mail className="text-gold mr-3 flex-shrink-0" size={18} />
                <span>info@stylebeautystudio.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 font-poppins">
          <p>&copy; {new Date().getFullYear()} Style Beauty Studio. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
