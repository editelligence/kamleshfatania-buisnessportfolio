import { MaterialCard, MaterialCardContent, MaterialCardHeader, MaterialCardTitle, MaterialCardDescription } from "@/components/ui/material-card";
import { MaterialButton } from "@/components/ui/material-button";
import { ExternalLink, Calendar, TrendingUp, Users, Building2, Briefcase } from "lucide-react";

const Portfolio = () => {
  const experiences = [
    {
      title: "Dabur India Limited",
      position: "Senior Joint Manager – Purchase",
      duration: "Jul 2023 – Present",
      location: "Ghaziabad, Uttar Pradesh, India",
      category: "FMCG Leadership",
      description: "Leading strategic procurement operations, contract management, supplier negotiations, and global sourcing initiatives.",
      achievements: [
        "Strategic procurement operations leadership",
        "Advanced SAP ERP & e-procurement platform management",
        "Global sourcing initiative implementation",
        "Cross-functional team leadership"
      ],
      tags: ["Strategic Sourcing", "SAP ERP", "Team Leadership"],
      icon: Building2
    },
    {
      title: "Dabur India Limited",
      position: "Joint Manager – Purchase",
      duration: "Jul 2019 – Jun 2023",
      location: "Ghaziabad, Uttar Pradesh, India",
      category: "Procurement Management",
      description: "Directed domestic and international sourcing, e-sourcing, vendor management, and import/export operations.",
      achievements: [
        "Significant cost savings through strategic negotiations",
        "Optimized procurement processes implementation",
        "International sourcing strategy development",
        "Vendor management system enhancement"
      ],
      tags: ["Cost Optimization", "International Trade", "E-sourcing"],
      icon: TrendingUp
    },
    {
      title: "Dabur India Limited",
      position: "Senior Associate Manager – Purchase",
      duration: "Jul 2015 – Jun 2019",
      location: "Ghaziabad, Uttar Pradesh, India",
      category: "Supply Chain Optimization",
      description: "Managed supplier relationships, product sourcing, and freight logistics with focus on operational efficiency.",
      achievements: [
        "E-sourcing solutions implementation",
        "Global sourcing strategies development",
        "Enhanced operational efficiency metrics",
        "Supplier relationship optimization"
      ],
      tags: ["Supplier Relations", "Logistics", "Global Sourcing"],
      icon: Users
    },
    {
      title: "Cadila Healthcare Ltd. (API Division)",
      position: "Officer – Purchase (Import Division)",
      duration: "Dec 2005 – Mar 2007",
      location: "Ahmedabad, India",
      category: "Pharmaceutical Procurement",
      description: "Procured raw materials and intermediates for API production with focus on quality and compliance.",
      achievements: [
        "International supplier interaction management",
        "Import documentation optimization",
        "Freight negotiation excellence",
        "Customs clearance process streamlining"
      ],
      tags: ["Pharmaceutical", "API", "Compliance"],
      icon: Briefcase
    },
    {
      title: "Ashima Ltd.",
      position: "Executive – Imports & Exports",
      duration: "Mar 1996 – Nov 2003",
      location: "Ahmedabad, India",
      category: "Textile Industry",
      description: "Managed procurement, customs clearance, and import/export operations for leading textile manufacturer.",
      achievements: [
        "Foreign supplier negotiation expertise",
        "Government licensing coordination",
        "Documentation process optimization",
        "International trade compliance management"
      ],
      tags: ["Textile", "Import/Export", "Compliance"],
      icon: Building2
    },
    {
      title: "MBA - Operations & International Business",
      position: "Institute of Management Technology (IMT)",
      duration: "2009 – 2012",
      location: "Ghaziabad, India",
      category: "Education & Development",
      description: "Advanced management education focusing on operations excellence and international business strategies.",
      achievements: [
        "Operations management specialization",
        "International business strategy focus",
        "Advanced procurement methodologies",
        "Leadership development program completion"
      ],
      tags: ["MBA", "Operations", "International Business"],
      icon: Users
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "FMCG Leadership": return Building2;
      case "Procurement Management": return TrendingUp;
      case "Supply Chain Optimization": return Users;
      case "Pharmaceutical Procurement": return Briefcase;
      case "Textile Industry": return Building2;
      case "Education & Development": return Users;
      default: return TrendingUp;
    }
  };

  return (
    <section id="portfolio" className="py-20 bg-surface">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="material-headline-3 text-foreground mb-4">Professional Experience</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="material-body-1 text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A comprehensive overview of my 31+ years journey across leading organizations in FMCG, 
              pharmaceutical, chemical, and textile industries. Each role has contributed to building 
              expertise in strategic procurement, supply chain optimization, and operational excellence.
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {experiences.map((experience, index) => {
              const Icon = getCategoryIcon(experience.category);
              
              return (
                <MaterialCard 
                  key={index} 
                  elevation={2} 
                  className="group hover-lift material-transition animate-scale-in stagger-animation"
                  style={{'--stagger': index} as React.CSSProperties}
                >
                  <MaterialCardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary/10 rounded-lg float-animation" style={{animationDelay: `${index * 0.2}s`}}>
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex flex-col">
                          <span className="material-body-2 text-secondary font-medium">{experience.category}</span>
                          <div className="flex items-center space-x-2 text-muted-foreground material-body-2">
                            <Calendar className="w-4 h-4" />
                            <span>{experience.duration}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <MaterialCardTitle className="mb-2">{experience.title}</MaterialCardTitle>
                    <MaterialCardDescription className="mb-4">
                      <span className="text-primary font-medium">{experience.position}</span> • 
                      <span className="text-muted-foreground"> {experience.location}</span>
                    </MaterialCardDescription>
                    <p className="material-body-2 text-muted-foreground mb-4">
                      {experience.description}
                    </p>
                  </MaterialCardHeader>
                  
                  <MaterialCardContent className="space-y-4">
                    {/* Key Achievements */}
                    <div>
                      <h4 className="material-headline-6 text-foreground mb-3">Key Achievements</h4>
                      <div className="space-y-2">
                        {experience.achievements.map((achievement, achievementIndex) => (
                          <div key={achievementIndex} className="flex items-center space-x-2 animate-fade-in stagger-animation" style={{'--stagger': achievementIndex} as React.CSSProperties}>
                            <TrendingUp className="w-4 h-4 text-secondary flex-shrink-0" />
                            <span className="material-body-2 text-muted-foreground">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {experience.tags.map((tag, tagIndex) => (
                        <span 
                          key={tagIndex}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium animate-fade-in stagger-animation"
                          style={{'--stagger': tagIndex} as React.CSSProperties}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <MaterialButton 
                      variant="outline" 
                      size="sm" 
                      className="w-full mt-4 group-hover:bg-primary group-hover:text-primary-foreground hover-lift"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Details
                    </MaterialButton>
                  </MaterialCardContent>
                </MaterialCard>
              );
            })}
          </div>

          {/* Career Summary Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { number: "31+", label: "Years Experience" },
              { number: "6", label: "Major Organizations" },
              { number: "4", label: "Industry Sectors" },
              { number: "15+", label: "Professional Certifications" }
            ].map((stat, index) => (
              <MaterialCard key={index} elevation={2} className="text-center hover-lift animate-bounce-in stagger-animation" style={{'--stagger': index} as React.CSSProperties}>
                <MaterialCardContent className="p-6">
                  <div className="material-headline-4 text-primary font-light mb-2 float-animation" style={{animationDelay: `${index * 0.5}s`}}>{stat.number}</div>
                  <div className="material-body-2 text-muted-foreground">{stat.label}</div>
                </MaterialCardContent>
              </MaterialCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;