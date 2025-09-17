import { Button } from '@/components/ui/button';
import { Github, Linkedin, Download } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          {/* Left - Branding */}
          <div className="flex items-center space-x-4">
            <div className="font-title font-bold text-xl text-primary">
              Jashuva.dev
            </div>
            <div className="text-muted-foreground">
              © {currentYear} All rights reserved
            </div>
          </div>
          
          {/* Right - Links */}
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => window.open('/resume.pdf', '_blank')}
              className="hover:bg-primary/10 hover:text-primary transition-colors"
            >
              <Download className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => window.open('https://github.com/your-username', '_blank', 'noopener')}
              className="hover:bg-primary/10 hover:text-primary transition-colors"
            >
              <Github className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => window.open('https://linkedin.com/in/your-profile', '_blank', 'noopener')}
              className="hover:bg-primary/10 hover:text-primary transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}