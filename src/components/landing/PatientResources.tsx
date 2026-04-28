import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Library, FlaskConical, Goal, Music } from 'lucide-react';

const facilities = [
  {
    icon: Library,
    title: 'Perpustakaan Modern',
    description: 'Koleksi buku lengkap dan ruang belajar digital yang nyaman.',
    href: '#',
  },
  {
    icon: FlaskConical,
    title: 'Laboratorium Sains',
    description: 'Fasilitas modern untuk praktik kimia, fisika, dan biologi.',
    href: '#',
  },
  {
    icon: Goal,
    title: 'Lapangan Olahraga',
    description: 'Area multifungsi untuk sepak bola, basket, dan atletik.',
    href: '#',
  },
  {
    icon: Music,
    title: 'Ruang Kesenian',
    description: 'Studio musik, tari, dan seni rupa untuk mengasah kreativitas.',
    href: '#',
  },
];

const Facilities = () => {
  return (
    <section id="fasilitas" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-primary">
              Fasilitas Sekolah
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Kami menyediakan lingkungan belajar yang lengkap dan modern untuk mendukung proses pendidikan.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-12">
          {facilities.map((facility) => (
            <Link href={facility.href} key={facility.title}>
                <Card className="h-full flex flex-col items-center text-center p-6 transition-all duration-300 hover:bg-secondary hover:shadow-lg">
                    <CardHeader className="p-0">
                        <div className="bg-primary/10 rounded-full p-4 mb-4 inline-flex">
                          <facility.icon className="h-8 w-8 text-primary" />
                        </div>
                        <CardTitle>{facility.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 mt-2">
                        <p className="text-sm text-muted-foreground">{facility.description}</p>
                    </CardContent>
                </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
