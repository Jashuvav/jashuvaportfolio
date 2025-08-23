import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Award, Github } from 'lucide-react';

const certifications = [
  { title: "CGPA", value: "8.11" },
  { title: "DSA in Java", provider: "Infosys Springboard" },
  { title: "Deep Learning", provider: "Infosys Springboard" },
  { title: "RPA", provider: "Infosys Springboard" },
  { title: "Java Programming", provider: "Infosys Springboard" },
  { title: "Open-source contributor", provider: "GitHub" }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 section">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="font-title text-4xl md:text-5xl font-bold text-foreground mb-4">
            About{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate about building next-generation AI-powered solutions
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Bio */}
          <div className="lg:col-span-2 fade-in-up">
            <Card className="glass border-glass-border h-full">
              <CardContent className="p-8">
                <div className="prose prose-lg max-w-none">
                  <p className="text-card-foreground leading-relaxed mb-6">
                    Hi, I'm <strong className="text-primary">Jashuva Vanguri</strong>, a B.Tech Computer Science student (2022–2026) passionate about AI, software engineering, and blockchain innovation.
                  </p>
                  <p className="text-card-foreground leading-relaxed mb-6">
                    I love building AI-native systems, conversational chatbots, and decentralized applications that solve real-world problems. With projects like an AI Report Generator for Police, an AI Chatbot, and an AI Investment DApp, I actively experiment with LLMs, RAG pipelines, multi-agent systems, and blockchain wallets.
                  </p>
                  <p className="text-card-foreground leading-relaxed">
                    I thrive on rapid prototyping, problem-solving, and collaboration, and I'm eager to contribute to building next-generation AI-powered tools that make data more human-friendly.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Education & Certifications */}
          <div className="space-y-8 fade-in-up">
            {/* Education */}
            <Card className="glass border-glass-border">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-title font-semibold text-card-foreground">Education</h3>
                    <p className="text-sm text-muted-foreground">B.Tech Computer Science</p>
                    <p className="text-sm text-muted-foreground">2022 - 2026</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Certifications */}
            <Card className="glass border-glass-border">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Award className="h-5 w-5 text-primary" />
                  <h3 className="font-title font-semibold text-card-foreground">Certifications</h3>
                </div>
                <div className="space-y-3">
                  {certifications.map((cert, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-card-foreground">{cert.title}</p>
                        {cert.provider && (
                          <p className="text-xs text-muted-foreground">{cert.provider}</p>
                        )}
                      </div>
                      {cert.value && (
                        <Badge variant="outline" className="text-primary border-primary/30">
                          {cert.value}
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* GitHub Stats */}
            <Card className="glass border-glass-border">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Github className="h-5 w-5 text-primary" />
                  <h3 className="font-title font-semibold text-card-foreground">Open Source</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Active contributor to open-source projects and maintainer of personal repositories
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}