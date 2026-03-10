import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Stethoscope, HeartPulse, Bone, Microscope, Baby, Activity } from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: 'Pemeriksaan Kesehatan Medis',
    description: 'Pemeriksaan kesehatan komprehensif untuk perawatan preventif dan diagnosis dini.',
  },
  {
    icon: HeartPulse,
    title: 'Elektrofisiologi',
    description: 'Diagnosis dan pengobatan lanjutan untuk gangguan irama jantung.',
  },
  {
    icon: Bone,
    title: 'Perawatan Ortopedi',
    description: 'Perawatan khusus untuk kondisi tulang, sendi, dan otot.',
  },
    {
    icon: Microscope,
    title: 'Layanan Laboratorium',
    description: 'Laboratorium canggih untuk hasil tes yang akurat dan cepat.',
  },
  {
    icon: Baby,
    title: 'Perawatan Bersalin',
    description: 'Perawatan penuh kasih untuk ibu dan bayi baru lahir di semua tahap kehamilan.',
  },
  {
    icon: Activity,
    title: 'Rehabilitasi',
    description: 'Program terapi yang dipersonalisasi untuk membantu Anda mendapatkan kembali fungsi dan mobilitas.',
  },
];

const Services = () => {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-primary">
              Layanan Inti Kami
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Kami menawarkan berbagai layanan medis khusus, yang diberikan dengan keahlian dan kasih sayang.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col items-center text-center p-6 transition-shadow duration-300 hover:shadow-lg">
                <CardHeader className="p-0">
                    <div className="bg-primary/10 rounded-full p-4 mb-4">
                        <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-2">
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
