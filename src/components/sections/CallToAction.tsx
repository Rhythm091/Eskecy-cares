import { ArrowRight, Heart, Users, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";

const CallToAction = () => {
  const actions = [
    {
      icon: Heart,
      title: "Donate", 
      description: "Every contribution directly helps rebuild homes and restore hope for families in need across Nepal.",
      action: "Make a Donation",
      link: "/get-involved", 
      color: "text-primary",
      highlight: true
    },
    {
      icon: Users,
      title: "Volunteer",
      description: "Join our team of dedicated volunteers making a direct, measurable impact in communities throughout Nepal.",
      action: "Start Volunteering",
      link: "/get-involved",
      color: "text-accent"
    },
    {
      icon: Mail,
      title: "Stay Updated",
      description: "Get regular updates on our rebuilding progress, transparency reports, and inspiring community stories.",
      action: "Subscribe Now",
      link: "#newsletter",
      color: "text-emerald-600"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/12 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/12 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Main CTA Header */}
        <div className="text-center mb-20">
          <h2 className="font-heading font-bold text-4xl md:text-6xl mb-8 text-foreground">
            Join Our <span className="text-primary">Mission</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-5xl mx-auto leading-relaxed">
            Nepal's rebuilding story is being written right now. 
            Your support—whether through donations, volunteering, or spreading awareness—
            directly transforms lives and restores communities.
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-3 gap-10 mb-20 max-w-7xl mx-auto">
          {actions.map((action, index) => (
            <Card 
              key={index}
              className={`professional-card hover:shadow-xl transition-all duration-500 group h-full border-0 ${
                action.highlight ? 'ring-2 ring-primary/20' : ''
              }`}
            >
              <CardContent className="p-10 text-center h-full flex flex-col">
                <div className="mb-8">
                  <div className={`w-20 h-20 mx-auto rounded-full ${
                    action.highlight ? 'bg-primary/15 border-2 border-primary/30' : 'bg-primary/10 border-2 border-primary/20'
                  } flex items-center justify-center group-hover:scale-110 transition-all duration-300`}>
                    <action.icon className={`h-10 w-10 ${action.color}`} />
                  </div>
                </div>
                
                <h3 className="font-heading font-bold text-2xl mb-6 text-foreground">
                  {action.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed text-lg flex-1 mb-8">
                  {action.description}
                </p>

                <Button 
                  className={`subtle-shadow hover:shadow-lg transition-all duration-300 group/btn font-semibold ${
                    action.highlight ? 'text-lg py-3' : ''
                  }`}
                  size={action.highlight ? 'lg' : 'default'}
                  asChild
                >
                  <Link to={action.link}>
                    {action.action}
                    <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Signup */}
        <Card className="professional-card max-w-4xl mx-auto mb-16 border-0" id="newsletter">
          <CardContent className="p-12 text-center">
            <div className="mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-3xl text-foreground mb-4">
                Stay Connected with Our Progress
              </h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Get monthly transparency reports, rebuilding updates, volunteer stories, and community impact metrics delivered to your inbox.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-6">
              <Input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-1 text-lg py-3 border-gray-300 focus:border-primary focus:ring-primary"
              />
              <Button className="subtle-shadow hover:shadow-lg transition-all duration-300 font-semibold" size="lg">
                Subscribe
              </Button>
            </div>
            
            <p className="text-sm text-muted-foreground">
              Join 2,500+ supporters • No spam • Unsubscribe anytime • 100% transparent
            </p>
          </CardContent>
        </Card>

        {/* Urgent Call to Action */}
        <div className="text-center">
          <div className="max-w-5xl mx-auto green-section rounded-2xl p-12 md:p-16">
            <h3 className="font-heading font-bold text-3xl md:text-5xl mb-8 text-foreground">
              Winter is Coming. Families Still Need <span className="text-primary">Shelter</span>.
            </h3>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-3xl mx-auto">
              While we celebrate our progress, 200+ families still lack proper housing. 
              Your action today provides immediate shelter, warmth, and hope for tomorrow.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg"
                className="text-xl px-10 py-5 subtle-shadow hover:shadow-xl transition-all duration-300 group font-bold"
                asChild
              >
                <Link to="/get-involved">
                  Emergency Donation
                  <Heart className="ml-3 h-6 w-6 group-hover:scale-110 transition-transform" />
                </Link>
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                className="text-xl px-10 py-5 border-2 border-primary hover:bg-primary hover:text-white transition-all duration-300 group font-semibold"
                asChild
              >
                <Link to="/contact">
                  Learn More
                  <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;