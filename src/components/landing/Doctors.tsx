import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const teachers = [
  {
    id: 'teacher-1',
    name: 'Bpk. Dr. Ir. Eko Prasetyo',
    specialty: 'Fisika & Matematika',
  },
  {
    id: 'teacher-2',
    name: 'Ibu. Anisa Fitri, S.S.',
    specialty: 'Bahasa & Sastra',
  },
  {
    id: 'teacher-3',
    name: 'Ibu. Dr. Rina Wijaya',
    specialty: 'Biologi & Kimia',
  },
  {
    id: 'teacher-4',
    name: 'Bpk. Adi Nugroho, S.Kom.',
    specialty: 'Teknologi Informasi',
  },
];

const Teachers = () => {
  return (
    <section id="guru" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-primary">
              Guru & Staf Pengajar
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Kenali para pendidik berdedikasi yang menjadi tulang punggung pendidikan di Sekolah Cita Bangsa.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-12">
          {teachers.map((teacher) => {
            const docImage = PlaceHolderImages.find((img) => img.id === teacher.id);
            return (
              <Card key={teacher.id} className="text-center overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <div className="relative h-48 w-full">
                  {docImage && (
                    <Avatar className="w-32 h-32 mx-auto mt-8 border-4 border-background shadow-lg">
                      <AvatarImage src={docImage.imageUrl} alt={teacher.name} />
                      <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  )}
                </div>
                <CardHeader className="p-4">
                  <CardTitle className="text-lg">{teacher.name}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <p className="text-primary font-medium">{teacher.specialty}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Button size="lg">Lihat Semua Staf</Button>
        </div>
      </div>
    </section>
  );
};

export default Teachers;
