import Welcome from '@/components/landing/About';
import Teachers from '@/components/landing/Doctors';
import Footer from '@/components/landing/Footer';
import Header from '@/components/landing/Header';
import Hero from '@/components/landing/Hero';
import News from '@/components/landing/News';
import Contact from '@/components/landing/Newsletter';
import Facilities from '@/components/landing/PatientResources';
import Programs from '@/components/landing/Services';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Welcome />
        <Programs />
        <Facilities />
        <News />
        <Teachers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
