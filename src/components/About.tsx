import { MaterialCard, MaterialCardContent, MaterialCardHeader, MaterialCardTitle } from "@/components/ui/material-card";
import { TrendingUp, Users, Target, Award } from "lucide-react";

const About = () => {
  const achievements = [
    {
      icon: TrendingUp,
      title: "Revenue Growth",
      description: "Led initiatives that generated $50M+ in additional revenue for Fortune 500 clients"
    },
    {
      icon: Users,
      title: "Team Leadership",
      description: "Managed cross-functional teams of 25+ professionals across multiple continents"
    },
    {
      icon: Target,
      title: "Strategic Projects",
      description: "Successfully delivered 100+ strategic transformation projects on time and budget"
    },
    {
      icon: Award,
      title: "Industry Recognition",
      description: "Recognized as 'Consultant of the Year' by Business Excellence Awards 2023"
    }
  ];

  return (
    <section id="about" className="py-20 bg-surface">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="material-headline-3 text-foreground mb-4">About Me</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="material-body-1 text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              With over a decade of experience in strategic consulting and digital transformation, 
              I help organizations unlock their potential and drive meaningful change in today's 
              rapidly evolving business landscape.
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Bio Section */}
            <div className="space-y-6">
              <div>
                <h3 className="material-headline-5 text-foreground mb-4">My Journey</h3>
                <div className="space-y-4 text-muted-foreground material-body-1">
                  <p>
                    My passion for strategic thinking began during my MBA at Wharton, where I discovered 
                    the power of data-driven decision making. Since then, I've had the privilege of working 
                    with industry leaders across technology, finance, and manufacturing sectors.
                  </p>
                  <p>
                    My approach combines rigorous analytical frameworks with creative problem-solving, 
                    ensuring that strategic initiatives not only make sense on paper but drive real, 
                    measurable impact for organizations and their stakeholders.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="material-headline-5 text-foreground mb-4">Core Expertise</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "Strategic Planning", 
                    "Digital Transformation", 
                    "Change Management", 
                    "Data Analytics",
                    "Process Optimization", 
                    "Executive Coaching", 
                    "Market Analysis", 
                    "Innovation Strategy"
                  ].map((skill) => (
                    <div key={skill} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="material-body-2 text-muted-foreground">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats/Education Section */}
            <div className="space-y-6">
              <div>
                <h3 className="material-headline-5 text-foreground mb-4">Education & Certifications</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <div className="material-headline-6 text-foreground">MBA in Strategy & Finance</div>
                    <div className="material-body-2 text-muted-foreground">Wharton School, University of Pennsylvania</div>
                    <div className="material-body-2 text-primary">Magna Cum Laude, 2014</div>
                  </div>
                  <div className="border-l-4 border-secondary pl-4">
                    <div className="material-headline-6 text-foreground">BS in Industrial Engineering</div>
                    <div className="material-body-2 text-muted-foreground">Stanford University</div>
                    <div className="material-body-2 text-secondary">Dean's List, 2012</div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="material-headline-5 text-foreground mb-4">Professional Certifications</h3>
                <div className="space-y-2">
                  {[
                    "Certified Management Consultant (CMC)",
                    "Project Management Professional (PMP)",
                    "Lean Six Sigma Black Belt",
                    "Google Cloud Professional"
                  ].map((cert) => (
                    <div key={cert} className="flex items-center space-x-2">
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
              <MaterialCard key={index} elevation={2} className="text-center hover:scale-105 material-transition">
                <MaterialCardHeader className="pb-4">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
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