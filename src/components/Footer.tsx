import { Link } from "react-router-dom";
import { Heart, Facebook, Instagram, Youtube, Music, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background mt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Mission */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/20 border border-primary/30">
                <Heart className="h-7 w-7 text-primary fill-current" />
              </div>
              <div>
                <h2 className="font-heading font-bold text-2xl text-background">
                  Eskecy <span className="text-primary">Cares</span>
                </h2>
                <p className="text-sm text-background/80">Together We Rebuild Nepal</p>
              </div>
            </Link>
            <p className="text-background/80 leading-relaxed mb-6 max-w-md">
              A compassion-driven humanitarian initiative led by Sushant KC and the Eskecy community, 
              dedicated to rebuilding homes, community spaces, and livelihoods in Nepal.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3 text-background/80">
                <Mail className="h-4 w-4 text-primary" />
                <span>info@eskecycares.org</span>
              </div>
              <div className="flex items-center space-x-3 text-background/80">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Kathmandu, Nepal</span>
              </div>
              <div className="flex items-center space-x-3 text-background/80">
                <Phone className="h-4 w-4 text-primary" />
                <span>+977-XXX-XXXX</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="p-2 rounded-lg bg-background/10 hover:bg-primary/20 hover:text-primary transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="p-2 rounded-lg bg-background/10 hover:bg-primary/20 hover:text-primary transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="p-2 rounded-lg bg-background/10 hover:bg-primary/20 hover:text-primary transition-all duration-300"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="p-2 rounded-lg bg-background/10 hover:bg-primary/20 hover:text-primary transition-all duration-300"
                aria-label="TikTok"
              >
                <Music className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-background text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-background/80 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/get-involved" className="text-background/80 hover:text-primary transition-colors">
                  Donate
                </Link>
              </li>
              <li>
                <Link to="/get-involved" className="text-background/80 hover:text-primary transition-colors">
                  Volunteer
                </Link>
              </li>
              <li>
                <Link to="/updates" className="text-background/80 hover:text-primary transition-colors">
                  Projects & Impact
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-background/80 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-heading font-semibold text-background text-lg mb-6">Support Us</h3>
            <div className="space-y-4">
              <p className="text-background/80 text-sm leading-relaxed">
                Your support helps us rebuild communities and restore hope across Nepal.
              </p>
              <div className="space-y-2">
                <div className="text-sm text-background/60">Donation Methods:</div>
                <div className="text-sm text-background/80">
                  eSewa • Khalti • Fonepay<br />
                  PayPal • Bank Transfer
                </div>
              </div>
              <div className="text-xs text-background/60 border-t border-background/20 pt-4">
                Registered NGO • Tax ID: XXXXX<br />
                All donations are transparently tracked
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-background/60">
          <p>&copy; 2024 Eskecy Cares. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Transparency Report</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;