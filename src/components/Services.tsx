import { MaterialCard, MaterialCardContent, MaterialCardHeader, MaterialCardTitle, MaterialCardDescription } from "@/components/ui/material-card";
import { MaterialButton } from "@/components/ui/material-button";
import { ShoppingCart, Globe, TrendingUp, Users2, Cog, Award } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: ShoppingCart,
      title: "Strategic Sourcing & Procurement",
      description: "Comprehensive procurement management including supplier selection, contract negotiation, and cost optimization strategies.",
      features: ["Supplier Evaluation", "Contract Management", "Cost Analysis", "Risk Assessment"],
      color: "bg-blue-50 border-blue-200"
    },
    {
      icon: Globe,
      title: "Global Supply Chain Management",
      description: "End-to-end supply chain optimization with expertise in international trade, logistics, and cross-border operations.",
      features: ["Import/Export Operations", "Logistics Planning", "Customs Compliance", "International Trade"],
      color: "bg-amber-50 border-amber-200"
    },
    {
      icon: TrendingUp,
      title: "Cost Reduction & Spend Analysis",
      description: "Data-driven cost optimization initiatives and comprehensive spend analysis to maximize procurement value.",
      features: ["Spend Analytics", "Value Engineering", "TCO Analysis", "Savings Tracking"],
      color: "bg-green-50 border-green-200"
    },
    {
      icon: Users2,
      title: "Supplier Relationship Management",
      description: "Building and maintaining strategic supplier partnerships to ensure quality, reliability, and innovation.",
      features: ["Vendor Development", "Performance Monitoring", "Relationship Building", "Quality Assurance"],
      color: "bg-purple-50 border-purple-200"
    },
    {
      icon: Cog,
      title: "Process Optimization",
      description: "Lean Six Sigma methodologies to streamline procurement processes and eliminate operational inefficiencies.",
      features: ["Process Mapping", "Six Sigma", "Workflow Design", "Automation Implementation"],
      color: "bg-red-50 border-red-200"
    },
    {
      icon: Award,
      title: "Procurement Consulting",
      description: "Strategic consulting services for procurement transformation, team development, and best practice implementation.",
      features: ["Strategy Development", "Team Training", "Best Practices", "Digital Transformation"],
      color: "bg-indigo-50 border-indigo-200"
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="material-headline-3 text-foreground mb-4">Expertise & Services</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="material-body-1 text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Comprehensive procurement and supply chain services built on 31+ years of experience across 
              FMCG, pharmaceutical, chemical, and textile industries. Each solution is tailored to optimize 
              costs, enhance efficiency, and drive sustainable business growth.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <MaterialCard 
                key={index} 
                elevation={2} 
                className={`group hover-lift material-transition cursor-pointer ${service.color} animate-scale-in stagger-animation`}
                style={{'--stagger': index} as React.CSSProperties}
              >
                <MaterialCardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 material-transition float-animation" style={{animationDelay: `${index * 0.3}s`}}>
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
                      <div key={featureIndex} className="flex items-center space-x-2 animate-fade-in stagger-animation" style={{'--stagger': featureIndex} as React.CSSProperties}>
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        <span className="material-body-2 text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <MaterialButton 
                    variant="outline" 
                    size="sm" 
                    className="w-full mt-4 group-hover:bg-primary group-hover:text-primary-foreground hover-lift"
                  >
                    Learn More
                  </MaterialButton>
                </MaterialCardContent>
              </MaterialCard>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16 animate-fade-in-delayed">
            <MaterialCard elevation={3} className="max-w-4xl mx-auto bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20 hover-lift">
              <MaterialCardContent className="p-8">
                <h3 className="material-headline-5 text-foreground mb-4">Ready to Optimize Your Procurement?</h3>
                <p className="material-body-1 text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Leverage my 31 years of experience to transform your procurement operations, reduce costs, 
                  and build resilient supply chains. Let's discuss your specific challenges and opportunities.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <MaterialButton variant="default" size="lg" className="px-8 hover-lift">
                    Schedule Consultation
                  </MaterialButton>
                  <MaterialButton variant="outline" size="lg" className="px-8 hover-lift">
                    View Experience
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