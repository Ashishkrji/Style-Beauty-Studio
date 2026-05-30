import { Phone } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '919915665037';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-300 hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      aria-label="Contact us on WhatsApp"
    >
      <Phone size={28} fill="currentColor" />
    </a>
  );
}
