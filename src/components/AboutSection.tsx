import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" ref={ref} className="py-24 px-6 bg-background">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=600&fit=crop"
              alt="health care team meeting at home setting"
              className="w-full h-auto rounded-sm object-cover"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-foreground mb-6">Who We Are</h2>
            <p className="text-foreground text-body mb-6">
              At Wini Health Care and Assistance, we believe everyone deserves to live with dignity and independence in the comfort of their own home. Our mission is to empower individuals through compassionate, personalized care that's rooted in our community values.
            </p>
            <p className="text-foreground text-body mb-8">
              Serving Richmond Hill, Markham, and Hamilton, our team of dedicated professionals is committed to reliability and innovation. We provide comprehensive health and assistance services that make a real difference in people's lives across these communities.
            </p>
            <Button
              className="bg-secondary text-secondary-foreground font-normal hover:bg-secondary/90"
            >
              Learn More About Us
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
