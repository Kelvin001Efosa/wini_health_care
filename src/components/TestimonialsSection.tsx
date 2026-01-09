import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    quote: "The care and attention provided by Wini Health Care is exceptional. The team is professional, compassionate, and truly cares about well-being.",
    name: "Richmond Hill Family",
    title: "Care Recipient Family",
  },
  {
    quote: "Having trusted support with daily tasks has given back independence and confidence. The service is reliable and caring.",
    name: "Markham Resident",
    title: "Care Recipient",
  },
  {
    quote: "The respite support has been invaluable. Knowing loved ones are in good hands provides peace of mind and allows for better caregiving.",
    name: "Hamilton Community Member",
    title: "Family Caregiver",
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section ref={ref} className="py-24 px-6 bg-muted">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-foreground mb-4">What Our Families Say</h2>
          <p className="text-foreground text-body max-w-2xl mx-auto">
            Real stories from the people we're honored to serve.
          </p>
        </motion.div>

        <motion.div
          className="relative max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="bg-background border-border">
            <CardContent className="p-12">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <blockquote className="text-foreground text-body italic mb-8">
                  "{testimonials[currentIndex].quote}"
                </blockquote>
                <div className="text-center">
                  <p className="text-foreground font-semibold text-h4 mb-1">
                    {testimonials[currentIndex].name}
                  </p>
                  <p className="text-foreground text-ui">
                    {testimonials[currentIndex].title}
                  </p>
                </div>
              </motion.div>
            </CardContent>
          </Card>

          <div className="flex justify-center gap-4 mt-8">
            <Button
              onClick={prevTestimonial}
              variant="outline"
              size="icon"
              className="bg-background text-foreground border-border hover:bg-muted hover:text-foreground"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} strokeWidth={1.5} />
            </Button>
            <Button
              onClick={nextTestimonial}
              variant="outline"
              size="icon"
              className="bg-background text-foreground border-border hover:bg-muted hover:text-foreground"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} strokeWidth={1.5} />
            </Button>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-secondary' : 'bg-border'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
