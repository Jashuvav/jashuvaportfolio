import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, Github, Linkedin, Copy, CheckCircle, Send, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "vangurijashuva@gmail.com",
    href: "mailto:vangurijashuva@gmail.com",
    copyable: true
  },
  {
    icon: Phone,
    label: "Phone", 
    value: "+91 7288028047",
    href: "tel:+917288028047",
    copyable: true
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/your-username",
    href: "https://github.com/your-username",
    copyable: false
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/your-profile", 
    href: "https://linkedin.com/in/your-profile",
    copyable: false
  }
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const mailtoLink = `mailto:vangurijashuva@gmail.com?subject=Portfolio Contact from ${formData.name}&body=Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
    
    window.location.href = mailtoLink;
    
    toast({
      title: "Opening email client...",
      description: "Your message will be sent via your default email client.",
    });
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedItem(label);
      toast({
        title: "Copied to clipboard!",
        description: `${label} has been copied to your clipboard.`,
      });
      
      setTimeout(() => {
        setCopiedItem(null);
      }, 2000);
    });
  };

  return (
    <section id="contact" className="py-20 section">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="font-title text-4xl md:text-5xl font-bold text-foreground mb-4">
            Get In{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Let's discuss your next AI project or collaboration opportunity
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8 fade-in-up">
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <Card key={index} className="glass border-glass-border hover:border-primary/50 transition-all duration-300 card-3d">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`p-3 rounded-lg ${
                            index === 0 ? 'bg-primary/20' :
                            index === 1 ? 'bg-secondary/20' :
                            index === 2 ? 'bg-accent/20' :
                            'bg-success/20'
                          }`}>
                            <Icon className={`h-5 w-5 icon-bounce ${
                              index === 0 ? 'text-primary' :
                              index === 1 ? 'text-secondary' :
                              index === 2 ? 'text-accent' :
                              'text-success'
                            }`} />
                          </div>
                          <div>
                            <p className="font-medium text-card-foreground">{info.label}</p>
                            <a 
                              href={info.href}
                              target={info.copyable ? undefined : "_blank"}
                              rel={info.copyable ? undefined : "noopener noreferrer"}
                              className="text-muted-foreground hover:text-accent transition-colors"
                            >
                              {info.value}
                            </a>
                          </div>
                        </div>
                        {info.copyable ? (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => copyToClipboard(info.value, info.label)}
                            className="hover:bg-primary/10 interactive-button"
                          >
                            {copiedItem === info.label ? (
                              <CheckCircle className="h-4 w-4 text-success icon-bounce" />
                            ) : (
                              <Copy className="h-4 w-4 text-muted-foreground icon-bounce" />
                            )}
                          </Button>
                        ) : (
                          <Sparkles className="h-4 w-4 text-warning icon-bounce" />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="fade-in-up">
            <Card className="glass border-glass-border">
              <CardHeader>
                <CardTitle className="font-title text-2xl text-card-foreground">Send a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-card-foreground">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="bg-input border-border text-foreground"
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-card-foreground">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="bg-input border-border text-foreground"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-card-foreground">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="bg-input border-border text-foreground resize-none"
                      placeholder="Tell me about your project or just say hello!"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full interactive-button text-primary-foreground font-semibold py-6 group"
                  >
                    <Send className="mr-2 h-4 w-4 icon-bounce group-hover:translate-x-1" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}