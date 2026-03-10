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
              Menyediakan layanan kesehatan berkualitas tinggi dengan penuh kasih untuk komunitas yang lebih sehat.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-secondary-foreground hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></Link>
              <Link href="#" className="text-secondary-foreground hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></Link>
              <Link href="#" className="text-secondary-foreground hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></Link>
              <Link href="#" className="text-secondary-foreground hover:text-primary transition-colors"><Linkedin className="h-5 w-5" /></Link>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Tautan Cepat</h3>
            <ul className="space-y-2">
              <li><Link href="#about" className="text-sm hover:text-primary transition-colors">Tentang Kami</Link></li>
              <li><Link href="#services" className="text-sm hover:text-primary transition-colors">Layanan</Link></li>
              <li><Link href="#doctors" className="text-sm hover:text-primary transition-colors">Dokter</Link></li>
              <li><Link href="#news" className="text-sm hover:text-primary transition-colors">Berita</Link></li>
              <li><Link href="#contact" className="text-sm hover:text-primary transition-colors">Kontak</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Alat Pasien</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Buat Janji Temu</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Cari Dokter</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Portal Pasien</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Bayar Tagihan</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Hubungi Kami</h3>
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
          <p>&copy; {new Date().getFullYear()} HealthReach. Hak cipta dilindungi undang-undang.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
