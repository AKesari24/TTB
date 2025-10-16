import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Cloud, 
  Smartphone, 
  Globe, 
  Database, 
  Shield, 
  Cpu,
  ArrowRight,
  Workflow,
  RefreshCw,
  TrendingUp,
  Users,
  ShieldCheck,
  Target,
  Briefcase
} from "lucide-react";

export const SolutionsSection = () => {
  const solutions = [
    {
      icon: <Cpu className="h-12 w-12" />,
      title: "Automation & AI",
      description: "Driving smart automation and AI solutions to streamline operations, reduce manual effort, and accelerate outcomes.",
      features: [
        "AI-Powered Digital Assistants",
        "Digital Workspace Automation",
        "Self-Help Tools",
        "Improved Accuracy & Efficiency",
        "Faster Business Outcomes"
      ],
      popular: false,
      leftAlign: true
    },
    {
      icon: <Workflow className="h-12 w-12" />,
      title: <p className="no-justify">Process Mapping & Reengineering</p>,
      description: "Redesigning workflows and eliminating inefficiencies to maximize operational performance.",
      features: [
        "ITSM Implementation (Asset Mangaement)",
        "Workflow Redesign",
        "Streamlined Operations",
        "Agility & Consistency",
        "Waste Reduction",
      ],
      popular: false
    },
    {
      icon: <TrendingUp className="h-12 w-12" />,
      title: "Resource & Cost Optimization Strategy",
      description: "Partnering with businesses to cut costs, improve productivity, and unlock growth opportunities.",
      features: [
        "Overhead Reduction",
        "Efficiency Gains",
        "Productivity Enhancement",
        "Growth-Focused Strategies"
      ],
      popular: false,
      leftAlign: true
    },
    {
      icon: <Users className="h-12 w-12" />,
      title: "Mentoring Startups",
      description: "Supporting entrepreneurs with proven frameworks, insights, and hands-on guidance to accelerate success.",
      features: [
        "Strategic Mentorship",
        "Idea Refinement",
        "Sustainable Business Models",
        "Growth Acceleration"
      ],
      popular: false,
      leftAlign: true
    },
    {
      icon: <ShieldCheck className="h-12 w-12" />,
      title: <p className="no-justify">Vendor Governance & Compliance Frameworks</p>,
      description: "Ensuring vendor performance, compliance, and audit readiness with robust governance frameworks.",
      features: [
        "Vendor Performance Models",
        "Audit Ready Organizations",
        "Regulatory Compliance",
        "Software & Endpoint Compliance"
      ],
      popular: false
    },
    {
      icon: <Target className="h-12 w-12" />,
      title: <p className="no-justify">Business Continuity & Cyber Resilience</p>,
      description: "Building resilient systems with comprehensive BCP/DRP strategies and compliance-driven recovery plans.",
      features: [
        "BCP/DRP Strategy",
        "Cyber Resiliance & Insurance ",
        "Covering financial losses from cyberattacks, data theft, and fraud",
        "Supporting legal and regulatory compliance costs",
        "Providing access to expert response teams for recovery"
      ],
      popular: false
    }
  ];

  return (
    <section id="solutions" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="bg-gradient-primary bg-clip-text text-transparent">Offerings</span>
          </h2>
          <p className="text-xl text-muted-foreground mx-auto"></p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <Card 
              key={index}
              className={`p-8 bg-gradient-card border-0 shadow-lg hover:shadow-glow transition-all duration-300 relative animate-scale-up ${
                solution.popular ? 'ring-2 ring-primary' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {solution.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-primary mb-6">
                {solution.icon}
              </div>
              
              <h3 className={`text-2xl font-bold text-foreground mb-4 ${solution.leftAlign ? "text-left" : "text-center"}`}>
                {solution.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {solution.description}
              </p>
              
              <ul className="space-y-2 mb-8">
                {solution.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
