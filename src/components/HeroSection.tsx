import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'auto',
      });
    }
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <motion.img
          alt="caregiver assisting senior at home"
          src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=1920&h=1080&fit=crop"
          className="w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-100" />
      </div>

      <div className="relative z-10 h-full flex items-center justify-center px-6">
        <motion.div
          className="text-center max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h1 className="text-white mb-6">
            Compassionate Care, Right in Your Community.
          </h1>
          <p className="text-white text-body mb-8 max-w-2xl mx-auto">
            Empowering independence through personalized in-home health and assistance.
          </p>
          <Button
            onClick={scrollToContact}
            className="bg-secondary text-secondary-foreground font-normal hover:bg-secondary/90 px-8 py-6 text-ui"
          >
            Get Started
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
