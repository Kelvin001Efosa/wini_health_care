import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const handleNavigation = (sectionId: string, isRoute: boolean = false) => {
    if (isRoute) {
      window.location.href = `/${sectionId}`;
    } else if (window.location.pathname === '/') {
      const element = document.getElementById(sectionId);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({ top: offsetPosition, behavior: 'auto' });
      }
    } else {
      window.location.href = `/#${sectionId}`;
    }
  };

  return (
    <footer className="bg-muted py-16 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-foreground mb-4">About Wini</h3>
            <p className="text-foreground text-ui mb-4">
              Compassionate care rooted in community values, empowering independence through personalized health and assistance services in Richmond Hill, Markham, and Hamilton.
            </p>
            <button
              onClick={() => handleNavigation('about')}
              className="text-secondary text-ui font-normal hover:underline cursor-pointer"
            >
              Learn More
            </button>
          </div>

          <div>
            <h3 className="text-foreground mb-4">Services</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => handleNavigation('services')}
                  className="text-foreground text-ui hover:text-secondary transition-colors cursor-pointer"
                >
                  Personal Care
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('services')}
                  className="text-foreground text-ui hover:text-secondary transition-colors cursor-pointer"
                >
                  Home Nursing
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('services')}
                  className="text-foreground text-ui hover:text-secondary transition-colors cursor-pointer"
                >
                  Companionship
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('services')}
                  className="text-foreground text-ui hover:text-secondary transition-colors cursor-pointer"
                >
                  Respite Support
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-foreground mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => handleNavigation('careers', true)}
                  className="text-foreground text-ui hover:text-secondary transition-colors cursor-pointer"
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('community')}
                  className="text-foreground text-ui hover:text-secondary transition-colors cursor-pointer"
                >
                  Community Impact
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('contact', true)}
                  className="text-foreground text-ui hover:text-secondary transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => window.location.href = '/privacy-policy'}
                  className="text-foreground text-ui hover:text-secondary transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-foreground mb-4">Stay Connected</h3>
            <p className="text-foreground text-ui mb-4">
              Subscribe to our newsletter for health tips and updates.
            </p>
            <div className="flex gap-4 mb-6">
              <a
                href="#"
                className="text-foreground hover:text-secondary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="text-foreground hover:text-secondary transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={24} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="text-foreground hover:text-secondary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="text-foreground hover:text-secondary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} strokeWidth={1.5} />
              </a>
            </div>
            <a
              href="mailto:info@winihealthcare.com"
              className="text-foreground text-ui hover:text-secondary transition-colors flex items-center gap-2"
            >
              <Mail size={20} strokeWidth={1.5} />
              info@winihealthcare.com
            </a>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center">
          <p className="text-foreground text-ui">
            © {new Date().getFullYear()} Wini Health Care and Assistance. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
