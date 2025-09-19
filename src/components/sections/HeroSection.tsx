import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/professional-hero-rebuild.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroImage}
          alt="Nepali community members and volunteers working together on rebuilding projects"
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/30 to-white/70"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Main Headline */}
          <h1 className="font-heading font-bold text-5xl md:text-7xl lg:text-8xl mb-8 text-foreground leading-tight">
            Together We <br />
            <span className="text-primary">
              Rebuild Nepal
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-xl md:text-2xl text-foreground/80 mb-12 max-w-4xl mx-auto leading-relaxed">
            A movement of <strong className="text-foreground">compassion</strong> by{" "}
            <strong className="text-primary bg-black px-1 rounded">
              Sushant KC
            </strong>{" "}
            and the Eskecy community,
            rebuilding homes, communities, and hope across Nepal.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button 
              size="lg" 
              className="text-lg px-8 py-4 subtle-shadow hover:shadow-lg transition-all duration-300 group font-semibold"
              asChild
            >
              <Link to="/get-involved">
                Donate Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>

            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-4 border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 group font-semibold"
              asChild
            >
              <Link to="/get-involved">
                Volunteer Today
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>

            <Button 
              size="lg" 
              variant="ghost"
              className="text-lg px-6 py-4 hover:bg-primary/10 transition-all duration-300 group text-foreground font-medium"
            >
              <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              Watch Our Story
            </Button>
          </div>

          {/* Impact Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { number: "500+", label: "Families Helped" },
              { number: "127", label: "Homes Rebuilt" },
              { number: "350+", label: "Volunteers" },
              { number: "25", label: "Communities" }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="professional-card p-6 mb-4 hover:shadow-lg transition-all duration-300">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-sm md:text-base text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-primary/60 rounded-full flex justify-center bg-white/80">
              <div className="w-1 h-3 bg-primary rounded-full mt-2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;