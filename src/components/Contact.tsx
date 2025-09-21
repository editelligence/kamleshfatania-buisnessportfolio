import { MaterialCard, MaterialCardContent, MaterialCardHeader, MaterialCardTitle } from "@/components/ui/material-card";
import { MaterialButton } from "@/components/ui/material-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Linkedin, Twitter, Calendar } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would submit to a backend
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "alex.thompson@consulting.com",
      link: "mailto:alex.thompson@consulting.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (555) 123-4567",
      link: "tel:+15551234567"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "New York, NY • Available Globally",
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/alexthompson",
      color: "text-blue-600"
    },
    {
      icon: Twitter,
      label: "Twitter",
      href: "https://twitter.com/alexthompson",
      color: "text-blue-400"
    },
    {
      icon: Calendar,
      label: "Schedule Meeting",
      href: "https://calendly.com/alexthompson",
      color: "text-secondary"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="material-headline-3 text-foreground mb-4">Let's Connect</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="material-body-1 text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ready to transform your business? I'd love to hear about your challenges and discuss 
              how we can work together to achieve your strategic objectives.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <MaterialCard elevation={3}>
              <MaterialCardHeader>
                <MaterialCardTitle>Send a Message</MaterialCardTitle>
              </MaterialCardHeader>
              <MaterialCardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="material-body-2 font-medium text-foreground">
                        Name *
                      </label>
                      <Input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="material-transition focus:ring-primary"
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="material-body-2 font-medium text-foreground">
                        Email *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="material-transition focus:ring-primary"
                        placeholder="your.email@company.com"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="company" className="material-body-2 font-medium text-foreground">
                      Company
                    </label>
                    <Input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="material-transition focus:ring-primary"
                      placeholder="Your company name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="material-body-2 font-medium text-foreground">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={5}
                      className="material-transition focus:ring-primary resize-none"
                      placeholder="Tell me about your project, challenges, or how I can help..."
                    />
                  </div>
                  
                  <MaterialButton type="submit" className="w-full" size="lg">
                    Send Message
                  </MaterialButton>
                </form>
              </MaterialCardContent>
            </MaterialCard>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Contact Details */}
              <MaterialCard elevation={2}>
                <MaterialCardHeader>
                  <MaterialCardTitle>Contact Information</MaterialCardTitle>
                </MaterialCardHeader>
                <MaterialCardContent className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <info.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="material-body-2 text-muted-foreground">{info.label}</div>
                        {info.link ? (
                          <a 
                            href={info.link} 
                            className="material-headline-6 text-foreground hover:text-primary material-transition"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <div className="material-headline-6 text-foreground">{info.value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </MaterialCardContent>
              </MaterialCard>

              {/* Social Links */}
              <MaterialCard elevation={2}>
                <MaterialCardHeader>
                  <MaterialCardTitle>Connect Online</MaterialCardTitle>
                </MaterialCardHeader>
                <MaterialCardContent>
                  <div className="grid gap-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-4 p-3 rounded-lg border border-border hover:bg-muted material-transition group"
                      >
                        <social.icon className={`w-6 h-6 ${social.color} group-hover:scale-110 material-transition`} />
                        <span className="material-headline-6 text-foreground group-hover:text-primary material-transition">
                          {social.label}
                        </span>
                      </a>
                    ))}
                  </div>
                </MaterialCardContent>
              </MaterialCard>

              {/* Availability Note */}
              <MaterialCard elevation={2} className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
                <MaterialCardContent className="p-6">
                  <div className="text-center">
                    <Calendar className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h3 className="material-headline-6 text-foreground mb-2">Available for New Projects</h3>
                    <p className="material-body-2 text-muted-foreground">
                      Currently accepting new consulting engagements for Q2 2024. 
                      Book a complimentary 30-minute discovery call to discuss your needs.
                    </p>
                  </div>
                </MaterialCardContent>
              </MaterialCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;