import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, CalendarDays, HelpCircle, LogIn } from 'lucide-react';

const resources = [
  {
    icon: FileText,
    title: 'Informasi Tarif',
    description: 'Lihat harga dan paket kami.',
    href: '#',
  },
  {
    icon: CalendarDays,
    title: 'Jadwal Dokter',
    description: 'Cari tahu kapan dokter Anda tersedia.',
    href: '#',
  },
  {
    icon: HelpCircle,
    title: 'Pertanyaan Umum',
    description: 'Dapatkan jawaban untuk pertanyaan umum.',
    href: '#',
  },
  {
    icon: LogIn,
    title: 'Langkah Pendaftaran',
    description: 'Panduan Anda untuk pendaftaran yang lancar.',
    href: '#',
  },
];

const PatientResources = () => {
  return (
    <section id="resources" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-primary">
              Sumber Daya Pasien
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Akses cepat ke informasi dan layanan penting untuk mempermudah kunjungan Anda.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-12">
          {resources.map((resource) => (
            <Link href={resource.href} key={resource.title}>
                <Card className="h-full flex flex-col items-center text-center p-6 transition-all duration-300 hover:bg-secondary hover:shadow-lg">
                    <CardHeader className="p-0">
                        <div className="bg-primary/10 rounded-full p-4 mb-4 inline-flex">
                          <resource.icon className="h-8 w-8 text-primary" />
                        </div>
                        <CardTitle>{resource.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 mt-2">
                        <p className="text-sm text-muted-foreground">{resource.description}</p>
                    </CardContent>
                </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PatientResources;
