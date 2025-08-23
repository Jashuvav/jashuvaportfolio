import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "AI Report Generator for Police",
    description: "Generate structured police reports from unstructured narratives with NLP.",
    link: "https://github.com/Jashuvav/AI-Report-generator-for-police",
    tags: ["Python", "NLP", "LLM"]
  },
  {
    title: "AI Chatbot", 
    description: "Context-aware chatbot with prompt engineering and multi-turn flow.",
    link: "https://github.com/Jashuvav/aichatbot",
    tags: ["Python/JS", "LLM", "LangChain"]
  },
  {
    title: "AI Investment Project (Aptos-Quant)",
    description: "AI-assisted decentralized investment strategist on Aptos blockchain.",
    link: "https://github.com/Jashuvav/aptossecond", 
    tags: ["Aptos Move", "React", "AI"]
  },
  {
    title: "Student Management System",
    description: "Flask app with login, edit, CSV/PDF export, validations.",
    link: "https://github.com/Jashuvav/studentmanagement",
    tags: ["Flask", "MongoDB", "Bootstrap"]
  },
  {
    title: "Blockchain Wallet Application",
    description: "Web wallet for secure token transactions with history and key management.",
    link: "https://github.com/Jashuvav/blockchainwallet",
    tags: ["Web3.js", "JS"]
  },
  {
    title: "Decentralized Application (DApp)",
    description: "Blockchain DApp with on-chain transactions and TS integration.",
    link: "https://github.com/Jashuvav/dappsecond",
    tags: ["TypeScript", "Blockchain"]
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 section">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="font-title text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A collection of AI-powered solutions, blockchain applications, and full-stack web apps
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="card-3d glass border-glass-border hover:border-primary/50 group cursor-pointer"
              onClick={() => window.open(project.link, '_blank', 'noopener')}
            >
              <CardHeader className="pb-4">
                <CardTitle className="font-title text-xl text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge 
                      key={tag} 
                      variant="secondary"
                      className="bg-secondary hover:bg-secondary-hover text-secondary-foreground"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-2">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="text-accent hover:text-accent-hover hover:bg-accent/10 interactive-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(project.link, '_blank', 'noopener');
                    }}
                  >
                    <Github className="h-4 w-4 mr-2 icon-bounce" />
                    View Code
                  </Button>
                  <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-secondary transition-colors icon-bounce" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}