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
      description: "Spearheading end-to-end procurement transformation and international business development, orchestrating strategic sourcing frameworks and high-impact supplier alliances that consistently deliver measurable bottom-line value across India's premier FMCG conglomerate.",
      achievements: [
        "Architected and drove enterprise-wide procurement strategy, elevating sourcing efficiency by 30%+ through lean methodologies",
        "Masterminded complex contract negotiations, securing best-in-class commercial terms with global and indigenous suppliers",
        "Pioneered the deployment of e-auction and digital procurement platforms, realising significant cost savings and enhanced transparency",
        "Developed a robust global vendor ecosystem — identifying, qualifying, and onboarding strategic partners across the globe"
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
      description: "Delivered strategic procurement leadership across complex product categories, driving transformational improvements in supplier performance, cost competitiveness, and supply chain resilience through data-driven sourcing and rigorous contract governance.",
      achievements: [
        "Conceived and rolled out a comprehensive e-sourcing programme, cutting lead times and unlocking competitive pricing across key categories",
        "Orchestrated seamless import/export operations — managing documentation, regulatory compliance, and cross-border logistics with zero critical non-conformances",
        "Engineered freight optimisation initiatives that reduced inbound logistics spend by a double-digit percentile",
        "Instituted a structured Supplier Relationship Management (SRM) framework, driving continuous improvement and risk mitigation across the supply base"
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
      description: "Championed strategic product sourcing and supplier development initiatives, combining rigorous analytical thinking with strong commercial acumen to optimise total cost of ownership and fortify supply chain agility for one of India's most iconic brands.",
      achievements: [
        "Implemented advanced e-sourcing tools and digital workflows that reduced manual procurement cycle time by over 40%",
        "Engineered globally diversified sourcing strategies, significantly reducing single-source dependency and enhancing supply continuity",
        "Elevated supplier performance through rigorous KPI-driven evaluation frameworks and collaborative development programmes",
        "Redesigned freight and logistics partnerships, achieving annualised cost reductions and improved delivery reliability"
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
      description: "Managed end-to-end procurement operations with a strategic focus on export documentation excellence, supplier performance optimisation, and disciplined cost stewardship — contributing to robust supply chain efficiency across multiple product verticals.",
      achievements: [
        "Streamlined and standardised export documentation workflows, eliminating errors and reducing clearance cycle time significantly",
        "Executed targeted cost reduction programmes through competitive benchmarking, re-negotiations, and process consolidation",
        "Cultivated high-value supplier partnerships underpinned by structured performance reviews and proactive relationship management",
        "Optimised purchase planning cycles, improving forecast accuracy and aligning procurement with broader business demand signals"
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
      description: "Drove procurement operations with a sharp focus on strategic supplier development, commercial negotiations, and cost excellence — building foundational capabilities in global sourcing and trade compliance that underpinned sustained organisational growth.",
      achievements: [
        "Forged robust supplier partnerships grounded in mutual accountability and long-term commercial value creation",
        "Implemented structured purchase planning improvements that enhanced procurement predictability and operational responsiveness",
        "Managed export documentation and trade compliance with precision, ensuring zero regulatory breaches",
        "Achieved measurable cost savings through strategic sourcing, competitive multi-supplier tendering, and intelligent spend analysis"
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
      description: "Served as the critical single point of contact ensuring uninterrupted Raw Material/Packing Material supply to overseas manufacturing locations. Managed the complete export order lifecycle — from shipment planning and logistics co-ordination to customs clearance, bank submissions, and inter-agency compliance.",
      achievements: [
        "Ensured zero supply disruption across multiple overseas manufacturing plants through meticulous planning and proactive stake-holder co-ordination",
        "Managed end-to-end export/import logistics, documentation, and payment processes with exemplary accuracy and compliance",
        "Strengthened relationships with freight forwarders, customs brokers, and banking partners to streamline trade finance and clearance operations",
        "Optimised shipment scheduling and clearance workflows, consistently reducing dwell times and associated demurrage costs"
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
      description: "Managed strategic procurement of raw materials and chemical intermediates for API manufacturing, overseeing the complete import cycle from supplier identification and commercial negotiation through to regulatory documentation, customs clearance, and quality compliance.",
      achievements: [
        "Managed end-to-end import procurement for critical API raw materials, ensuring uninterrupted supply to high-priority production schedules",
        "Drove significant cost optimisation through aggressive commercial negotiations with global suppliers and freight service providers",
        "Streamlined customs clearance and regulatory documentation, reducing import lead times and compliance risk",
        "Built strong overseas supplier relationships grounded in quality, reliability, and competitive value delivery"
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
      description: "Led procurement, import/export, and operational finance functions for a chemical intermediates manufacturing unit, ensuring regulatory compliance, vendor excellence, and documentation accuracy within a highly regulated trade environment.",
      achievements: [
        "Transformed end-to-end purchase and export/import operations, achieving process consistency and material availability across all production cycles",
        "Enhanced financial and regulatory compliance reporting, reducing audit findings and building organisational credibility with financial institutions",
        "Strengthened strategic vendor and banking relationships, unlocking preferential commercial terms and superior process efficiency",
        "Optimised customs clearance operations and documentation standards, ensuring full regulatory adherence and minimal clearance delays"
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
      description: "Managed comprehensive import/export operations for one of India's premier integrated textile manufacturers — navigating complex international trade environments with expertise in compliance, documentation, customs protocols, and cross-border supplier relations.",
      achievements: [
        "Led high-stakes commercial negotiations with international suppliers, delivering superior cost outcomes and supply security across capital-intensive textile categories",
        "Managed government licensing, trade permits, and regulatory compliance with meticulous attention to statutory requirements",
        "Optimised trade documentation and customs clearance processes, significantly reducing lead times and administrative costs",
        "Elevated international trade operations through systematic process improvement, establishing best practices that endured beyond the role"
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
      description: "Commenced a distinguished procurement career at a cotton yarn manufacturing unit, rapidly absorbing the fundamentals of strategic purchasing, vendor co-ordination, and supply chain documentation — establishing a disciplined professional foundation that shaped a 31-year career of progressive excellence.",
      achievements: [
        "Developed a thorough grounding in procurement operations, vendor engagement, and purchase order management within a manufacturing environment",
        "Built early competencies in supply chain process discipline, contributing to smooth material flows and production continuity",
        "Cultivated cross-functional collaboration skills essential for effective vendor co-ordination and timely delivery execution",
        "Mastered foundational documentation, compliance, and record-keeping practices that underpin robust procurement governance"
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
      description: "Advanced management education with deep specialisation in operations excellence and international business strategy — equipping a seasoned practitioner with cutting-edge frameworks in global trade, supply chain leadership, and enterprise-level decision making.",
      achievements: [
        "Mastered operations management methodologies including lean, Six Sigma, and agile supply chain principles",
        "Developed advanced international business strategy competencies applicable to cross-border procurement and trade",
        "Applied sophisticated procurement and supply chain frameworks that directly enhanced professional effectiveness",
        "Completed leadership development and high-performance team management programmes relevant to senior managerial roles"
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
              A distinguished 31-year career journey spanning India's leading organisations across FMCG,
              pharmaceutical, chemical, and textile industries — marked by progressive leadership,
              transformational impact, and unwavering excellence in strategic procurement and supply chain management.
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
                  style={{ '--stagger': index } as React.CSSProperties}
                >
                  <MaterialCardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary/10 rounded-lg float-animation" style={{ animationDelay: `${index * 0.2}s` }}>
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
                          <div key={achievementIndex} className="flex items-center space-x-2 animate-fade-in stagger-animation" style={{ '--stagger': achievementIndex } as React.CSSProperties}>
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
                          style={{ '--stagger': tagIndex } as React.CSSProperties}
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
              <MaterialCard key={index} elevation={2} className="text-center hover-lift animate-bounce-in stagger-animation" style={{ '--stagger': index } as React.CSSProperties}>
                <MaterialCardContent className="p-6">
                  <div className="material-headline-4 text-primary font-light mb-2 float-animation" style={{ animationDelay: `${index * 0.5}s` }}>{stat.number}</div>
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