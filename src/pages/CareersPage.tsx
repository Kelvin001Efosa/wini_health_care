import { useEffect } from 'react';
import { Mail, Heart, Users, TrendingUp, Award } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Chatbot from '../components/Chatbot';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

const jobOpenings = [ 
  {
    title: 'Registered Nurse (RN)',
    location: 'Richmond Hill, ON',
    type: 'Full-Time',
    description: 'Provide professional nursing care to clients in their homes. Assess health conditions, administer medications, and coordinate with healthcare teams.',
  },
  {
    title: 'Personal Support Worker (PSW)',
    location: 'Markham, ON',
    type: 'Full-Time / Part-Time',
    description: 'Assist clients with daily living activities including bathing, dressing, meal preparation, and companionship.',
  },
  {
    title: 'Home Care Coordinator',
    location: 'Hamilton, ON',
    type: 'Full-Time',
    description: 'Coordinate care services, schedule caregivers, and ensure quality service delivery to clients and families.',
  },
  {
    title: 'Registered Practical Nurse (RPN)',
    location: 'Richmond Hill, ON',
    type: 'Full-Time',
    description: 'Deliver skilled nursing care, wound care, medication management, and health monitoring for home care clients.',
  },
  {
    title: 'Physiotherapist',
    location: 'Markham, ON',
    type: 'Contract',
    description: 'Provide in-home physiotherapy services to help clients recover mobility and manage chronic conditions.',
  },
  {
    title: 'Occupational Therapist',
    location: 'Hamilton, ON',
    type: 'Full-Time',
    description: 'Assess home environments and provide therapy to help clients maintain independence in daily activities.',
  },
  {
    title: 'Companion Caregiver',
    location: 'Richmond Hill, ON',
    type: 'Part-Time',
    description: 'Provide companionship, light housekeeping, and social engagement for seniors living independently.',
  },
  {
    title: 'Care Manager',
    location: 'Markham, ON',
    type: 'Full-Time',
    description: 'Oversee care plans, conduct client assessments, and ensure high-quality service standards across the team.',
  },
];

const benefits = [
  {
    icon: Heart,
    title: 'Competitive Compensation',
    description: 'Industry-leading wages with performance bonuses and benefits packages.',
  },
  {
    icon: Users,
    title: 'Professional Development',
    description: 'Ongoing training, certifications, and career advancement opportunities.',
  },
  {
    icon: TrendingUp,
    title: 'Flexible Scheduling',
    description: 'Work-life balance with flexible shifts that fit your lifestyle.',
  },
  {
    icon: Award,
    title: 'Supportive Environment',
    description: 'Join a team that values your contributions and supports your growth.',
  },
];

export default function CareersPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[500px] w-full overflow-hidden">
          <div className="absolute inset-0">
            <motion.img
              alt="healthcare professionals team"
              src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=1920&h=1080&fit=crop"
              className="w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-70" />
          </div>

          <div className="relative z-10 h-full flex items-center justify-center px-6">
            <motion.div
              className="text-center max-w-4xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h1 className="text-white mb-6">Join Our Team</h1>
              <p className="text-white text-body mb-8 max-w-2xl mx-auto">
                Make a difference in people's lives every day. Build a rewarding career with Wini Health Care and Assistance.
              </p>
              
              {/* Navigation Links */}
              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => window.location.href = '/contact'}
                  className="text-white text-ui font-normal hover:text-secondary transition-colors underline"
                >
                  Contact Us
                </button>
                <span className="text-white">•</span>
                <button
                  onClick={() => {
                    window.location.href = '/#community';
                  }}
                  className="text-white text-ui font-normal hover:text-secondary transition-colors underline"
                >
                  Community Impact
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Why Join Us */}
        <section className="py-24 px-6 bg-background">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-foreground mb-4">Why Work With Us</h2>
              <p className="text-foreground text-body max-w-2xl mx-auto">
                We invest in our team members because we know that great care starts with great caregivers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="h-full bg-background border-border hover:border-secondary transition-all duration-300">
                      <CardHeader className="text-center">
                        <div className="flex justify-center mb-4">
                          <Icon size={48} strokeWidth={1.5} className="text-secondary" />
                        </div>
                        <CardTitle className="text-h4 text-foreground mb-3">{benefit.title}</CardTitle>
                        <CardDescription className="text-foreground text-ui">
                          {benefit.description}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Job Openings */}
        <section className="py-24 px-6 bg-muted">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-foreground mb-4">Current Opportunities</h2>
              <p className="text-foreground text-body max-w-2xl mx-auto">
                Explore our open positions across Richmond Hill, Markham, and Hamilton.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {jobOpenings.map((job, index) => (
                <motion.div
                  key={job.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                >
                  <Card className="h-full bg-background border-border hover:border-secondary transition-all duration-300">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-3">
                        <CardTitle className="text-h3 text-foreground">{job.title}</CardTitle>
                        <span className="text-ui text-secondary font-semibold">{job.type}</span>
                      </div>
                      <p className="text-ui text-foreground font-semibold mb-3">{job.location}</p>
                      <CardDescription className="text-foreground text-ui mb-4">
                        {job.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button
                        onClick={() => window.location.href = 'mailto:careers@winihealthcare.com?subject=Application for ' + job.title}
                        className="w-full bg-secondary text-secondary-foreground font-normal hover:bg-secondary/90"
                      >
                        <Mail size={20} strokeWidth={1.5} className="mr-2" />
                        Apply Now
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Application CTA */}
        <section className="py-24 px-6 bg-background">
          <div className="max-w-[1200px] mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-foreground mb-6">Don't See Your Role?</h2>
              <p className="text-foreground text-body mb-8 max-w-2xl mx-auto">
                We're always looking for talented individuals to join our team. Send us your resume and let us know how you can contribute to our mission.
              </p>
              <Button
                onClick={() => window.location.href = 'mailto:careers@winihealthcare.com?subject=General Application'}
                className="bg-secondary text-secondary-foreground font-normal hover:bg-secondary/90 px-8 py-6 text-ui"
              >
                <Mail size={20} strokeWidth={1.5} className="mr-2" />
                Send General Application
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
      <Chatbot />
    </div>
  );
}
