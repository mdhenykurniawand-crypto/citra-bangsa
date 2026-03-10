import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const doctors = [
  {
    id: 'doctor-1',
    name: 'Dr. Evelyn Reed',
    specialty: 'Kardiolog',
  },
  {
    id: 'doctor-2',
    name: 'Dr. Marcus Chen',
    specialty: 'Neurolog',
  },
  {
    id: 'doctor-3',
    name: 'Dr. Sofia Garcia',
    specialty: 'Dokter Anak',
  },
  {
    id: 'doctor-4',
    name: 'Dr. Ben Carter',
    specialty: 'Ahli Bedah Ortopedi',
  },
];

const Doctors = () => {
  return (
    <section id="doctors" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-primary">
              Dokter Spesialis Kami
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Temui tim profesional medis kami yang berdedikasi dan berpengalaman yang berkomitmen untuk kesehatan Anda.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-12">
          {doctors.map((doctor) => {
            const docImage = PlaceHolderImages.find((img) => img.id === doctor.id);
            return (
              <Card key={doctor.id} className="text-center overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <div className="bg-primary/10 p-4">
                  <Avatar className="w-32 h-32 mx-auto border-4 border-background shadow-lg">
                    {docImage && <AvatarImage src={docImage.imageUrl} alt={doctor.name} />}
                    <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </div>
                <CardHeader className="p-4">
                  <CardTitle className="text-lg">{doctor.name}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <p className="text-primary font-medium">{doctor.specialty}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Button size="lg">Lihat Semua Dokter</Button>
        </div>
      </div>
    </section>
  );
};

export default Doctors;
