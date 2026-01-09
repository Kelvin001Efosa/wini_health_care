import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';

export default function ContactCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" ref={ref} className="py-24 px-6 bg-gradient-to-br from-primary to-secondary">
      <motion.div
        className="max-w-[1200px] mx-auto text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-white mb-6">Ready to Begin?</h2>
        <p className="text-white text-body mb-8 max-w-2xl mx-auto">
          Take the first step toward compassionate, personalized care. Our team is here to answer your questions and help you find the right support for you or your loved ones.
        </p>
          <Button
            onClick={() => window.location.href = '/contact'}
            className="bg-background text-foreground font-normal hover:bg-background/90 px-8 py-6 text-ui"
          >
            Contact Us
          </Button>
      </motion.div>
    </section>
  );
}
