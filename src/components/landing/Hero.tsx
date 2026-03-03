import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Hero = () => {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <section id="home" className="relative h-[80vh] min-h-[500px] w-full flex items-center justify-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/30" />
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center space-y-6">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          Your Health, Our Commitment
        </h1>
        <p className="max-w-[700px] mx-auto text-lg md:text-xl text-gray-200">
          Experience world-class healthcare with a compassionate touch. We are here for you and your family, every step of the way.
        </p>
        <div>
          <Button size="lg" className="h-12 px-8 text-base">
            Book an Appointment
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
