import { useState } from "react";
import { Home, Users, MapPin, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const ImpactSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const impactStories = [
    {
      title: "Rebuilding Lalitpur Community",
      location: "Lalitpur District",
      date: "October 2024",
      description: "50 families now have safe, secure homes thanks to our collective efforts. The rebuilt community center serves as a hub for healing, learning, and bringing neighbors together.",
      stats: { homes: 50, families: 50, volunteers: 120 },
      image: "/api/placeholder/600/400"
    },
    {
      title: "Bhaktapur Community Center",
      location: "Bhaktapur",
      date: "September 2024", 
      description: "A new community space providing hope and connection. The center hosts workshops, cultural events, and serves as a place where healing happens through togetherness.",
      stats: { capacity: 200, workshops: 15, events: 25 },
      image: "/api/placeholder/600/400"
    },
    {
      title: "Emergency Relief Success",
      location: "Multiple Districts",
      date: "August 2024",
      description: "Rapid response efforts provided essential supplies to over 500 families across affected regions during the critical early phase of our mission.",
      stats: { families: 500, supplies: "10 tons", volunteers: 200 },
      image: "/api/placeholder/600/400"
    }
  ];

  const overallStats = [
    { icon: Home, number: "127", label: "Homes Rebuilt", color: "text-primary" },
    { icon: Users, number: "500+", label: "Families Helped", color: "text-accent" },
    { icon: Users, number: "350+", label: "Active Volunteers", color: "text-emerald-600" },
    { icon: MapPin, number: "25", label: "Communities", color: "text-blue-600" }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % impactStories.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + impactStories.length) % impactStories.length);
  };

  return (
    <section className="py-24 section-gradient">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="font-heading font-bold text-4xl md:text-6xl mb-8 text-foreground">
            Measurable <span className="text-primary">Impact</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Every donation, every volunteer hour, every act of compassion creates tangible change. 
            See the real difference we're making in communities across Nepal through transparent action.
          </p>
        </div>

        {/* Overall Impact Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {overallStats.map((stat, index) => (
            <Card key={index} className="professional-card text-center hover:shadow-lg transition-all duration-300 border-0">
              <CardContent className="p-8">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <div className="text-4xl font-bold text-foreground mb-2">{stat.number}</div>
                <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Impact Stories Carousel */}
        <div className="relative max-w-6xl mx-auto">
          <Card className="professional-card overflow-hidden border-0">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 min-h-[500px]">
                {/* Image Section */}
                <div className="relative bg-gray-100 flex items-center justify-center border-b md:border-b-0 md:border-r border-gray-200">
                  <div className="text-center text-muted-foreground p-8">
                    <Home className="h-20 w-20 mx-auto mb-6 text-primary" />
                    <h4 className="text-2xl font-semibold text-foreground mb-2">Impact Story</h4>
                    <p className="text-lg text-muted-foreground">{impactStories[currentSlide].location}</p>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-12 flex flex-col justify-center bg-white">
                  <div className="mb-6">
                    <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
                      {impactStories[currentSlide].date}
                    </Badge>
                    <h3 className="font-heading font-bold text-3xl text-foreground mb-3">
                      {impactStories[currentSlide].title}
                    </h3>
                    <div className="flex items-center text-muted-foreground text-base mb-6">
                      <MapPin className="h-5 w-5 mr-2 text-primary" />
                      {impactStories[currentSlide].location}
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed text-lg mb-8">
                    {impactStories[currentSlide].description}
                  </p>

                  {/* Story Stats */}
                  <div className="grid grid-cols-3 gap-6 mb-8 p-6 bg-gray-50 rounded-xl">
                    {Object.entries(impactStories[currentSlide].stats).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-2xl font-bold text-primary">{value}</div>
                        <div className="text-xs text-muted-foreground font-medium capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Navigation */}
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-3">
                      {impactStories.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentSlide(index)}
                          className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            index === currentSlide ? "bg-primary shadow-lg" : "bg-gray-300"
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex space-x-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={prevSlide}
                        className="border-primary/20 hover:border-primary hover:bg-primary hover:text-white transition-all duration-300"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={nextSlide}
                        className="border-primary/20 hover:border-primary hover:bg-primary hover:text-white transition-all duration-300"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress Indicator */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-6 professional-card px-8 py-6 rounded-full border-0">
            <div className="flex items-center space-x-4">
              <div className="w-40 bg-gray-200 rounded-full h-3 overflow-hidden">
                <div 
                  className="green-gradient h-full transition-all duration-500"
                  style={{ width: "68%" }}
                ></div>
              </div>
              <span className="text-lg font-semibold text-foreground whitespace-nowrap">
                68% Complete
              </span>
            </div>
            <span className="text-sm text-muted-foreground font-medium">
              Initial rebuilding goals
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;