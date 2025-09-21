import { MaterialButton } from "@/components/ui/material-button";
import { Download, ChevronDown } from "lucide-react";
import heroPortrait from "@/assets/hero-portrait.jpg";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-surface-variant relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="material-headline-2 text-foreground font-light">
                Alex <span className="text-primary font-normal">Thompson</span>
              </h1>
              <div className="material-headline-5 text-muted-foreground font-light">
                Business Strategist & Digital Transformation Expert
              </div>
            </div>
            
            <p className="material-body-1 text-muted-foreground max-w-lg leading-relaxed">
              Empowering organizations to navigate digital transformation and achieve sustainable growth through strategic innovation and data-driven insights. 10+ years of executive consulting experience.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <MaterialButton 
                variant="default" 
                size="lg"
                onClick={() => scrollToSection('contact')}
                className="text-base px-8"
              >
                Get In Touch
              </MaterialButton>
              
              <MaterialButton 
                variant="outline" 
                size="lg"
                onClick={() => {
                  // In a real app, this would trigger a download
                  console.log('Downloading resume...');
                }}
                className="text-base px-8"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </MaterialButton>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden elevation-4 material-transition hover:elevation-5">
                <img
                  src={heroPortrait}
                  alt="Alex Thompson - Business Strategist"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-secondary rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-primary rounded-full opacity-30 animate-pulse delay-300"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <MaterialButton
          variant="ghost"
          size="icon"
          onClick={() => scrollToSection('about')}
          className="rounded-full"
        >
          <ChevronDown className="h-6 w-6 text-muted-foreground" />
        </MaterialButton>
      </div>
    </section>
  );
};

export default Hero;