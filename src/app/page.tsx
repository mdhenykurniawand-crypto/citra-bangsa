import About from '@/components/landing/About';
import AiPatientQuery from '@/components/landing/AiPatientQuery';
import Doctors from '@/components/landing/Doctors';
import Footer from '@/components/landing/Footer';
import Header from '@/components/landing/Header';
import Hero from '@/components/landing/Hero';
import News from '@/components/landing/News';
import Newsletter from '@/components/landing/Newsletter';
import PatientResources from '@/components/landing/PatientResources';
import Services from '@/components/landing/Services';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Doctors />
        <News />
        <PatientResources />
        <AiPatientQuery />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
