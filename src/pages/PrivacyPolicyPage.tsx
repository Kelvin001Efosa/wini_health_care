import { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 px-6 bg-gradient-to-br from-primary to-secondary">
          <div className="max-w-[1200px] mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-white mb-6">Privacy Policy</h1>
              <p className="text-white text-body mb-8 max-w-2xl mx-auto">
                Your privacy is important to us. This policy outlines how we collect, use, and protect your information.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Policy Content */}
        <section className="py-24 px-6 bg-background">
          <div className="max-w-[900px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-12"
            >
              <div>
                <h2 className="text-foreground mb-4">1. Information We Collect</h2>
                <p className="text-foreground text-body mb-4">
                  We collect information that you provide directly to us, including:
                </p>
                <ul className="list-disc pl-8 text-foreground text-body space-y-2">
                  <li>Personal identification information (name, email address, phone number, address)</li>
                  <li>Health information necessary to provide care services</li>
                  <li>Emergency contact information</li>
                  <li>Payment and billing information</li>
                  <li>Communication preferences</li>
                </ul>
              </div>

              <div>
                <h2 className="text-foreground mb-4">2. How We Use Your Information</h2>
                <p className="text-foreground text-body mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc pl-8 text-foreground text-body space-y-2">
                  <li>Provide, maintain, and improve our healthcare services</li>
                  <li>Schedule and coordinate care appointments</li>
                  <li>Communicate with you about services, updates, and support</li>
                  <li>Process payments and maintain billing records</li>
                  <li>Comply with legal obligations and healthcare regulations</li>
                  <li>Ensure the safety and quality of care provided</li>
                </ul>
              </div>

              <div>
                <h2 className="text-foreground mb-4">3. Information Sharing and Disclosure</h2>
                <p className="text-foreground text-body mb-4">
                  We do not sell your personal information. We may share your information only in the following circumstances:
                </p>
                <ul className="list-disc pl-8 text-foreground text-body space-y-2">
                  <li>With healthcare professionals involved in your care</li>
                  <li>With your explicit consent</li>
                  <li>To comply with legal obligations or court orders</li>
                  <li>To protect the rights, property, or safety of Wini Health Care, our clients, or others</li>
                  <li>With service providers who assist in our operations (under strict confidentiality agreements)</li>
                </ul>
              </div>

              <div>
                <h2 className="text-foreground mb-4">4. Data Security</h2>
                <p className="text-foreground text-body mb-4">
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
                </p>
                <ul className="list-disc pl-8 text-foreground text-body space-y-2">
                  <li>Encryption of sensitive data in transit and at rest</li>
                  <li>Regular security assessments and updates</li>
                  <li>Restricted access to personal information on a need-to-know basis</li>
                  <li>Staff training on privacy and security practices</li>
                  <li>Secure storage of physical and electronic records</li>
                </ul>
              </div>

              <div>
                <h2 className="text-foreground mb-4">5. Your Rights and Choices</h2>
                <p className="text-foreground text-body mb-4">
                  You have the right to:
                </p>
                <ul className="list-disc pl-8 text-foreground text-body space-y-2">
                  <li>Access and review your personal information</li>
                  <li>Request corrections to inaccurate or incomplete information</li>
                  <li>Request deletion of your information (subject to legal and regulatory requirements)</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Withdraw consent for certain uses of your information</li>
                  <li>File a complaint with relevant privacy authorities</li>
                </ul>
              </div>

              <div>
                <h2 className="text-foreground mb-4">6. Health Information Privacy</h2>
                <p className="text-foreground text-body mb-4">
                  We comply with all applicable healthcare privacy laws, including the Personal Health Information Protection Act (PHIPA) in Ontario. Your health information is treated with the highest level of confidentiality and is only accessed by authorized healthcare professionals involved in your care.
                </p>
              </div>

              <div>
                <h2 className="text-foreground mb-4">7. Retention of Information</h2>
                <p className="text-foreground text-body mb-4">
                  We retain your personal and health information for as long as necessary to provide services and comply with legal and regulatory requirements. Healthcare records are maintained according to professional standards and legal obligations, typically for a minimum of 10 years after the last service date.
                </p>
              </div>

              <div>
                <h2 className="text-foreground mb-4">8. Children's Privacy</h2>
                <p className="text-foreground text-body mb-4">
                  Our services are not directed to individuals under the age of 18, except when providing care to minors with parental or guardian consent. We do not knowingly collect personal information from children without appropriate consent.
                </p>
              </div>

              <div>
                <h2 className="text-foreground mb-4">9. Changes to This Policy</h2>
                <p className="text-foreground text-body mb-4">
                  We may update this privacy policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any material changes by posting the updated policy on our website and updating the "Last Updated" date below.
                </p>
              </div>

              <div>
                <h2 className="text-foreground mb-4">10. Contact Us</h2>
                <p className="text-foreground text-body mb-4">
                  If you have questions or concerns about this privacy policy or our privacy practices, please contact us:
                </p>
                <div className="bg-muted p-6 rounded-md">
                  <p className="text-foreground text-body">
                    <strong>Wini Health Care and Assistance</strong><br />
                    Email: <a href="mailto:privacy@winihealthcare.com" className="text-secondary hover:underline">privacy@winihealthcare.com</a><br />
                    Phone: <a href="tel:+14165551234" className="text-secondary hover:underline">(416) 555-1234</a><br />
                    Service Areas: Richmond Hill, Markham, Hamilton, ON
                  </p>
                </div>
              </div>

              <div className="border-t border-border pt-8">
                <p className="text-ui text-foreground text-center">
                  <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
