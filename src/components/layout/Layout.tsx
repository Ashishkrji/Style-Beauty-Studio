import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from '../ui/WhatsAppButton';
import SchemaMarkup from '../seo/SchemaMarkup';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col font-poppins">
      <SchemaMarkup />
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
