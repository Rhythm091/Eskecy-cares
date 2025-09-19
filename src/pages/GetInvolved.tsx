import { useState } from "react";
import { Heart, Users, CreditCard, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

const GetInvolved = () => {
  const [volunteerForm, setVolunteerForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    skills: "",
    availability: ""
  });

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for volunteering! We'll be in touch soon.");
    setVolunteerForm({
      name: "",
      email: "",
      phone: "",
      location: "",
      skills: "",
      availability: ""
    });
  };

  const donationOptions = [
    { amount: 500, description: "Provides basic supplies for one family" },
    { amount: 1000, description: "Funds community space repairs" },
    { amount: 2500, description: "Rebuilds a small home" },
    { amount: 5000, description: "Major community infrastructure" }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-6xl mb-6 text-foreground">
            Join the <span className="text-primary">Movement</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Every helping hand matters. Whether through volunteering, donating, or spreading awareness, 
            you can be part of Nepal's rebuilding story.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="volunteer" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 mb-12">
              <TabsTrigger value="volunteer" className="text-lg py-3">
                <Users className="h-5 w-5 mr-2" />
                Volunteer
              </TabsTrigger>
              <TabsTrigger value="donate" className="text-lg py-3">
                <Heart className="h-5 w-5 mr-2" />
                Donate
              </TabsTrigger>
            </TabsList>

            {/* Volunteer Tab */}
            <TabsContent value="volunteer">
              <Card className="glass-card border-primary/20">
                <CardHeader>
                  <CardTitle className="font-heading text-2xl text-foreground text-center">
                    Become a Volunteer
                  </CardTitle>
                  <p className="text-muted-foreground text-center">
                    Join our team of dedicated volunteers making a real difference in Nepal.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleVolunteerSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name" className="text-foreground">Full Name</Label>
                        <Input
                          id="name"
                          value={volunteerForm.name}
                          onChange={(e) => setVolunteerForm({...volunteerForm, name: e.target.value})}
                          required
                          className="bg-background/50 border-border/50 focus:border-primary"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-foreground">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          value={volunteerForm.email}
                          onChange={(e) => setVolunteerForm({...volunteerForm, email: e.target.value})}
                          required
                          className="bg-background/50 border-border/50 focus:border-primary"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="phone" className="text-foreground">Phone Number</Label>
                        <Input
                          id="phone"
                          value={volunteerForm.phone}
                          onChange={(e) => setVolunteerForm({...volunteerForm, phone: e.target.value})}
                          className="bg-background/50 border-border/50 focus:border-primary"
                        />
                      </div>
                      <div>
                        <Label htmlFor="location" className="text-foreground">Location</Label>
                        <Input
                          id="location"
                          value={volunteerForm.location}
                          onChange={(e) => setVolunteerForm({...volunteerForm, location: e.target.value})}
                          placeholder="City, Region"
                          className="bg-background/50 border-border/50 focus:border-primary"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="skills" className="text-foreground">Skills & Expertise</Label>
                      <Textarea
                        id="skills"
                        value={volunteerForm.skills}
                        onChange={(e) => setVolunteerForm({...volunteerForm, skills: e.target.value})}
                        placeholder="Construction, logistics, social media, medical, etc."
                        className="bg-background/50 border-border/50 focus:border-primary"
                      />
                    </div>

                    <div>
                      <Label htmlFor="availability" className="text-foreground">Availability</Label>
                      <Select onValueChange={(value) => setVolunteerForm({...volunteerForm, availability: value})}>
                        <SelectTrigger className="bg-background/50 border-border/50 focus:border-primary">
                          <SelectValue placeholder="Select your availability" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="weekends">Weekends Only</SelectItem>
                          <SelectItem value="evenings">Evenings</SelectItem>
                          <SelectItem value="full-time">Full Time</SelectItem>
                          <SelectItem value="flexible">Flexible</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full neon-glow hover:neon-glow-strong transition-all duration-300"
                      size="lg"
                    >
                      Join as Volunteer
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Donate Tab */}
            <TabsContent value="donate">
              <Card className="glass-card border-primary/20">
                <CardHeader>
                  <CardTitle className="font-heading text-2xl text-foreground text-center">
                    Make a Donation
                  </CardTitle>
                  <p className="text-muted-foreground text-center">
                    Your contribution directly helps rebuild homes and communities in Nepal.
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    {donationOptions.map((option, index) => (
                      <Card key={index} className="border-border/50 hover:border-primary/50 transition-all duration-300 cursor-pointer">
                        <CardContent className="p-6 text-center">
                          <div className="text-3xl font-bold text-primary mb-2">
                            NPR {option.amount.toLocaleString()}
                          </div>
                          <p className="text-muted-foreground">{option.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="font-heading font-semibold text-lg mb-4 text-foreground">
                        Choose Your Payment Method
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { name: "eSewa", color: "bg-green-500" },
                        { name: "Khalti", color: "bg-purple-500" },
                        { name: "Fonepay", color: "bg-blue-500" },
                        { name: "PayPal", color: "bg-blue-600" }
                      ].map((payment, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          className="h-16 border-border/50 hover:border-primary/50 hover:neon-glow transition-all duration-300"
                        >
                          <div className={`w-8 h-8 rounded ${payment.color} mr-2`}></div>
                          {payment.name}
                        </Button>
                      ))}
                    </div>

                    <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                      <Shield className="h-4 w-4" />
                      <span className="text-sm">Secure & encrypted transactions</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* FAQ Section */}
              <Card className="glass-card border-primary/20 mt-8">
                <CardHeader>
                  <CardTitle className="font-heading text-xl text-foreground">
                    Frequently Asked Questions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">How are donations used?</h4>
                    <p className="text-muted-foreground">
                      100% of donations go directly to rebuilding efforts - materials, labor, and community support.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Can I track my donation's impact?</h4>
                    <p className="text-muted-foreground">
                      Yes! We provide regular updates with photos and stories of the communities you've helped.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Is this tax-deductible?</h4>
                    <p className="text-muted-foreground">
                      We're working on official charity status. Contact us for donation receipts.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default GetInvolved;