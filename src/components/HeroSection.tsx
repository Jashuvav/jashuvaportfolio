import { Button } from '@/components/ui/button';
import { ChevronDown, Download, Eye } from 'lucide-react';
import jashuvaPotrait from '/lovable-uploads/b5ac55b3-33b0-4b31-99ea-f144b354c61e.png';

export default function HeroSection() {
  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 section">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 fade-in-up">
            <div className="space-y-4">
              <h1 className="font-title text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Jashuva
                </span>
                .
              </h1>
              <div className="font-title text-xl md:text-2xl text-primary font-medium">
                AI Enthusiast • Software Developer • Blockchain Explorer  
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                Turning ideas into AI-powered solutions and clean, scalable web apps.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={scrollToProjects}
                size="lg"
                className="interactive-button text-primary-foreground font-semibold px-8 py-6 text-lg group border-0"
              >
                <Eye className="mr-2 h-5 w-5 icon-bounce group-hover:translate-x-1" />
                View Projects
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.open('/resume.pdf', '_blank')}
                className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground px-8 py-6 text-lg group interactive-button"
              >
                <Download className="mr-2 h-5 w-5 icon-bounce group-hover:translate-y-1" />
                View Resume
              </Button>
            </div>
          </div>
          
          {/* Right Content - Portrait */}
          <div className="flex justify-center lg:justify-end fade-in-up">
            <div className="relative float-animation">
              <div className="w-80 h-80 rounded-full overflow-hidden neon-border">
                <img 
                  src={jashuvaPotrait} 
                  alt="Jashuva Vanguri - AI Enthusiast & Software Developer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {/* Multi-colored Glow Effect */}
              <div className="absolute inset-0 w-80 h-80 rounded-full bg-gradient-to-r from-primary/30 via-secondary/20 to-accent/30 blur-2xl -z-10 animate-pulse"></div>
              <div className="absolute inset-0 w-80 h-80 rounded-full bg-gradient-to-l from-warning/20 via-success/10 to-primary/20 blur-3xl -z-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-primary" />
        </div>
      </div>
    </section>
  );
}