import { Users, Target, Clock, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const teamMembers = [
    {
      name: "Sushant KC",
      role: "Founder & Lead",
      bio: "Nepali singer and compassionate leader driving the movement to rebuild Nepal.",
      image: "/api/placeholder/200/200"
    },
    {
      name: "Eskecy Core Team",
      role: "Operations Team",
      bio: "Dedicated volunteers coordinating relief efforts and community outreach.",
      image: "/api/placeholder/200/200"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-6xl mb-6 text-foreground">
            Our <span className="text-primary">Story</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Born from tragedy, driven by compassion. Eskecy Cares emerged from the ashes of 
            recent violent protests to rebuild not just structures, but hope itself.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass-card border-primary/20 hover:neon-glow transition-all duration-300">
              <CardContent className="p-8 text-center">
                <Target className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-heading font-bold text-xl mb-4 text-foreground">Mission</h3>
                <p className="text-muted-foreground">
                  To rebuild homes, community spaces, and restore hope in Nepal through 
                  compassionate community action and collective healing.
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass-card border-primary/20 hover:neon-glow transition-all duration-300">
              <CardContent className="p-8 text-center">
                <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-heading font-bold text-xl mb-4 text-foreground">Vision</h3>
                <p className="text-muted-foreground">
                  A Nepal where communities stand together in times of crisis, 
                  transforming pain into purpose and despair into determination.
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass-card border-primary/20 hover:neon-glow transition-all duration-300">
              <CardContent className="p-8 text-center">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-heading font-bold text-xl mb-4 text-foreground">Values</h3>
                <p className="text-muted-foreground">
                  Compassion, unity, transparency, and unwavering commitment to 
                  those who need our support the most.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6 text-foreground">
              Meet Our <span className="text-primary">Team</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The passionate individuals leading Nepal's rebuilding efforts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card key={index} className="glass-card border-primary/20 hover:neon-glow transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-primary/20 overflow-hidden bg-muted/20">
                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <Users className="h-16 w-16 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-2 text-foreground">{member.name}</h3>
                  <p className="text-primary font-medium mb-4">{member.role}</p>
                  <p className="text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6 text-foreground">
              Our <span className="text-primary">Journey</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  date: "July 2024",
                  title: "Crisis Response",
                  description: "Immediate mobilization following violent protests across Nepal."
                },
                {
                  date: "August 2024",
                  title: "Community Assessment",
                  description: "Comprehensive evaluation of damaged homes and community spaces."
                },
                {
                  date: "September 2024",
                  title: "Eskecy Cares Launch",
                  description: "Official launch of the movement with Sushant KC's leadership."
                },
                {
                  date: "October 2024",
                  title: "First Rebuilds",
                  description: "Completion of first wave of home and community space reconstructions."
                }
              ].map((milestone, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-4 h-4 bg-primary rounded-full mt-2 neon-glow"></div>
                  <div className="flex-1 pb-8 border-l border-border/50 pl-6 ml-2 last:border-l-0">
                    <div className="text-primary font-semibold text-sm mb-1">{milestone.date}</div>
                    <h3 className="font-heading font-bold text-lg text-foreground mb-2">{milestone.title}</h3>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;