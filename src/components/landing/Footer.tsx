import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone } from 'lucide-react';
import { HealthReachLogo } from '@/components/icons';

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <HealthReachLogo className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold">HealthReach</span>
            </Link>
            <p className="text-sm">
              Providing compassionate, high-quality healthcare for a healthier community.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-secondary-foreground hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></Link>
              <Link href="#" className="text-secondary-foreground hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></Link>
              <Link href="#" className="text-secondary-foreground hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></Link>
              <Link href="#" className="text-secondary-foreground hover:text-primary transition-colors"><Linkedin className="h-5 w-5" /></Link>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="#about" className="text-sm hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#services" className="text-sm hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="#doctors" className="text-sm hover:text-primary transition-colors">Doctors</Link></li>
              <li><Link href="#news" className="text-sm hover:text-primary transition-colors">News</Link></li>
              <li><Link href="#contact" className="text-sm hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Patient Tools</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Book an Appointment</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Find a Doctor</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Patient Portal</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Pay My Bill</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <address className="not-italic space-y-2 text-sm">
              <p>123 Health St, Medcity, MC 45678</p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+1234567890" className="hover:text-primary transition-colors">(123) 456-7890</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:contact@healthreach.com" className="hover:text-primary transition-colors">contact@healthreach.com</a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} HealthReach. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
