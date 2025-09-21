import { MaterialCard, MaterialCardContent, MaterialCardHeader, MaterialCardTitle, MaterialCardDescription } from "@/components/ui/material-card";
import { MaterialButton } from "@/components/ui/material-button";
import { BarChart3, Zap, Users2, Lightbulb, Cog, TrendingUp } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: BarChart3,
      title: "Strategic Planning",
      description: "Comprehensive strategic frameworks to guide your organization's long-term vision and objectives.",
      features: ["Market Analysis", "Competitive Intelligence", "Growth Strategy", "Performance Metrics"],
      color: "bg-blue-50 border-blue-200"
    },
    {
      icon: Zap,
      title: "Digital Transformation",
      description: "End-to-end digital transformation services to modernize operations and enhance customer experience.",
      features: ["Technology Roadmap", "Process Automation", "Digital Culture", "Change Management"],
      color: "bg-amber-50 border-amber-200"
    },
    {
      icon: Users2,
      title: "Organizational Development",
      description: "Build high-performing teams and optimize organizational structures for maximum efficiency.",
      features: ["Team Building", "Leadership Development", "Culture Change", "Talent Management"],
      color: "bg-green-50 border-green-200"
    },
    {
      icon: Lightbulb,
      title: "Innovation Consulting",
      description: "Foster innovation culture and develop breakthrough solutions for complex business challenges.",
      features: ["Innovation Labs", "Design Thinking", "Product Strategy", "R&D Optimization"],
      color: "bg-purple-50 border-purple-200"
    },
    {
      icon: Cog,
      title: "Process Optimization",
      description: "Streamline operations and eliminate inefficiencies through data-driven process improvement.",
      features: ["Lean Methodology", "Six Sigma", "Workflow Design", "Quality Management"],
      color: "bg-red-50 border-red-200"
    },
    {
      icon: TrendingUp,
      title: "Executive Coaching",
      description: "One-on-one leadership coaching to develop executive capabilities and strategic thinking.",
      features: ["Leadership Skills", "Strategic Thinking", "Decision Making", "Communication"],
      color: "bg-indigo-50 border-indigo-200"
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="material-headline-3 text-foreground mb-4">Services</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="material-body-1 text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Comprehensive consulting services designed to transform your business and drive sustainable growth. 
              Each engagement is tailored to your unique challenges and objectives.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <MaterialCard 
                key={index} 
                elevation={2} 
                className={`group hover:scale-105 material-transition cursor-pointer ${service.color}`}
              >
                <MaterialCardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 material-transition">
                    <service.icon className="w-10 h-10 text-primary" />
                  </div>
                  <MaterialCardTitle className="text-center mb-2">{service.title}</MaterialCardTitle>
                  <MaterialCardDescription className="text-center">
                    {service.description}
                  </MaterialCardDescription>
                </MaterialCardHeader>
                
                <MaterialCardContent className="space-y-4">
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        <span className="material-body-2 text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <MaterialButton 
                    variant="outline" 
                    size="sm" 
                    className="w-full mt-4 group-hover:bg-primary group-hover:text-primary-foreground"
                  >
                    Learn More
                  </MaterialButton>
                </MaterialCardContent>
              </MaterialCard>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <MaterialCard elevation={3} className="max-w-4xl mx-auto bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
              <MaterialCardContent className="p-8">
                <h3 className="material-headline-5 text-foreground mb-4">Ready to Transform Your Business?</h3>
                <p className="material-body-1 text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Let's discuss how these services can be tailored to your specific needs and challenges. 
                  Schedule a complimentary consultation to explore the possibilities.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <MaterialButton variant="default" size="lg" className="px-8">
                    Schedule Consultation
                  </MaterialButton>
                  <MaterialButton variant="outline" size="lg" className="px-8">
                    View Case Studies
                  </MaterialButton>
                </div>
              </MaterialCardContent>
            </MaterialCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;