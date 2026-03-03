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
              About HealthReach
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              HealthReach Hospital is dedicated to providing compassionate, high-quality healthcare. Our mission is to promote wellness, restore health, and provide excellent patient care through innovation and a commitment to our community.
            </p>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-accent">Our Vision</h3>
              <p className="text-muted-foreground">
                To be a leading healthcare institution recognized for excellence in patient care, medical research, and community service.
              </p>
            </div>
             <div className="space-y-2">
              <h3 className="text-xl font-bold text-accent">Our Mission</h3>
              <p className="text-muted-foreground">
                To deliver patient-centered healthcare with compassion and respect, while advancing medicine through research and education.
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
