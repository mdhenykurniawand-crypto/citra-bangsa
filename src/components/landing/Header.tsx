'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { SchoolLogo } from '@/components/icons';

const navItems = [
  { name: 'Beranda', href: '#' },
  { name: 'Profil', href: '#profil' },
  { name: 'Program', href: '#program' },
  { name: 'Fasilitas', href: '#fasilitas' },
  { name: 'Berita', href: '#berita' },
  { name: 'Kontak', href: '#contact' },
];

const Header = () => {
  const [isSheetOpen, setSheetOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <SchoolLogo className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold">Sekolah Cita Bangsa</span>
        </Link>
        <nav className="hidden md:flex md:items-center md:gap-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <Button>Pendaftaran</Button>
        </div>
        <div className="md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Buka menu navigasi</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="grid gap-4 py-6">
                <Link href="/" className="flex items-center gap-2 px-4">
                  <SchoolLogo className="h-6 w-6 text-primary" />
                  <span className="text-lg font-bold">Sekolah Cita Bangsa</span>
                </Link>
                <nav className="grid gap-2 px-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-base font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      onClick={() => setSheetOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>
                <div className="px-4">
                  <Button className="w-full">Pendaftaran</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
