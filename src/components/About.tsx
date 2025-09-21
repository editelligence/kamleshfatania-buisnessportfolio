import { MaterialCard, MaterialCardContent, MaterialCardHeader, MaterialCardTitle } from "@/components/ui/material-card";
import { TrendingUp, Users, Target, Award, Globe, ShoppingCart } from "lucide-react";

const About = () => {
  const achievements = [
    {
      icon: TrendingUp,
      title: "31+ Years Experience",
      description: "Progressive procurement and supply chain leadership across FMCG, pharma, and chemical sectors"
    },
    {
      icon: Globe,
      title: "Global Sourcing",
      description: "Expert in international procurement, import/export operations, and cross-border supply chain management"
    },
    {
      icon: ShoppingCart,
      title: "Cost Optimization",
      description: "Successfully implemented strategic cost reduction programs and spend analysis initiatives"
    },
    {
      icon: Award,
      title: "Six Sigma Certified",
      description: "Lean Six Sigma expertise with proven track record in process optimization and operational excellence"
    }
  ];

  return (
    <section id="about" className="py-20 bg-surface">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="material-headline-3 text-foreground mb-4">About Me</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="material-body-1 text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Highly accomplished procurement and supply chain professional with over 31 years of experience 
              across leading FMCG, pharmaceutical, chemical, and textile companies. Expert in strategic sourcing, 
              global procurement, supplier relationship management, and operational excellence.
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Bio Section */}
            <div className="space-y-6 animate-slide-in-left">
              <div>
                <h3 className="material-headline-5 text-foreground mb-4">Professional Journey</h3>
                <div className="space-y-4 text-muted-foreground material-body-1">
                  <p>
                    Currently serving as Senior Joint Manager – Purchase at Dabur India Limited, I lead strategic 
                    procurement operations, contract management, and global sourcing initiatives. My extensive 
                    experience spans across diverse industries including FMCG, pharmaceuticals, chemicals, and textiles.
                  </p>
                  <p>
                    My approach combines strategic thinking with operational excellence, leveraging advanced ERP systems, 
                    Six Sigma methodologies, and data-driven insights to drive cost optimization, supply chain efficiency, 
                    and sustainable business growth.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="material-headline-5 text-foreground mb-4">Core Expertise</h3>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    "Strategic Sourcing & Procurement Management", 
                    "Supplier & Vendor Relationship Management", 
                    "Contract Negotiation & Public Procurement", 
                    "Import/Export Operations & International Business",
                    "Supply Chain & Inventory Management", 
                    "Cost Reduction & Spend Analysis", 
                    "Team Leadership & Operations Management", 
                    "Six Sigma & Process Optimization",
                    "E-Procurement, E-Auctions & SAP ERP"
                  ].map((skill, index) => (
                    <div key={skill} className="flex items-center space-x-2 animate-fade-in stagger-animation" style={{'--stagger': index} as React.CSSProperties}>
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="material-body-2 text-muted-foreground">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Education Section */}
            <div className="space-y-6 animate-slide-in-right">
              <div>
                <h3 className="material-headline-5 text-foreground mb-4">Education & Qualifications</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4 animate-fade-in">
                    <div className="material-headline-6 text-foreground">PGPM / MBA</div>
                    <div className="material-body-2 text-muted-foreground">Operations & International Business</div>
                    <div className="material-body-2 text-primary">Institute of Management Technology (IMT), Ghaziabad (2009-2012)</div>
                  </div>
                  <div className="border-l-4 border-secondary pl-4 animate-fade-in-delayed">
                    <div className="material-headline-6 text-foreground">Bachelor's Degree</div>
                    <div className="material-body-2 text-muted-foreground">English Language & Literature</div>
                    <div className="material-body-2 text-secondary">Saurashtra University, Rajkot (1998-2000)</div>
                  </div>
                  <div className="border-l-4 border-accent pl-4 animate-fade-in-delayed">
                    <div className="material-headline-6 text-foreground">Diploma</div>
                    <div className="material-body-2 text-muted-foreground">Export–Import Management</div>
                    <div className="material-body-2 text-accent">Indian Institute of Materials Management, Mumbai (1998-1999)</div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="material-headline-5 text-foreground mb-4">Key Certifications</h3>
                <div className="space-y-2">
                  {[
                    "Six Sigma Yellow Belt (6SigmaStudy)",
                    "Successful Negotiation (University of Michigan)",
                    "Diploma in Operations Management",
                    "Lean Six Sigma Green Belt",
                    "Supply Chain & Inventory Management",
                    "Food and Beverage Management (Università Bocconi)"
                  ].map((cert, index) => (
                    <div key={cert} className="flex items-center space-x-2 animate-fade-in stagger-animation" style={{'--stagger': index} as React.CSSProperties}>
                      <Award className="w-4 h-4 text-secondary" />
                      <span className="material-body-2 text-muted-foreground">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Achievement Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <MaterialCard 
                key={index} 
                elevation={2} 
                className="text-center hover-lift material-transition animate-scale-in stagger-animation" 
                style={{'--stagger': index} as React.CSSProperties}
              >
                <MaterialCardHeader className="pb-4">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit float-animation" style={{animationDelay: `${index * 0.5}s`}}>
                    <achievement.icon className="w-8 h-8 text-primary" />
                  </div>
                  <MaterialCardTitle className="text-center">{achievement.title}</MaterialCardTitle>
                </MaterialCardHeader>
                <MaterialCardContent>
                  <p className="material-body-2 text-muted-foreground text-center">
                    {achievement.description}
                  </p>
                </MaterialCardContent>
              </MaterialCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;