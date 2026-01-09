import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function CommunitySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="community" ref={ref} className="py-24 px-6 bg-background scroll-mt-20">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-foreground mb-6">Rooted in Community</h2>
            <p className="text-foreground text-body mb-6">
              We're more than just a healthcare provider—we're your neighbors. Wini Health Care is deeply committed to Richmond Hill, Markham, and Hamilton, actively participating in local initiatives and supporting the well-being of everyone in these communities.
            </p>
            <p className="text-foreground text-body mb-6">
              Our caregivers live and work in your community, bringing local knowledge and genuine care to every interaction. We believe in building lasting relationships based on trust, respect, and shared values across all three service areas.
            </p>
            
            {/* Navigation Links */}
            <div className="flex flex-wrap gap-4 mb-6">
              <button
                onClick={() => window.location.href = '/careers'}
                className="text-secondary text-ui font-normal hover:underline transition-colors"
              >
                Join Our Team →
              </button>
              <button
                onClick={() => window.location.href = '/contact'}
                className="text-secondary text-ui font-normal hover:underline transition-colors"
              >
                Contact Us →
              </button>
            </div>
            <blockquote className="border-l-4 border-secondary pl-6 italic text-foreground text-body">
              "The care and dedication shown by the team has made a tremendous difference in our lives. We feel supported and valued every step of the way."
              <footer className="mt-2 text-ui text-foreground font-semibold">— Local Family</footer>
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img
              src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&h=600&fit=crop"
              alt="local community volunteering scene"
              className="w-full h-auto rounded-sm object-cover"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
