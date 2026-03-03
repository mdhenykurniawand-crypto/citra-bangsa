import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

const newsItems = [
  {
    id: 'news-1',
    title: 'HealthReach Introduces New Robotic Surgery System',
    date: 'October 26, 2023',
    category: 'Technology',
  },
  {
    id: 'news-2',
    title: 'Community Health Fair: A Great Success',
    date: 'October 22, 2023',
    category: 'Community',
  },
  {
    id: 'news-3',
    title: 'Dr. Chen Publishes Groundbreaking Neurology Study',
    date: 'October 18, 2023',
    category: 'Research',
  },
];

const News = () => {
  return (
    <section id="news" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-primary">
              Latest News & Updates
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Stay informed with the latest happenings, research, and health tips from HealthReach.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
          {newsItems.map((item) => {
            const newsImage = PlaceHolderImages.find((img) => img.id === item.id);
            return (
              <Card key={item.id} className="overflow-hidden group">
                {newsImage && (
                  <div className="overflow-hidden">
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
                    Read More <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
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
