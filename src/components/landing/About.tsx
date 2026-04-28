import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Welcome = () => {
  const headmasterImage = PlaceHolderImages.find((img) => img.id === 'headmaster');

  return (
    <section id="profil" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
              Sambutan Kepala Sekolah
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Selamat datang di Sekolah Cita Bangsa. Kami bangga menjadi lembaga pendidikan yang berdedikasi untuk mencetak generasi penerus yang tidak hanya unggul dalam akademis, tetapi juga memiliki karakter yang kuat dan kreatif.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Kami percaya setiap anak memiliki potensi unik. Misi kami adalah menyediakan lingkungan belajar yang mendukung, inovatif, dan inspiratif agar setiap siswa dapat berkembang secara maksimal. Mari bersama-sama kita wujudkan masa depan yang cerah untuk anak-anak kita.
            </p>
             <div className="space-y-2 pt-4">
              <h3 className="text-xl font-bold text-accent">Dra. Anindita Sari, M.Pd.</h3>
              <p className="text-muted-foreground">
                Kepala Sekolah Cita Bangsa
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center">
            {headmasterImage && (
              <Card className="overflow-hidden rounded-xl shadow-lg">
                <Image
                  src={headmasterImage.imageUrl}
                  alt={headmasterImage.description}
                  width={800}
                  height={900}
                  className="aspect-[4/5] object-cover"
                  data-ai-hint={headmasterImage.imageHint}
                />
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
