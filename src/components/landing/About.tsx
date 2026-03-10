import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const About = () => {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-us');

  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
              Tentang HealthReach
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Rumah Sakit HealthReach berdedikasi untuk menyediakan layanan kesehatan yang penuh kasih dan berkualitas tinggi. Misi kami adalah untuk mempromosikan kesehatan, memulihkan kesehatan, dan memberikan perawatan pasien yang sangat baik melalui inovasi dan komitmen kepada komunitas kami.
            </p>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-accent">Visi Kami</h3>
              <p className="text-muted-foreground">
                Menjadi institusi layanan kesehatan terkemuka yang diakui keunggulannya dalam perawatan pasien, penelitian medis, dan pengabdian masyarakat.
              </p>
            </div>
             <div className="space-y-2">
              <h3 className="text-xl font-bold text-accent">Misi Kami</h3>
              <p className="text-muted-foreground">
                Memberikan layanan kesehatan yang berpusat pada pasien dengan kasih sayang dan rasa hormat, sambil memajukan kedokteran melalui penelitian dan pendidikan.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center">
            {aboutImage && (
              <Card className="overflow-hidden rounded-xl shadow-lg">
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  width={800}
                  height={600}
                  className="aspect-[4/3] object-cover"
                  data-ai-hint={aboutImage.imageHint}
                />
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
