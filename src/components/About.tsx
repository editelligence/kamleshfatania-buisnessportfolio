import { MaterialCard, MaterialCardContent, MaterialCardHeader, MaterialCardTitle } from "@/components/ui/material-card";
import { TrendingUp, Users, Target, Award, Globe, ShoppingCart } from "lucide-react";

// Add glowing effect styles
const glowStyles = `
  .glow-text {
    text-shadow: 0 0 10px rgba(var(--primary-rgb), 0.3),
                 0 0 20px rgba(var(--primary-rgb), 0.3),
                 0 0 30px rgba(var(--primary-rgb), 0.2);
    transition: text-shadow 0.3s ease;
  }
  .glow-text:hover {
    text-shadow: 0 0 20px rgba(var(--primary-rgb), 0.5),
                 0 0 30px rgba(var(--primary-rgb), 0.4),
                 0 0 40px rgba(var(--primary-rgb), 0.3);
  }
  .glow-text-subtle {
    text-shadow: 0 0 10px rgba(var(--foreground-rgb), 0.2);
    transition: text-shadow 0.3s ease;
  }
  .glow-text-subtle:hover {
    text-shadow: 0 0 15px rgba(var(--foreground-rgb), 0.3);
  }
  @keyframes pulse {
    0% { opacity: 1; }
    50% { opacity: 0.8; }
    100% { opacity: 1; }
  }
`;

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
          {/* Title Header */}
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2 animate-pulse glow-text">Senior Joint Manager – Purchase</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground/90 glow-text-subtle">Dabur India Limited</h2>
          </div>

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
                  <p className="text-lg font-medium mb-4">
                    Currently serving as <span className="text-xl font-semibold text-primary">Senior Joint Manager – Purchase at Dabur India Limited</span>, I lead strategic 
                    procurement operations, contract management, and global sourcing initiatives. My extensive 
                    experience spans across diverse industries including FMCG, pharmaceuticals, chemicals, and textiles.
                  </p>
                  <p>
                    My approach combines strategic thinking with operational excellence, leveraging advanced ERP systems, 
                    Six Sigma methodologies, and data-driven insights to drive cost optimization, supply chain efficiency, 
                    and sustainable business growth.
                  </p>
                </div>
                <div className="mt-6">
                  <h4 className="material-headline-6 text-foreground mb-4">Companies I've Worked With</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <a 
                      href="https://www.dabur.com" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="group p-4 bg-surface-variant rounded-lg hover:elevation-3 material-transition flex items-center justify-center"
                    >
                      <img 
                        src="/images/companies/dabur-logo.png" 
                        alt="Dabur India Limited" 
                        className="h-12 w-auto opacity-80 group-hover:opacity-100 transition-opacity"
                      />
                    </a>
                    <a 
                      href="https://maheshraj.com/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="group p-4 bg-surface-variant rounded-lg hover:elevation-3 material-transition flex items-center justify-center"
                    >
                      <img 
                        src="/images/companies/maheshraj-logo.png" 
                        alt="Maheshraj Chemicals Private Limited" 
                        className="h-12 w-auto opacity-80 group-hover:opacity-100 transition-opacity"
                      />
                    </a>
                    <a 
                      href="https://www.zyduslife.com/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="group p-4 bg-surface-variant rounded-lg hover:elevation-3 material-transition flex items-center justify-center"
                    >
                      <img 
                        src="/images/companies/zydus-logo.png" 
                        alt="Zydus (Cadila Healthcare)" 
                        className="h-12 w-auto opacity-80 group-hover:opacity-100 transition-opacity"
                      />
                    </a>
                    <a 
                      href="https://www.ashima.in" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="group p-4 bg-surface-variant rounded-lg hover:elevation-3 material-transition flex items-center justify-center"
                    >
                      <img 
                        src="/images/companies/ashima-logo.png" 
                        alt="Ashima Ltd" 
                        className="h-12 w-auto opacity-80 group-hover:opacity-100 transition-opacity"
                      />
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="material-headline-5 text-foreground mb-4">Core Expertise</h3>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    "Strategic Sourcing & Procurement Management", 
                    "Supplier & Vendor Relationship Management", 
                    "Contract Negotiation & Procurement", 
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

              <div className="overflow-x-auto">
                <h3 className="material-headline-5 text-foreground mb-4">Key Certifications</h3>
                <div className="space-y-2 min-w-max pr-6">
                  {[
                    "Six Sigma Green Belt - Certified by **6sigmastudy, USA**",
                    "Certificate in Successful Negotiation: Essential Strategies and Skills - Certified by **University of Michigan**",
                    "Cehouse Management: Inventory, Stock and Supply Chains - Certified by **Asean Online Education AOE**",
                    "Certrtificate Programme in Public Procurement - Certified by **The World Bank**",
                    "Certificate in Negotiation - Certified by **NG Study AZ**",
                    "Certificate in Contract Management - Certified by **The World Bank**",
                    "Supply Chain & Inventory Management - Certified by **Asean Online Education AOE**",
                    "Certification in Sustainability in Corporations and Business- Certified by **Alison - CPD, UK**",
                    "Diploma in International Convention and Maritime Law - Certified by **Asean Online Education AOE**",
                    "Certificate in Strategic Business Management - Certified by **Asean Online Education AOE**",
                    "Diploma in Operations Management - Certified by **Asean Online Education AOE**",
                    "Certification Course: Thermal Processing of Foods: Food Packaging and Regulations - Certified by **Alison - CPD, UK**",
                    "Wareification in Ayurveda: The Science of Life  - Certified by **Alison - CPD, UK**",
                    "Effective Leadership Skills and Strategies - Certified by **Asean Online Education AOE**",
                    "Diploma in Electric Vehicle Technology - Certified by **Asean Online Education AOE**",
                    "Certification in Food and Beverage Management - Certified by **Università Bocconi, Italy**",
                    "Certification for Fundamentals of Risk Management - Certified by **World Health Organisation**",
                    "Diploma in Economics: Microeconomics - Certified by **Alison - CPD, UK**"

                  ].map((cert, index) => (
                    <div key={cert} className="flex items-center space-x-2 animate-fade-in stagger-animation whitespace-nowrap" style={{'--stagger': index} as React.CSSProperties}>
                      <Award className="w-4 h-4 text-secondary flex-shrink-0" />
                      <span className="material-body-2 text-muted-foreground">
                        {cert.split('**').map((part, i) => 
                          i % 2 === 0 ? part : <span key={i} className="font-bold text-primary">{part}</span>
                        )}
                      </span>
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