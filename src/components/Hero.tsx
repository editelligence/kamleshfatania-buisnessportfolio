import { useState, useEffect } from "react";
import { MaterialButton } from "@/components/ui/material-button";
import { Download, ChevronDown } from "lucide-react";
import kamleshPortrait from "@/assets/kamlesh-portrait.jpg";
import { Recommendations } from "./Recommendations";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const businessThoughts = [
    "Transforming procurement strategies for sustainable growth",
    "Building resilient supply chains in a dynamic global market",
    "Optimizing costs through strategic sourcing excellence",
    "Leveraging technology for procurement innovation",
    "Creating value through supplier relationship management",
    "Driving operational efficiency in global supply chains",
    "Implementing data-driven procurement solutions",
    "Navigating international trade complexities with expertise",
    "Fostering sustainable procurement practices",
    "Maximizing ROI through strategic cost management",
    "Enhancing supply chain visibility and transparency",
    "Developing robust vendor evaluation frameworks",
    "Streamlining procurement processes for better outcomes",
    "Building agile supply chain networks",
    "Leading digital transformation in procurement",
    "Optimizing inventory management strategies",
    "Creating sustainable competitive advantages",
    "Driving innovation through strategic partnerships",
    "Implementing risk management best practices",
    "Achieving operational excellence through automation",
    "Developing future-ready supply chain solutions",
    "Maximizing value through contract optimization",
    "Building ethical and responsible supply chains",
    "Leveraging AI for smarter procurement decisions",
    "Creating efficient procurement ecosystems",
    "Optimizing global sourcing strategies",
    "Implementing sustainable cost reduction initiatives",
    "Driving procurement transformation",
    "Enhancing supplier collaboration and innovation",
    "Building robust quality management systems",
    "Optimizing end-to-end supply chain operations",
    "Creating value through strategic negotiations",
    "Implementing e-procurement solutions",
    "Developing strategic category management",
    "Optimizing logistics and distribution networks",
    "Building strong vendor relationships",
    "Implementing procurement best practices",
    "Driving continuous improvement initiatives",
    "Enhancing procurement team capabilities",
    "Creating sustainable sourcing strategies",
    "Optimizing procurement performance metrics",
    "Building strategic supplier alliances",
    "Implementing cost control measures",
    "Developing procurement center of excellence",
    "Optimizing purchase order management",
    "Building efficient approval workflows",
    "Implementing spend analytics solutions",
    "Driving procurement compliance",
    "Enhancing procurement risk management",
    "Creating value through strategic sourcing"
  ];

  const [currentThoughtIndex, setCurrentThoughtIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentThoughtIndex((prevIndex) => 
        prevIndex === businessThoughts.length - 1 ? 0 : prevIndex + 1
      );
    }, 6000); // Change every 6 seconds

    return () => clearInterval(interval);
  }, []);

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
                variant="default" 
                size="lg"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/docs/kamlesh-fatania-resume.pdf';
                  link.setAttribute('download', 'kamlesh-fatania-resume.pdf');
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="text-base px-8 hover-lift bg-blue-600 hover:bg-blue-700 transition-all duration-300 active:scale-95 transform"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </MaterialButton>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative flex justify-center lg:justify-end animate-slide-in-right">
            <div className="relative">
              <div className="space-y-4">
                <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden elevation-4 material-transition hover:elevation-5 hover-lift">
                  <img
                    src={kamleshPortrait}
                    alt="Kamlesh Fatania - Senior Procurement & Supply Chain Leader"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex justify-center">
                  <Recommendations
                    trigger={
                      <MaterialButton 
                        variant="default" 
                        size="lg"
                        className="text-base px-8 hover-lift bg-blue-500 hover:bg-blue-600 transition-all duration-300 active:scale-95 transform"
                      >
                        View Recommendations
                      </MaterialButton>
                    }
                  />
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-secondary rounded-full opacity-20 float-animation"></div>
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-primary rounded-full opacity-30 float-animation" style={{animationDelay: '1s'}}></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Business Thoughts Carousel */}
      <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 w-full max-w-2xl px-4">
        <div className="text-center">
          <div className="relative h-12 overflow-hidden">
            {businessThoughts.map((thought, index) => (
              <div
                key={index}
                className={`absolute w-full transition-all duration-1000 transform ${
                  currentThoughtIndex === index
                    ? "translate-y-0 opacity-100"
                    : "translate-y-full opacity-0"
                }`}
              >
                <p className="text-lg text-muted-foreground/80 italic">{thought}</p>
              </div>
            ))}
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