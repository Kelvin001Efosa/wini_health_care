import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Chatbot from '../components/Chatbot';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

const services = [
  'Personal Care',
  'Home Nursing',
  'Companionship',
  'Respite Support',
  'Other',
];

const locations = [
  'Richmond Hill',
  'Markham',
  'Hamilton',
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    service: searchParams.get('service') || '',
    message: '',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = `Service Inquiry: ${formData.service || 'General'}`;
    const body = `
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Address: ${formData.address}
City: ${formData.city}
Service Requested: ${formData.service}

Message:
${formData.message}
    `.trim();

    window.location.href = `mailto:info@winihealthcare.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[500px] w-full overflow-hidden">
          <div className="absolute inset-0">
            <motion.img
              alt="healthcare professional consulting with patient"
              src="https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=1920&h=1080&fit=crop"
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
              <h1 className="text-white mb-6">Get in Touch</h1>
              <p className="text-white text-body mb-8 max-w-2xl mx-auto">
                We're here to answer your questions and help you find the right care solution for you or your loved ones.
              </p>
              
              {/* Navigation Links */}
              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => window.location.href = '/careers'}
                  className="text-white text-ui font-normal hover:text-secondary transition-colors underline"
                >
                  Careers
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

        {/* Contact Form & Info */}
        <section className="py-24 px-6 bg-background">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Information */}
              <motion.div
                className="lg:col-span-1"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-foreground mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <Card className="bg-muted border-border">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Mail size={24} strokeWidth={1.5} className="text-secondary mt-1" />
                        <div>
                          <h3 className="text-h4 text-foreground mb-2">Email</h3>
                          <a href="mailto:info@winihealthcare.com" className="text-ui text-secondary hover:underline">
                            info@winihealthcare.com
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted border-border">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Phone size={24} strokeWidth={1.5} className="text-secondary mt-1" />
                        <div>
                          <h3 className="text-h4 text-foreground mb-2">Phone</h3>
                          <a href="tel:+14165551234" className="text-ui text-secondary hover:underline">
                            (416) 555-1234
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted border-border">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <MapPin size={24} strokeWidth={1.5} className="text-secondary mt-1" />
                        <div>
                          <h3 className="text-h4 text-foreground mb-2">Service Areas</h3>
                          <ul className="text-ui text-foreground space-y-1">
                            <li>Richmond Hill, ON</li>
                            <li>Markham, ON</li>
                            <li>Hamilton, ON</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-8">
                  <h3 className="text-h4 text-foreground mb-4">Office Hours</h3>
                  <p className="text-ui text-foreground">
                    Monday - Friday: 8:00 AM - 6:00 PM<br />
                    Saturday: 9:00 AM - 4:00 PM<br />
                    Sunday: Closed<br />
                    <span className="text-secondary font-semibold">For emergencies, call 911</span>
                  </p>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                className="lg:col-span-2"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Card className="bg-muted border-border">
                  <CardHeader>
                    <CardTitle className="text-h2 text-foreground">Send Us a Message</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-ui font-semibold text-foreground mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                            placeholder="John Doe"
                          />
                        </div>

                        <div>
                          <label htmlFor="email" className="block text-ui font-semibold text-foreground mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                            placeholder="john@example.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="phone" className="block text-ui font-semibold text-foreground mb-2">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                            placeholder="(416) 555-1234"
                          />
                        </div>

                        <div>
                          <label htmlFor="city" className="block text-ui font-semibold text-foreground mb-2">
                            City *
                          </label>
                          <select
                            id="city"
                            name="city"
                            required
                            value={formData.city}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                          >
                            <option value="">Select your city</option>
                            {locations.map((location) => (
                              <option key={location} value={location}>
                                {location}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="address" className="block text-ui font-semibold text-foreground mb-2">
                          Address *
                        </label>
                        <input
                          type="text"
                          id="address"
                          name="address"
                          required
                          value={formData.address}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                          placeholder="123 Main Street"
                        />
                      </div>

                      <div>
                        <label htmlFor="service" className="block text-ui font-semibold text-foreground mb-2">
                          Service Needed *
                        </label>
                        <select
                          id="service"
                          name="service"
                          required
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                        >
                          <option value="">Select a service</option>
                          {services.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-ui font-semibold text-foreground mb-2">
                          Additional Details *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          value={formData.message}
                          onChange={handleChange}
                          rows={6}
                          className="w-full px-4 py-3 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-secondary resize-none"
                          placeholder="Please provide details about your care needs, preferred schedule, any specific requirements, or questions you may have..."
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-secondary text-secondary-foreground font-normal hover:bg-secondary/90 py-6 text-ui"
                      >
                        <Send size={20} strokeWidth={1.5} className="mr-2" />
                        Send Message
                      </Button>

                      <p className="text-ui text-foreground text-center">
                        By submitting this form, you agree to be contacted by Wini Health Care regarding your inquiry.
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Quick Service Links */}
        <section className="py-24 px-6 bg-muted">
          <div className="max-w-[1200px] mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-foreground mb-6">Need Immediate Assistance?</h2>
              <p className="text-foreground text-body mb-8 max-w-2xl mx-auto">
                For urgent care needs or emergency support, please call us directly at <a href="tel:+14165551234" className="text-secondary font-semibold hover:underline">(416) 555-1234</a>
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button
                  onClick={() => window.location.href = '/contact?service=Personal Care'}
                  variant="outline"
                  className="bg-background text-foreground border-border hover:bg-muted hover:text-foreground"
                >
                  Request Personal Care
                </Button>
                <Button
                  onClick={() => window.location.href = '/contact?service=Home Nursing'}
                  variant="outline"
                  className="bg-background text-foreground border-border hover:bg-muted hover:text-foreground"
                >
                  Request Home Nursing
                </Button>
                <Button
                  onClick={() => window.location.href = '/contact?service=Companionship'}
                  variant="outline"
                  className="bg-background text-foreground border-border hover:bg-muted hover:text-foreground"
                >
                  Request Companionship
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
      <Chatbot />
    </div>
  );
}
