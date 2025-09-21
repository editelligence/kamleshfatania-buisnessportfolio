import { MaterialButton } from "@/components/ui/material-button";
import { Download, ChevronDown } from "lucide-react";
import kamleshPortrait from "@/assets/kamlesh-portrait.jpg";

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
          <div className="space-y-8 animate-slide-in-left">
            <div className="space-y-4">
              <h1 className="material-headline-2 text-foreground font-light">
                Kamlesh <span className="text-primary font-normal">Fatania</span>
              </h1>
              <div className="material-headline-5 text-muted-foreground font-light animate-fade-in-delayed">
                Senior Procurement & Supply Chain Leader
              </div>
              <div className="material-body-1 text-secondary font-medium animate-fade-in-delayed">
                Senior Joint Manager – Purchase | Dabur India Limited
              </div>
            </div>
            
            <p className="material-body-1 text-muted-foreground max-w-lg leading-relaxed animate-fade-in-delayed">
              Highly accomplished procurement and supply chain professional with over 31 years of experience across leading FMCG, pharmaceutical, chemical, and textile companies. Expert in strategic sourcing, global procurement, and operational excellence.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4 animate-fade-in-delayed">
              <MaterialButton 
                variant="default" 
                size="lg"
                onClick={() => scrollToSection('contact')}
                className="text-base px-8 hover-lift"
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
                className="text-base px-8 hover-lift"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </MaterialButton>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative flex justify-center lg:justify-end animate-slide-in-right">
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden elevation-4 material-transition hover:elevation-5 hover-lift">
                <img
                  src={kamleshPortrait}
                  alt="Kamlesh Fatania - Senior Procurement & Supply Chain Leader"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-secondary rounded-full opacity-20 float-animation"></div>
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-primary rounded-full opacity-30 float-animation" style={{animationDelay: '1s'}}></div>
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
          className="rounded-full hover-lift"
        >
          <ChevronDown className="h-6 w-6 text-muted-foreground" />
        </MaterialButton>
      </div>
    </section>
  );
};

export default Hero;