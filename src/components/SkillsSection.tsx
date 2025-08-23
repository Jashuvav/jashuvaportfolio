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
                    className="bg-card hover:bg-card-hover border-primary/30 text-card-foreground hover:text-primary hover:border-primary transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-primary/20 px-4 py-2 text-sm font-medium"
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