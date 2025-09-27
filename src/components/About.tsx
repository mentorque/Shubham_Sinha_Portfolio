import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Cloud, Database, Zap } from "lucide-react";

const About = () => {
  const skillCategories = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Languages",
      skills: ["C#", "Java", "Python", "JavaScript", "TypeScript"]
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Backend Frameworks",
      skills: [".NET", "Spring Boot", "Django", "MVC", "REST", "SQL"]
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Frontend Frameworks",
      skills: ["Angular", "React", "Bootstrap", "HTML", "CSS"]
    },
    {
      icon: <Cloud className="w-6 h-6" />,
      title: "Cloud & DevOps",
      skills: ["Azure", "Docker", "Kubernetes", "Jenkins", "Harness"]
    }
  ];

  return (
    <section id="about" className="py-24 px-4 bg-gray-800">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
            About <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Software Engineer with 2+ years of experience in Fintech, AI/ML, and Full-Stack Development.
            Skilled in building scalable and secure systems with .NET, Angular, Python, and SQL. 
            Experienced in optimizing trading systems, developing high-performance backend services, 
            and applying AI/ML to real-time data.
          </p>
        </div>

        {/* Professional Summary */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="card-gradient border-primary/20 shadow-elevated">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-gradient">Professional Summary</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  At Wells Fargo Prime Services, optimized trading systems by improving risk and margin calculations 
                  with Angular, .NET, Spring Boot, and Oracle, boosting efficiency by <span className="text-accent font-semibold">10%+</span>.
                </p>
                <p>
                  Enhanced risk evaluation features and integrated 
                  <span className="text-primary font-semibold"> AI-powered real-time analytics</span>, improving risk assessment accuracy by 20%.
                </p>
                <p>
                  Implemented performance improvements that accelerated margin calculation by 15%, 
                  strengthening compliance and improving client satisfaction.
                </p>
                <p>
                  Automated workflows, reducing manual effort by 25%, cutting trade latency by 20%, 
                  and scaling systems to handle 2x more transactions during peak volatility.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Skills */}
        <div className="space-y-8">
          <h3 className="text-3xl font-bold text-center">
            Areas of <span className="text-gradient">Expertise</span>
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => (
              <Card key={index} className="card-gradient border-primary/20 shadow-elevated hover:shadow-lg transition-all hover:scale-105 group">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-primary group-hover:text-accent transition-colors">
                      {category.icon}
                    </div>
                    <h4 className="font-bold text-lg">{category.title}</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Core Concepts */}
        <div className="mt-12 text-center">
          <h4 className="text-xl font-semibold mb-4 text-muted-foreground">Core Concepts</h4>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "System Design",
              "Distributed Systems",
              "Microservices",
              "Event-Driven Architecture",
              "Algorithms",
              "Data Structures",
              "Natural Language Processing",
              "Computer Vision",
              "Large Language Models"
            ].map((concept, index) => (
              <Badge key={index} variant="outline" className="text-sm px-4 py-2">
                {concept}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
