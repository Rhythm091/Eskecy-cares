import { Calendar, MapPin, Users, Home } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const Updates = () => {
  const updates = [
    {
      id: 1,
      title: "50 Homes Rebuilt in Lalitpur District",
      date: "October 15, 2024",
      location: "Lalitpur",
      category: "Reconstruction",
      content: "Thanks to our incredible volunteers and donors, we've successfully rebuilt 50 homes in the Lalitpur district. Each family now has a safe, secure place to call home again.",
      image: "/api/placeholder/600/400",
      stats: { families: 50, volunteers: 120, duration: "3 weeks" }
    },
    {
      id: 2,
      title: "Community Center Opens in Bhaktapur",
      date: "October 8, 2024",
      location: "Bhaktapur",
      category: "Community",
      content: "A new community center has opened its doors, providing a space for healing, learning, and bringing people together. The center will host workshops, meetings, and cultural events.",
      image: "/api/placeholder/600/400",
      stats: { capacity: 200, workshops: 15, events: "Weekly" }
    },
    {
      id: 3,
      title: "Sushant KC Visits Rebuilt Communities",
      date: "September 28, 2024",
      location: "Kathmandu Valley",
      category: "Leadership",
      content: "Sushant KC visited communities across the Kathmandu Valley to meet with families who have benefited from Eskecy Cares. The visits highlighted the human impact of our collective efforts.",
      image: "/api/placeholder/600/400",
      stats: { families: 75, volunteers: 45, locations: 8 }
    },
    {
      id: 4,
      title: "Emergency Relief Distribution Complete",
      date: "September 15, 2024",
      location: "Multiple Districts",
      category: "Relief",
      content: "Our emergency relief phase has concluded successfully, having distributed essential supplies to over 500 families across affected districts. Now we focus on long-term rebuilding.",
      image: "/api/placeholder/600/400",
      stats: { families: 500, supplies: "10 tons", volunteers: 200 }
    }
  ];

  const impactStats = [
    { label: "Homes Rebuilt", value: "127", icon: Home },
    { label: "Families Helped", value: "500+", icon: Users },
    { label: "Volunteers", value: "350+", icon: Users },
    { label: "Communities", value: "25", icon: MapPin }
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      "Reconstruction": "bg-primary/10 text-primary border-primary/20",
      "Community": "bg-accent/10 text-accent border-accent/20",
      "Leadership": "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
      "Relief": "bg-blue-500/10 text-blue-500 border-blue-500/20"
    };
    return colors[category as keyof typeof colors] || "bg-muted/10 text-muted-foreground border-muted/20";
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-6xl mb-6 text-foreground">
            Latest <span className="text-primary">Updates</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Stay informed about our ongoing efforts to rebuild Nepal. 
            See the real impact your support is making in communities across the country.
          </p>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4 text-foreground">
              Our <span className="text-primary">Impact</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Real numbers from our rebuilding efforts
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {impactStats.map((stat, index) => (
              <Card key={index} className="glass-card border-primary/20 text-center hover:neon-glow transition-all duration-300">
                <CardContent className="p-6">
                  <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Updates Feed */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {updates.map((update) => (
                <Card key={update.id} className="glass-card border-primary/20 hover:neon-glow transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <Badge className={getCategoryColor(update.category)}>
                            {update.category}
                          </Badge>
                          <div className="flex items-center text-muted-foreground text-sm">
                            <Calendar className="h-4 w-4 mr-1" />
                            {update.date}
                          </div>
                          <div className="flex items-center text-muted-foreground text-sm">
                            <MapPin className="h-4 w-4 mr-1" />
                            {update.location}
                          </div>
                        </div>
                        <CardTitle className="font-heading text-xl md:text-2xl text-foreground">
                          {update.title}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="md:col-span-2">
                        <p className="text-muted-foreground leading-relaxed mb-6">
                          {update.content}
                        </p>
                        
                        <div className="grid grid-cols-3 gap-4">
                          {Object.entries(update.stats).map(([key, value]) => (
                            <div key={key} className="text-center">
                              <div className="text-lg font-semibold text-primary">{value}</div>
                              <div className="text-sm text-muted-foreground capitalize">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="md:col-span-1">
                        <div className="aspect-video bg-muted/20 rounded-lg border border-border/50 flex items-center justify-center">
                          <div className="text-center text-muted-foreground">
                            <Home className="h-8 w-8 mx-auto mb-2" />
                            <p className="text-sm">Update Photo</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary/20 hover:border-primary hover:neon-glow transition-all duration-300"
              >
                Load More Updates
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6 text-foreground">
              Stay <span className="text-primary">Connected</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Get the latest updates delivered directly to your inbox. 
              Be the first to know about our rebuilding progress.
            </p>
            <div className="flex gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-background/50 border border-border/50 focus:border-primary focus:outline-none text-foreground"
              />
              <Button className="neon-glow hover:neon-glow-strong transition-all duration-300">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Updates;