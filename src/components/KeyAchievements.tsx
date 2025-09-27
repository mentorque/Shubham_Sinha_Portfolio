import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { TrendingUp, DollarSign, Clock, Users, Zap, Target } from "lucide-react";

const KeyAchievements = () => {
  const achievements = [
    {
      title: "Optimized Trading Efficiency",
      description: "Improved Wells Fargo’s Prime Services application using Angular, .NET, Spring Boot, MVC, and Oracle to enhance risk and margin calculations, boosting trading efficiency by over 10% across multiple asset classes.",
      icon: <TrendingUp className="w-8 h-8" />,
      company: "Wells Fargo",
      category: "Business Impact",
      gradient: "from-green-500 to-emerald-500",
      metrics: ["10% Efficiency Gain", "Prime Services", "Multi-Asset Classes"]
    },
    {
      title: "AI-Driven Risk Analytics",
      description: "Collaborated with cross-functional teams to integrate AI-powered analytics, enabling real-time decision-making and improving risk assessment accuracy by 20%, strengthening the financial risk management framework.",
      icon: <Zap className="w-8 h-8" />,
      company: "Wells Fargo",
      category: "AI/ML",
      gradient: "from-blue-500 to-cyan-500",
      metrics: ["20% Risk Accuracy", "Real-Time Analytics", "AI Integration"]
    },
    {
      title: "Automation & Workflow Optimization",
      description: "Led automation initiatives that reduced manual processing time by 25%, cut trade latency by 20%, and improved system scalability to handle 2x more transactions during peak market volatility.",
      icon: <Clock className="w-8 h-8" />,
      company: "Wells Fargo",
      category: "Process Improvement",
      gradient: "from-purple-500 to-pink-500",
      metrics: ["25% Time Reduction", "2x Scalability", "Workflow Automation"]
    },
    {
      title: "Voice-Based AI Tutor Platform",
      description: "Built a context-aware doubt resolution system, enabling instant learner support and reducing confusion by 40% during live sessions. Designed the complete UI/UX flow, improving accessibility and usability.",
      icon: <DollarSign className="w-8 h-8" />,
      company: "Personal Project",
      category: "Project Delivery",
      gradient: "from-orange-500 to-red-500",
      metrics: ["40% Confusion Reduction", "Context-Aware AI", "UI/UX Design"]
    },
    {
      title: "Enterprise-Grade Banking Platform",
      description: "Designed a secure, scalable banking app handling 50,000+ users concurrently with advanced security protocols and role-based access control, achieving 99% system reliability using React, .NET, and SQL Server.",
      icon: <Target className="w-8 h-8" />,
      company: "Personal Project",
      category: "Full-Stack Development",
      gradient: "from-indigo-500 to-blue-500",
      metrics: ["50K+ Users", "Secure Banking App", "99% Reliability"]
    },
    {
      title: "Research & Community Impact",
      description: "Coauthored a research paper on sarcasm detection in product reviews (F1 score 0.76) and co-founded Vistaar, empowering 1,000+ students through workshops, debates, and creative writing competitions.",
      icon: <Users className="w-8 h-8" />,
      company: "Research & Vistaar",
      category: "Research & Leadership",
      gradient: "from-teal-500 to-green-500",
      metrics: ["F1 Score 0.76", "1,000+ Students", "Workshops & Events"]
    }
  ];

  const getGradientClasses = (gradient: string) => {
    return `bg-gradient-to-br ${gradient}`;
  };

  return (
    <section id="achievements" className="py-24 px-4 bg-gray-900">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
            Key <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Achievements</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Measurable impact delivered through innovative technical solutions 
            and strategic problem-solving across enterprise systems.
          </p>
        </div>

        <div className="relative">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {achievements.map((achievement, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="card-gradient border-primary/20 shadow-elevated hover:shadow-lg transition-all group overflow-hidden h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`p-3 rounded-xl ${getGradientClasses(achievement.gradient)} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                          {achievement.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant="secondary" className="text-xs">
                              {achievement.category}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {achievement.company}
                            </Badge>
                          </div>
                          <h3 className="text-xl font-bold text-foreground group-hover:text-gradient transition-colors">
                            {achievement.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {achievement.description}
                      </p>

                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-foreground">Key Metrics</h4>
                        <div className="flex flex-wrap gap-2">
                          {achievement.metrics.map((metric, metricIndex) => (
                            <Badge key={metricIndex} variant="outline" className="text-xs">
                              {metric}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 md:left-4" />
            <CarouselNext className="right-2 md:right-4" />
          </Carousel>
          
          <div className="flex justify-center gap-2 mt-6 md:hidden">
            {achievements.map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 rounded-full bg-muted-foreground/30"
              />
            ))}
          </div>
        </div>

        <div className="mt-16">
          <Card className="card-gradient border-primary/20 shadow-elevated">
            <CardContent className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">10%</div>
                  <div className="text-sm text-muted-foreground">Efficiency Gain</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">20%</div>
                  <div className="text-sm text-muted-foreground">Risk Accuracy</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">25%</div>
                  <div className="text-sm text-muted-foreground">Time Reduction</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">50K+</div>
                  <div className="text-sm text-muted-foreground">Users Impacted</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default KeyAchievements;
