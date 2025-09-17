import { Button } from '@/components/ui/button';
import { ChevronDown, Download, Eye } from 'lucide-react';
import rohitPortrait from '@/assets/rohit-portrait.jpg';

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
                Web Developer • AI Enthusiast • Software Developer • Blockchain Explorer  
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
              <div className="w-96 h-96 overflow-hidden relative" style={{
                clipPath: 'polygon(25% 0%, 75% 2%, 95% 18%, 98% 45%, 92% 70%, 85% 88%, 65% 98%, 35% 100%, 12% 95%, 3% 78%, 0% 55%, 5% 25%, 18% 8%)'
              }}>
                <img 
                  src={rohitPortrait} 
                  alt="Rohit - Web Developer & AI Enthusiast & Software Developer"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                />
                {/* Neon outline */}
                <div className="absolute inset-0 border-4 border-cyan-400 shadow-[0_0_20px_#00ffff,inset_0_0_20px_#00ffff] animate-pulse" style={{
                  clipPath: 'polygon(25% 0%, 75% 2%, 95% 18%, 98% 45%, 92% 70%, 85% 88%, 65% 98%, 35% 100%, 12% 95%, 3% 78%, 0% 55%, 5% 25%, 18% 8%)'
                }}></div>
                {/* Secondary neon glow */}
                <div className="absolute inset-0 border-2 border-purple-400 shadow-[0_0_15px_#a855f7,inset_0_0_15px_#a855f7] animate-pulse" style={{
                  clipPath: 'polygon(25% 0%, 75% 2%, 95% 18%, 98% 45%, 92% 70%, 85% 88%, 65% 98%, 35% 100%, 12% 95%, 3% 78%, 0% 55%, 5% 25%, 18% 8%)',
                  animationDelay: '0.5s'
                }}></div>
              </div>
              {/* Multi-colored Glow Effect */}
              <div className="absolute inset-0 w-96 h-96 bg-gradient-to-r from-cyan-400/40 via-purple-400/30 to-pink-400/40 blur-2xl -z-10 animate-pulse" style={{
                clipPath: 'polygon(20% 0%, 80% 3%, 97% 20%, 100% 50%, 95% 75%, 80% 92%, 60% 100%, 30% 98%, 8% 92%, 0% 72%, 2% 48%, 8% 20%)'
              }}></div>
              <div className="absolute inset-0 w-96 h-96 bg-gradient-to-l from-blue-400/30 via-green-400/20 to-yellow-400/30 blur-3xl -z-20 animate-pulse" style={{ 
                animationDelay: '1s',
                clipPath: 'polygon(30% 0%, 70% 5%, 90% 25%, 95% 55%, 88% 80%, 75% 95%, 45% 100%, 20% 95%, 5% 80%, 0% 50%, 8% 20%, 22% 5%)'
              }}></div>
              {/* Extra outer glow */}
              <div className="absolute inset-0 w-96 h-96 bg-gradient-to-tr from-cyan-300/20 via-purple-300/15 to-pink-300/20 blur-4xl -z-30 animate-pulse" style={{ 
                animationDelay: '1.5s',
                clipPath: 'polygon(15% 0%, 85% 8%, 100% 30%, 100% 70%, 85% 100%, 50% 100%, 15% 95%, 0% 70%, 0% 30%)'
              }}></div>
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