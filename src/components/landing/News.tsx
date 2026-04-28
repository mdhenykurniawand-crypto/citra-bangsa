import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

const newsItems = [
  {
    id: 'news-1',
    title: 'Siswa Cita Bangsa Raih Medali Emas di Olimpiade Sains Nasional',
    date: '26 Oktober 2023',
    category: 'Prestasi',
  },
  {
    id: 'news-2',
    title: 'Pentas Seni Tahunan Berlangsung Meriah dan Penuh Kreativitas',
    date: '22 Oktober 2023',
    category: 'Acara',
  },
  {
    id: 'news-3',
    title: 'Program Bakti Sosial: Menumbuhkan Empati dan Kepedulian Siswa',
    date: '18 Oktober 2023',
    category: 'Komunitas',
  },
];

const News = () => {
  return (
    <section id="berita" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-primary">
              Berita Terbaru
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Ikuti perkembangan, prestasi, dan kegiatan terbaru dari komunitas Sekolah Cita Bangsa.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
          {newsItems.map((item) => {
            const newsImage = PlaceHolderImages.find((img) => img.id === item.id);
            return (
              <Card key={item.id} className="overflow-hidden group">
                {newsImage && (
                  <div className="overflow-hidden rounded-t-lg">
                    <Image
                      src={newsImage.imageUrl}
                      alt={item.title}
                      width={600}
                      height={400}
                      className="aspect-video object-cover w-full transition-transform duration-300 group-hover:scale-110"
                      data-ai-hint={newsImage.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="flex justify-between items-center text-xs text-muted-foreground">
                    <span>{item.date}</span>
                    <Badge variant="secondary">{item.category}</Badge>
                  </div>
                  <CardTitle className="text-lg mt-2">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Link href="#" className="text-sm font-semibold text-primary flex items-center gap-1 group-hover:underline">
                    Baca Selengkapnya <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default News;
