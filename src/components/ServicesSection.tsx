import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Stethoscope, Users, Clock } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const services = [
  {
    icon: Heart,
    title: 'Personal Care',
    description: 'Compassionate assistance with daily activities, ensuring comfort and dignity in your own home.',
    link: '/contact?service=Personal Care',
  },
  {
    icon: Stethoscope,
    title: 'Home Nursing',
    description: 'Professional medical care delivered by experienced nurses in the familiar setting of your home.',
    link: '/contact?service=Home Nursing',
  },
  {
    icon: Users,
    title: 'Companionship',
    description: 'Meaningful social interaction and emotional support to enhance quality of life and reduce isolation.',
    link: '/contact?service=Companionship',
  },
  {
    icon: Clock,
    title: 'Respite Support',
    description: 'Temporary relief for family caregivers, providing peace of mind and quality care for your loved ones.',
    link: '/contact?service=Respite Support',
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" ref={ref} className="py-24 px-6 bg-muted">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-foreground mb-4">Our Services</h2>
          <p className="text-foreground text-body max-w-2xl mx-auto">
            Comprehensive care solutions tailored to your unique needs and preferences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card 
                  className="h-full bg-background border-border hover:border-secondary transition-all duration-300 cursor-pointer"
                  onClick={() => window.location.href = service.link}
                >
                  <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                      <Icon size={48} strokeWidth={1.5} className="text-secondary" />
                    </div>
                    <CardTitle className="text-h4 text-foreground mb-3">{service.title}</CardTitle>
                    <CardDescription className="text-foreground text-ui">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
