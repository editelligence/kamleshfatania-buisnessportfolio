import { MaterialButton } from "@/components/ui/material-button";
import { Linkedin, Twitter, Mail, Phone, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-border">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <h3 className="material-headline-6 text-primary mb-4">Alex Thompson</h3>
              <p className="material-body-2 text-muted-foreground mb-6 max-w-md">
                Strategic business consultant specializing in digital transformation, 
                organizational development, and executive leadership. Driving meaningful 
                change for organizations worldwide.
              </p>
              <div className="flex space-x-3">
                <MaterialButton variant="ghost" size="icon" asChild>
                  <a href="mailto:alex.thompson@consulting.com" className="hover:text-primary">
                    <Mail className="h-5 w-5" />
                  </a>
                </MaterialButton>
                <MaterialButton variant="ghost" size="icon" asChild>
                  <a href="https://linkedin.com/in/alexthompson" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </MaterialButton>
                <MaterialButton variant="ghost" size="icon" asChild>
                  <a href="https://twitter.com/alexthompson" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                    <Twitter className="h-5 w-5" />
                  </a>
                </MaterialButton>
                <MaterialButton variant="ghost" size="icon" asChild>
                  <a href="tel:+15551234567" className="hover:text-primary">
                    <Phone className="h-5 w-5" />
                  </a>
                </MaterialButton>
              </div>
            </div>

            {/* Services Column */}
            <div>
              <h4 className="material-headline-6 text-foreground mb-4">Services</h4>
              <ul className="space-y-2">
                {[
                  'Strategic Planning',
                  'Digital Transformation',
                  'Executive Coaching',
                  'Process Optimization',
                  'Innovation Consulting'
                ].map((service) => (
                  <li key={service}>
                    <span className="material-body-2 text-muted-foreground hover:text-foreground material-transition cursor-pointer">
                      {service}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links Column */}
            <div>
              <h4 className="material-headline-6 text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {[
                  { label: 'About', id: 'about' },
                  { label: 'Portfolio', id: 'portfolio' },
                  { label: 'Contact', id: 'contact' },
                  { label: 'Case Studies', id: 'portfolio' },
                  { label: 'Schedule Meeting', id: 'contact' }
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => {
                        const element = document.getElementById(link.id);
                        element?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="material-body-2 text-muted-foreground hover:text-foreground material-transition text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border">
            <div className="flex items-center space-x-6 mb-4 md:mb-0">
              <p className="material-body-2 text-muted-foreground">
                © {currentYear} Alex Thompson Consulting. All rights reserved.
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              <span className="material-body-2 text-muted-foreground">
                Available for new projects
              </span>
              <MaterialButton
                variant="ghost"
                size="icon"
                onClick={scrollToTop}
                className="hover:text-primary"
              >
                <ArrowUp className="h-5 w-5" />
              </MaterialButton>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;