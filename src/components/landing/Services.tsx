import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FlaskConical, Palette, Languages, Dumbbell, Code, Users } from 'lucide-react';

const programs = [
  {
    icon: FlaskConical,
    title: 'Akademik & Sains',
    description: 'Kurikulum mendalam berbasis sains, teknologi, teknik, dan matematika (STEM).',
  },
  {
    icon: Palette,
    title: 'Seni & Kreativitas',
    description: 'Mengembangkan bakat dalam seni musik, rupa, dan pertunjukan.',
  },
  {
    icon: Languages,
    title: 'Bahasa & Sastra',
    description: 'Menguasai bahasa Indonesia, Inggris, dan bahasa asing lainnya.',
  },
    {
    icon: Dumbbell,
    title: 'Olahraga & Kesehatan',
    description: 'Membentuk fisik yang kuat dan menanamkan nilai-nilai sportivitas.',
  },
  {
    icon: Code,
    title: 'Teknologi & Informasi',
    description: 'Mempersiapkan siswa untuk era digital dengan keahlian koding dan literasi TI.',
  },
  {
    icon: Users,
    title: 'Pengembangan Karakter',
    description: 'Program kepemimpinan dan kegiatan sosial untuk membentuk pribadi yang utuh.',
  },
];

const Programs = () => {
  return (
    <section id="program" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-primary">
              Program Unggulan Kami
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Kami menawarkan berbagai program pendidikan yang dirancang untuk pengembangan siswa secara holistik.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
          {programs.map((program) => (
            <Card key={program.title} className="flex flex-col items-center text-center p-6 transition-shadow duration-300 hover:shadow-lg">
                <CardHeader className="p-0">
                    <div className="bg-primary/10 rounded-full p-4 mb-4">
                        <program.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle>{program.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-2">
                    <p className="text-sm text-muted-foreground">{program.description}</p>
                </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
