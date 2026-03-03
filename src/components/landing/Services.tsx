import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Stethoscope, HeartPulse, Bone, Microscope, Baby, Activity } from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: 'Medical Health Check Up',
    description: 'Comprehensive health screenings for preventive care and early diagnosis.',
  },
  {
    icon: HeartPulse,
    title: 'Electrophysiology',
    description: 'Advanced diagnosis and treatment of heart rhythm disorders.',
  },
  {
    icon: Bone,
    title: 'Orthopedic Care',
    description: 'Specialized treatment for bone, joint, and muscle conditions.',
  },
    {
    icon: Microscope,
    title: 'Lab Services',
    description: 'State-of-the-art laboratory for accurate and fast test results.',
  },
  {
    icon: Baby,
    title: 'Maternity Care',
    description: 'Compassionate care for mothers and newborns through all stages of pregnancy.',
  },
  {
    icon: Activity,
    title: 'Rehabilitation',
    description: 'Personalized therapy programs to help you regain function and mobility.',
  },
];

const Services = () => {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-primary">
              Our Core Services
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We offer a wide range of specialized medical services, delivered with expertise and compassion.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col items-center text-center p-6 transition-shadow duration-300 hover:shadow-lg">
                <CardHeader className="p-0">
                    <div className="bg-primary/10 rounded-full p-4 mb-4">
                        <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-2">
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
