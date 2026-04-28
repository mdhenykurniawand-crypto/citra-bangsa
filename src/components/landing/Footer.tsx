import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone } from 'lucide-react';
import { SchoolLogo } from '@/components/icons';

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <SchoolLogo className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold">Sekolah Cita Bangsa</span>
            </Link>
            <p className="text-sm">
              Membentuk generasi cerdas, kreatif, dan berakhlak mulia.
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
              <li><Link href="#profil" className="text-sm hover:text-primary transition-colors">Profil Sekolah</Link></li>
              <li><Link href="#program" className="text-sm hover:text-primary transition-colors">Program</Link></li>
              <li><Link href="#guru" className="text-sm hover:text-primary transition-colors">Guru</Link></li>
              <li><Link href="#berita" className="text-sm hover:text-primary transition-colors">Berita</Link></li>
              <li><Link href="#kontak" className="text-sm hover:text-primary transition-colors">Kontak</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Akademik</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Pendaftaran Siswa</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Kalender Akademik</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Portal Siswa</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Kurikulum</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Hubungi Kami</h3>
            <address className="not-italic space-y-2 text-sm">
              <p>Jl. Pendidikan No. 123, Jakarta, 12345</p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+62215551234" className="hover:text-primary transition-colors">(021) 555-1234</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:info@citabangsa.sch.id" className="hover:text-primary transition-colors">info@citabangsa.sch.id</a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Sekolah Cita Bangsa. Hak cipta dilindungi undang-undang.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
