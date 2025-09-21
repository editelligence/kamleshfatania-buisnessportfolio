import { MaterialCard, MaterialCardContent, MaterialCardHeader, MaterialCardTitle, MaterialCardDescription } from "@/components/ui/material-card";
import { MaterialButton } from "@/components/ui/material-button";
import { ExternalLink, Calendar, TrendingUp, Users, Zap } from "lucide-react";

const Portfolio = () => {
  const projects = [
    {
      title: "Global Manufacturing Digital Transformation",
      client: "Fortune 500 Manufacturing",
      duration: "18 months",
      category: "Digital Transformation",
      description: "Led comprehensive digital transformation initiative across 12 global facilities, implementing IoT solutions and predictive analytics.",
      results: [
        "35% reduction in operational costs",
        "50% improvement in equipment uptime",
        "28% increase in production efficiency"
      ],
      tags: ["IoT", "Analytics", "Process Optimization"],
      year: "2023"
    },
    {
      title: "Financial Services Strategic Restructuring",
      client: "Regional Banking Institution",
      duration: "12 months",
      category: "Strategic Planning",
      description: "Developed and executed strategic restructuring plan to adapt to changing regulatory environment and market conditions.",
      results: [
        "$25M in cost savings annually",
        "40% faster loan processing",
        "95% employee retention during transition"
      ],
      tags: ["Strategy", "Change Management", "Compliance"],
      year: "2023"
    },
    {
      title: "Healthcare Innovation Lab Setup",
      client: "Multi-Hospital Health System",
      duration: "8 months",
      category: "Innovation Consulting",
      description: "Established innovation lab to accelerate digital health solutions and improve patient care delivery.",
      results: [
        "15 new solutions developed",
        "60% reduction in patient wait times",
        "$10M in additional revenue"
      ],
      tags: ["Healthcare", "Innovation", "Digital Health"],
      year: "2022"
    },
    {
      title: "E-commerce Platform Optimization",
      client: "Retail Technology Startup",
      duration: "6 months",
      category: "Process Optimization",
      description: "Optimized supply chain and fulfillment processes for rapid scaling e-commerce platform.",
      results: [
        "300% increase in order capacity",
        "45% reduction in shipping costs",
        "99.5% order accuracy rate"
      ],
      tags: ["E-commerce", "Supply Chain", "Scaling"],
      year: "2022"
    },
    {
      title: "Executive Leadership Development Program",
      client: "Technology Conglomerate",
      duration: "24 months",
      category: "Executive Coaching",
      description: "Designed and delivered comprehensive leadership development program for C-suite and VP-level executives.",
      results: [
        "85% promotion rate for participants",
        "40% improvement in team engagement",
        "30% increase in strategic initiative success"
      ],
      tags: ["Leadership", "Coaching", "Development"],
      year: "2021-2022"
    },
    {
      title: "Market Entry Strategy - Asia Pacific",
      client: "SaaS Technology Company",
      duration: "10 months",
      category: "Strategic Planning",
      description: "Developed comprehensive market entry strategy for expansion into Asia Pacific markets.",
      results: [
        "$50M revenue in first year",
        "200% ROI on investment",
        "Market leader position in 3 countries"
      ],
      tags: ["Market Entry", "International", "SaaS"],
      year: "2021"
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Digital Transformation": return Zap;
      case "Strategic Planning": return TrendingUp;
      case "Innovation Consulting": return Users;
      case "Process Optimization": return TrendingUp;
      case "Executive Coaching": return Users;
      default: return TrendingUp;
    }
  };

  return (
    <section id="portfolio" className="py-20 bg-surface">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="material-headline-3 text-foreground mb-4">Portfolio</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="material-body-1 text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A selection of recent engagements showcasing measurable impact across diverse industries. 
              Each project demonstrates strategic thinking, execution excellence, and quantifiable results.
            </p>
          </div>

          {/* Portfolio Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {projects.map((project, index) => {
              const Icon = getCategoryIcon(project.category);
              
              return (
                <MaterialCard 
                  key={index} 
                  elevation={2} 
                  className="group hover:scale-105 material-transition"
                >
                  <MaterialCardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex flex-col">
                          <span className="material-body-2 text-secondary font-medium">{project.category}</span>
                          <div className="flex items-center space-x-2 text-muted-foreground material-body-2">
                            <Calendar className="w-4 h-4" />
                            <span>{project.duration}</span>
                            <span>•</span>
                            <span>{project.year}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <MaterialCardTitle className="mb-2">{project.title}</MaterialCardTitle>
                    <MaterialCardDescription className="mb-4">
                      <span className="text-primary font-medium">{project.client}</span> • {project.description}
                    </MaterialCardDescription>
                  </MaterialCardHeader>
                  
                  <MaterialCardContent className="space-y-4">
                    {/* Key Results */}
                    <div>
                      <h4 className="material-headline-6 text-foreground mb-3">Key Results</h4>
                      <div className="space-y-2">
                        {project.results.map((result, resultIndex) => (
                          <div key={resultIndex} className="flex items-center space-x-2">
                            <TrendingUp className="w-4 h-4 text-secondary flex-shrink-0" />
                            <span className="material-body-2 text-muted-foreground">{result}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map((tag, tagIndex) => (
                        <span 
                          key={tagIndex}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <MaterialButton 
                      variant="outline" 
                      size="sm" 
                      className="w-full mt-4 group-hover:bg-primary group-hover:text-primary-foreground"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Case Study
                    </MaterialButton>
                  </MaterialCardContent>
                </MaterialCard>
              );
            })}
          </div>

          {/* Summary Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { number: "100+", label: "Projects Completed" },
              { number: "$500M+", label: "Value Generated" },
              { number: "50+", label: "Global Clients" },
              { number: "98%", label: "Client Satisfaction" }
            ].map((stat, index) => (
              <MaterialCard key={index} elevation={2} className="text-center">
                <MaterialCardContent className="p-6">
                  <div className="material-headline-4 text-primary font-light mb-2">{stat.number}</div>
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