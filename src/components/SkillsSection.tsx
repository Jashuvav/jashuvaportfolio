import { Badge } from '@/components/ui/badge';

const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "Java", "SQL", "JavaScript", "TypeScript", "HTML5", "CSS3"]
  },
  {
    title: "AI/ML",
    skills: ["Deep Learning", "NLP", "RAG", "Prompt Engineering", "LLMs"]
  },
  {
    title: "Frameworks & Tools", 
    skills: ["LangChain", "React.js", "Flask", "Node.js", "Git", "VS Code"]
  },
  {
    title: "Blockchain",
    skills: ["Aptos Move", "Web3.js", "DApps"]
  }
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 section">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="font-title text-4xl md:text-5xl font-bold text-foreground mb-4">
            Technical{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="fade-in-up space-y-4">
              <h3 className="font-title text-2xl font-semibold text-foreground mb-6">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <Badge 
                    key={skill}
                    variant="outline"
                    className="bg-card hover:bg-card-hover border-accent/30 text-card-foreground hover:text-accent hover:border-accent transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-accent/30 px-4 py-2 text-sm font-medium interactive-button cursor-pointer"
                    style={{
                      background: index % 4 === 0 ? 'linear-gradient(135deg, hsl(var(--primary) / 0.1), hsl(var(--secondary) / 0.1))' :
                                 index % 4 === 1 ? 'linear-gradient(135deg, hsl(var(--secondary) / 0.1), hsl(var(--accent) / 0.1))' :
                                 index % 4 === 2 ? 'linear-gradient(135deg, hsl(var(--accent) / 0.1), hsl(var(--success) / 0.1))' :
                                 'linear-gradient(135deg, hsl(var(--success) / 0.1), hsl(var(--primary) / 0.1))'
                    }}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}