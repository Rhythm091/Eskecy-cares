import { useState } from "react";
import { Mail, MapPin, Phone, Send, Facebook, Instagram, Youtube, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your message! We'll get back to you soon.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      content: "info@eskecycares.org",
      action: "mailto:info@eskecycares.org"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      content: "Kathmandu, Nepal",
      action: "#"
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+977-XXX-XXXX",
      action: "tel:+977XXXXXXX"
    }
  ];

  const socialLinks = [
    { 
      icon: Facebook, 
      name: "Facebook", 
      url: "#",
      color: "hover:text-blue-500" 
    },
    { 
      icon: Instagram, 
      name: "Instagram", 
      url: "#",
      color: "hover:text-pink-500" 
    },
    { 
      icon: Youtube, 
      name: "YouTube", 
      url: "#",
      color: "hover:text-red-500" 
    },
    { 
      icon: Music, 
      name: "TikTok", 
      url: "#",
      color: "hover:text-purple-500" 
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-6xl mb-6 text-foreground">
            Get in <span className="text-primary">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Have questions about our mission? Want to get involved? 
            We'd love to hear from you and discuss how we can work together.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="font-heading text-2xl text-foreground flex items-center">
                  <Send className="h-6 w-6 text-primary mr-3" />
                  Send Us a Message
                </CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll respond as soon as possible.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-foreground">Full Name</Label>
                      <Input
                        id="name"
                        value={form.name}
                        onChange={(e) => setForm({...form, name: e.target.value})}
                        required
                        className="bg-background/50 border-border/50 focus:border-primary"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-foreground">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({...form, email: e.target.value})}
                        required
                        className="bg-background/50 border-border/50 focus:border-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="subject" className="text-foreground">Subject</Label>
                    <Input
                      id="subject"
                      value={form.subject}
                      onChange={(e) => setForm({...form, subject: e.target.value})}
                      required
                      placeholder="How can we help?"
                      className="bg-background/50 border-border/50 focus:border-primary"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-foreground">Message</Label>
                    <Textarea
                      id="message"
                      value={form.message}
                      onChange={(e) => setForm({...form, message: e.target.value})}
                      required
                      placeholder="Tell us more about your inquiry..."
                      rows={6}
                      className="bg-background/50 border-border/50 focus:border-primary resize-none"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full neon-glow hover:neon-glow-strong transition-all duration-300"
                    size="lg"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Contact Details */}
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="glass-card border-primary/20 hover:neon-glow transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                          <info.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-heading font-semibold text-foreground mb-2">
                            {info.title}
                          </h3>
                          <a 
                            href={info.action}
                            className="text-muted-foreground hover:text-primary transition-colors"
                          >
                            {info.content}
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Social Media */}
              <Card className="glass-card border-primary/20">
                <CardHeader>
                  <CardTitle className="font-heading text-xl text-foreground">
                    Follow Our Journey
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Stay connected on social media for daily updates and behind-the-scenes content.
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.url}
                        className={`flex items-center space-x-3 p-4 rounded-lg bg-muted/10 hover:bg-primary/10 transition-all duration-300 group ${social.color}`}
                      >
                        <social.icon className="h-5 w-5 text-muted-foreground group-hover:text-current transition-colors" />
                        <span className="font-medium text-muted-foreground group-hover:text-current transition-colors">
                          {social.name}
                        </span>
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Map Placeholder */}
              <Card className="glass-card border-primary/20">
                <CardContent className="p-0">
                  <div className="aspect-video bg-muted/20 rounded-lg flex items-center justify-center border border-border/50">
                    <div className="text-center text-muted-foreground">
                      <MapPin className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-sm">Interactive Map</p>
                      <p className="text-xs">Kathmandu, Nepal</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6 text-foreground">
              Ready to Make a <span className="text-primary">Difference</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Don't wait to be part of the change. Every action, no matter how small, 
              contributes to rebuilding hope in Nepal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="neon-glow hover:neon-glow-strong transition-all duration-300"
                asChild
              >
                <a href="/get-involved">Start Volunteering</a>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary/20 hover:border-primary hover:neon-glow transition-all duration-300"
                asChild
              >
                <a href="/get-involved">Make a Donation</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;