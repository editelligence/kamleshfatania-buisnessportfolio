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
      description: "Leading end-to-end procurement operations and international business development with focus on strategic sourcing and supplier relationship management.",
      achievements: [
        "Strategic procurement operations leadership",
        "Contract negotiation and supplier relationship management",
        "Implementation of e-auction and e-procurement systems",
        "Global sourcing and vendor development initiatives"
      ],
      tags: [
        "Contract Negotiation",
        "Public Procurement",
        "Spend Analysis",
        "E-auctions",
        "Product Development",
        "Supplier Management",
        "International Business",
        "SAP ERP"
      ],
      icon: Building2,
      employmentType: "Full-time"
    },
    {
      title: "Dabur India Limited",
      position: "Joint Manager – Purchase",
      duration: "Jul 2019 – Jun 2023",
      location: "India",
      category: "Procurement Management",
      description: "Led procurement operations with focus on product sourcing, contract negotiations, and supplier relationship management.",
      achievements: [
        "Developed and implemented e-sourcing strategies",
        "Managed import/export operations and documentation",
        "Optimized freight and logistics operations",
        "Enhanced supplier relationship management processes"
      ],
      tags: [
        "Contract Negotiation",
        "Product Sourcing",
        "Import Export",
        "Purchase Planning",
        "Supplier Relationship Management",
        "Team Management",
        "Cost Reduction"
      ],
      icon: TrendingUp
    },
    {
      title: "Dabur India Limited",
      position: "Senior Associate Manager – Purchase",
      duration: "Jul 2015 – Jun 2019",
      location: "Ghaziabad, Uttar Pradesh, India",
      category: "Supply Chain Optimization",
      description: "Led product sourcing initiatives and managed supplier relationships with focus on cost optimization and operational efficiency.",
      achievements: [
        "Implemented e-sourcing solutions for streamlined procurement",
        "Developed and executed global sourcing strategies",
        "Optimized supplier relationships and performance metrics",
        "Enhanced freight and logistics management processes"
      ],
      tags: [
        "Product Sourcing",
        "Supplier Negotiation",
        "Import Export",
        "Purchase Planning",
        "Freight Management",
        "Global Sourcing"
      ],
      icon: Users
    },
     {
      title: "Dabur India Limited",
      position: "Associate Manager – Purchase",
      duration: "Jul 2012 – Jun 2015",
      location: "India",
      category: "Supply Chain Optimization",
      description: "Managed procurement operations with focus on export documentation, supplier relationships, and cost optimization.",
      achievements: [
        "Streamlined export documentation processes",
        "Implemented cost reduction initiatives",
        "Enhanced supplier relationship management",
        "Optimized purchase planning and execution"
      ],
      tags: [
        "Product Sourcing",
        "Export Documentation",
        "Purchase Planning",
        "Supplier Management",
        "Cost Reduction",
        "Export Administration"
      ],
      icon: Users
    },
    {
      title: "Dabur India Limited",
      position: "Senior Officer Purchase",
      duration: "Jul 2010 – Jun 2012",
      location: "India",
      category: "Supply Chain Optimization",
      description: "Handled procurement operations with emphasis on supplier management and cost optimization.",
      achievements: [
        "Developed supplier relationships and negotiation strategies",
        "Implemented purchase planning improvements",
        "Managed export documentation and compliance",
        "Achieved significant cost reductions through strategic sourcing"
      ],
      tags: [
        "Product Sourcing",
        "Supplier Negotiation",
        "Export Documentation",
        "Purchase Planning",
        "Cost Reduction",
        "Global Sourcing"
      ],
      icon: Users
    },
    {
      title: "Dabur India Limited",
      position: "Officer Purchase",
      duration: "Apr 2007 – Jun 2010",
      location: "Sahibabad, Ghaziabad, Uttar Pradesh",
      category: "Supply Chain Optimization",
      description: "Single point of contact for providing timely RM/PM to overseas manufacturing locations and execution of export orders. Managed export/import logistics, documentation & payments, shipment/clearance planning and coordination.",
      achievements: [
        "Coordinated with manufacturing plants for timely delivery",
        "Managed export/import logistics and documentation",
        "Handled bank submissions and agency coordination",
        "Optimized shipment and clearance processes"
      ],
      tags: [
        "Import Export",
        "Logistics Management",
        "Documentation",
        "Supplier Coordination",
        "International Business"
      ],
      icon: Users
    },
    {
      title: "Cadila Healthcare Ltd. (API Division)",
      position: "Officer – Purchase (Import Division)",
      duration: "Dec 2005 – Mar 2007",
      location: "Ahmedabad",
      category: "Pharmaceutical Procurement",
      description: "Managed purchasing of raw materials and intermediates for API production, handling overseas supplier interactions, documentation, and compliance requirements.",
      achievements: [
        "Managed end-to-end import procurement processes",
        "Optimized cost through strategic negotiations",
        "Streamlined customs clearance procedures",
        "Enhanced supplier relationship management"
      ],
      tags: [
        "API Procurement",
        "Import Documentation",
        "Supplier Negotiation",
        "Customs Clearance",
        "Cost Optimization"
      ],
      icon: Briefcase
    },
    {
      title: "Maheshraj Chemical Private Limited",
      position: "Assistant Manager",
      duration: "Dec 2003 – Nov 2005",
      location: "Ahmedabad",
      category: "Chemicals Industry",
      description: "Led procurement and import/export operations for chemical intermediates manufacturing unit. Managed vendor relationships, regulatory compliance, and documentation processes.",
      achievements: [
        "Streamlined End-to-End Purchase & Export/Import Operations",
        "Enhanced Financial & Regulatory Compliance Reporting",
        "Strengthened Vendor & Bank Relationships for Cost & Process Optimization",
        "Optimized Customs clearance processes and documentation"
      ],
      tags: [
        "Chemical Industry",
        "Dyes & Intermediates",
        "Regulatory Compliance",
        "Import Export",
        "Vendor Management"
      ],
      icon: Briefcase
    },
    {
      title: "Ashima Ltd.",
      position: "Executive – Imports & Exports",
      duration: "Mar 1996 – Nov 2003",
      location: "Ahmedabad",
      category: "Composite Textiles Manufacturing Group",
      description: "Handled end-to-end import/export operations for a leading integrated textile manufacturer. Managed international trade documentation, compliance, and customs processes.",
      achievements: [
        "Led negotiations with international suppliers",
        "Managed government licensing and compliance",
        "Optimized documentation and clearance processes",
        "Enhanced international trade operations"
      ],
      tags: [
        "Textile Industry",
        "Import Export",
        "Trade Compliance",
        "Documentation",
        "Supplier Relations"
      ],
      icon: Building2
    },
     {
      title: "Kaytee Cotsynth Industries Limited",
      position: "Assistant",
      duration: "Dec 1994 – Feb 1996",
      location: "Charadva, Morbi",
      category: "Cotton Yarn Manufacturing Group",
      description: "Started career in procurement and supply chain management at a cotton yarn manufacturing unit. Learned fundamentals of procurement, vendor management, and documentation processes.",
      achievements: [
        "Learned procurement operations fundamentals",
        "Gained supply chain process knowledge",
        "Developed vendor coordination skills",
        "Mastered basic documentation practices"
      ],
      tags: [
        "Textile Industry",
        "Procurement",
        "Supply Chain",
        "Documentation",
        "Vendor Relations"
      ],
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