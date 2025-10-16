import { Card } from "@/components/ui/card";
import { Zap, Shield, Users, Server } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";

export const WhyUsSection = () => {
  const reasons = [
    {
      icon: <Server className="h-10 w-10" />,
      title: "Gain Share Model",
      description: "We align our success with yours, delivering measurable outcomes and shared savings through a results-driven partnership.",
      highlight: "40% Faster",
    },
    {
      icon: <Shield className="h-10 w-10" />,
      title: "Outcome Based Fee",
      description: "A risk-free model where fees are tied to real results, ensuring transparency, accountability, and guaranteed value.",
      highlight: "100% Secure",
    },
    {
      icon: <Users className="h-10 w-10" />,
      title: "Proven Track Record",
      description: "20+ certified professionals with 10+ years of average industry experience.",
      highlight: "Expert Level",
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* WHY US */}
        <AnimatedSection animation="fade-up" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Why {" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">Us?</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">

          </p>
        </AnimatedSection>

        {/* REASONS GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {reasons.map((reason, index) => (
            <AnimatedSection key={index} animation="zoom-in" delay={index * 100}>
              <Card className="p-8 bg-gradient-card border-0 shadow-lg hover:shadow-glow transition-all duration-300 group hover:-translate-y-2 h-full">
                <div className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                  {reason.icon}
                </div>
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-sm font-semibold bg-primary-light text-primary rounded-full mb-3">
                    {reason.highlight}
                  </span>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{reason.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        {/* ENGAGEMENT MODELS */}
        <AnimatedSection animation="fade-up" className="max-w-5xl mx-auto text-left">
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Our Engagement Models
            </span>
          </h3>

          <p className="text-muted-foreground text-lg mb-10 text-center leading-relaxed">
            We offer two flexible models to suit your business goals and risk appetite. 
            Both are designed to drive measurable value through cost and resource optimization 
            across your IT and operational landscape.
          </p>

          <div className="space-y-10">
            {/* Fixed Fee Model */}
            <Card className="p-8 bg-card/60 border border-border shadow-md hover:shadow-lg transition-all duration-300">
              <h4 className="text-2xl font-semibold text-foreground mb-4">
                1. Fixed Fee Model (Monthly Retainer)
              </h4>
              <p className="text-muted-foreground mb-6 italic">
                Comprehensive Assessment. Committed Savings.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>End-to-end assessment of your <em>OPEX and CAPEX</em> spends</li>
                <li>Identification of optimization opportunities across cost categories</li>
                <li>Technology-driven recommendations using <em>AI</em>, <em>automation</em>, and <em>self-help tools</em></li>
                <li>Regular reporting and tracking of progress</li>
              </ul>
              <p className="mt-4 text-muted-foreground">
                <strong>Our Commitment:</strong> Deliver <em>2.5%–5%</em> in committed cost savings based on your current spend baseline.
              </p>
              <p className="text-muted-foreground">
                <strong>Fee Structure:</strong> Fixed monthly retainer based on the size and complexity of your operations.
              </p>
              <p className="mt-3 text-primary font-medium">
                ✅ Best for clients seeking predictability and ongoing strategic partnership.
              </p>
            </Card>

            {/* Gain Share Model */}
            <Card className="p-8 bg-card/60 border border-border shadow-md hover:shadow-lg transition-all duration-300">
              <h4 className="text-2xl font-semibold text-foreground mb-4">
                2. Gain Share Model
              </h4>
              <p className="text-muted-foreground mb-6 italic">
                We Deliver the Impact. You Share the Savings.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Joint deep-dive into your <em>IT budget</em> and cost drivers</li>
                <li>Targeted cost optimization strategies implemented collaboratively</li>
                <li>Continuous support through execution and tracking of realized savings</li>
              </ul>
              <p className="mt-4 text-muted-foreground">
                <strong>Fee Structure:</strong> No upfront fees — we earn only when you save.
              </p>
              <p className="text-muted-foreground">
                <em>You keep 70%, we take 30%</em> of the actual verified savings.
              </p>
            </Card>
          </div>
        </AnimatedSection>
        
      </div>
    </section>
  );
};
