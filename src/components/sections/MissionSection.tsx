import { Heart, Users, Home, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const MissionSection = () => {
  const missions = [
    {
      icon: Target,
      title: "Mission",
      description: "Rebuild homes and community spaces damaged by recent violence, restoring safety and dignity to affected families across Nepal.",
      color: "text-primary"
    },
    {
      icon: Heart,
      title: "Vision", 
      description: "A Nepal where communities stand united in times of crisis, transforming pain into purpose and despair into determination.",
      color: "text-accent"
    },
    {
      icon: Users,
      title: "Immediate Actions",
      description: "Emergency relief, home reconstruction, community space rebuilding, and providing ongoing support to affected families.",
      color: "text-emerald-600"
    }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="font-heading font-bold text-4xl md:text-6xl mb-8 text-foreground">
            Our <span className="text-primary">Purpose</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Driven by compassion and united by purpose, we're rebuilding more than structures—
            we're restoring hope and healing communities across Nepal through transparent, community-driven action.
          </p>
        </div>

        {/* Mission Cards */}
        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto mb-20">
          {missions.map((mission, index) => (
            <Card 
              key={index}
              className="professional-card hover:shadow-lg transition-all duration-500 group border-0"
            >
              <CardContent className="p-10 text-center h-full flex flex-col">
                <div className="mb-8">
                  <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center group-hover:bg-primary/15 group-hover:scale-110 transition-all duration-300">
                    <mission.icon className={`h-10 w-10 ${mission.color}`} />
                  </div>
                </div>
                
                <h3 className="font-heading font-bold text-2xl mb-6 text-foreground">
                  {mission.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed text-lg flex-1">
                  {mission.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quote Section */}
        <div className="green-section rounded-2xl p-12 md:p-16 text-center max-w-6xl mx-auto">
          <blockquote className="text-2xl md:text-4xl font-heading font-bold text-foreground mb-8 leading-relaxed">
            "In the darkest moments, we find our brightest light. 
            Together, we are <span className="text-primary">rebuilding Nepal</span> 
            with love, hope, and unwavering determination."
          </blockquote>
          <cite className="text-lg text-primary font-semibold">
            — Sushant KC, Founder of Eskecy Cares
          </cite>
          
          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 pt-8 border-t border-primary/20">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground">Transparent</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">Community</div>
              <div className="text-sm text-muted-foreground">Driven</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">Registered</div>
              <div className="text-sm text-muted-foreground">NGO Status</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">Direct</div>
              <div className="text-sm text-muted-foreground">Impact</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;