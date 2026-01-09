import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from '@/components/ui/navigation-menu';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  interface NavItem {
    label: string;
    id: string;
    isRoute: boolean;
  }

  const scrollToSection = (id: string): void => {
    const element = document.getElementById(id);
    if (!element) return;

    const offset = 80;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  };

  const handleNavigation = (item: NavItem): void => {
    setIsMobileMenuOpen(false);

    // Route-only pages
    if (item.isRoute) {
      navigate(`/${item.id}`);
      return;
    }

    // If NOT on home page → go home first
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: item.id } });
      return;
    }

    // Already on home → just scroll
    scrollToSection(item.id);
  };

  // Handle scroll after navigation to home
  useEffect(() => {
    if (location.state?.scrollTo) {
      setTimeout(() => {
        scrollToSection(location.state.scrollTo);
      }, 100);
    }
  }, [location]);

  const navItems = [
    { label: 'Home', id: 'hero', isRoute: false },
    { label: 'About', id: 'about', isRoute: false },
    { label: 'Services', id: 'services', isRoute: false },
    { label: 'Careers', id: 'careers', isRoute: true },
    { label: 'Community Impact', id: 'community', isRoute: false },
    { label: 'Contact', id: 'contact', isRoute: true },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-background ${
        isScrolled ? 'shadow-md h-16' : 'h-20'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate('/')}
          className="text-foreground font-bold text-xl hover:text-secondary transition-colors"
        >
          Wini Health Care
        </button>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList className="flex gap-8">
            {navItems.map((item) => (
              <NavigationMenuItem key={item.id}>
                <NavigationMenuLink asChild>
                  <button
                    onClick={() => handleNavigation(item)}
                    className="text-foreground text-ui font-normal hover:text-secondary transition-colors"
                  >
                    {item.label}
                  </button>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <Button
            onClick={() => navigate('/contact')}
            className="hidden lg:inline-flex bg-secondary text-secondary-foreground font-normal hover:bg-secondary/90"
          >
            Book a Consultation
          </Button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-foreground"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <nav className="max-w-[1200px] mx-auto px-6 py-6">
            <ul className="space-y-4">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavigation(item)}
                    className="text-foreground text-ui font-normal hover:text-secondary transition-colors block w-full text-left py-3"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li className="pt-4">
                <Button
                  onClick={() => {
                    navigate('/contact');
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full bg-secondary text-secondary-foreground font-normal hover:bg-secondary/90"
                >
                  Book a Consultation
                </Button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
