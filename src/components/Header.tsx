import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Us" },
    { path: "/get-involved", label: "Donate" },
    { path: "/get-involved", label: "Get Involved" },
    { path: "/updates", label: "Projects & Impact" },
    { path: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border subtle-shadow">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img
              src="/eskecy-cares.png"          // no need to prefix with “public”
              alt="Eskecy Cares Logo"
              className="h-20 w-auto rounded-lg"
            />
            <div>
              <h1 className="font-heading font-bold text-2xl text-foreground">
                Eskecy <span className="text-primary">Cares</span>
              </h1>
              <p className="text-xs text-muted-foreground font-medium">
                Together We Rebuild Nepal
              </p>
            </div>
          </Link>


          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.slice(0, 5).map((item) => (
              <Link
                key={`${item.path}-${item.label}`}
                to={item.path}
                className={`font-medium transition-all duration-300 hover:text-primary relative ${
                  isActive(item.path)
                    ? "text-primary"
                    : "text-foreground/80 hover:text-foreground"
                } after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary after:scale-x-0 after:origin-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-left`}
              >
                {item.label}
              </Link>
            ))}
            <Button 
              className="subtle-shadow hover:shadow-lg transition-all duration-300 font-semibold" 
              asChild
            >
              <Link to="/get-involved">Donate Now</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden hover:bg-primary/10"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="mt-4 md:hidden border-t border-border pt-4">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={`${item.path}-${item.label}-mobile`}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`font-medium transition-all duration-300 hover:text-primary ${
                    isActive(item.path)
                      ? "text-primary"
                      : "text-foreground/80"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Button 
                className="subtle-shadow hover:shadow-lg transition-all duration-300 font-semibold w-fit" 
                asChild
              >
                <Link to="/get-involved" onClick={() => setIsOpen(false)}>
                  Donate Now
                </Link>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;