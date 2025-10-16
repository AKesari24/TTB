import { Card } from "@/components/ui/card";
import { Users, Target, Lightbulb, Award } from "lucide-react";
import teamImage from "@/assets/team-collaboration.jpg";
import { AnimatedSection } from "@/components/AnimatedSection";

export const AboutSection = () => {


  return (
    <section id="about" className="py-24 bg-tech-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fade-up" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About <span className="bg-gradient-primary bg-clip-text text-transparent">The Tech Business</span>
          </h2>
          <p className="text-xl text-muted-foreground  mx-auto">
At The Tech Business, we are at the very beginning of our journey—but beginnings are where the strongest roots are planted. With a clear sense of purpose, we are here to create value, drive growth, and generate wealth for every organization that chooses to partner with us.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <AnimatedSection animation="slide-in-left">
            <img 
              src={teamImage} 
              alt="The Tech Business team collaborating" 
              className="rounded-2xl shadow-lg w-full h-96 object-cover hover-lift transition-transform duration-500"
            />
          </AnimatedSection>
          
          <AnimatedSection animation="slide-in-right" delay={200}>
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-foreground">
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
With over 28 years of proven leadership experience, including more than two decades in a global corporation, the company brings unmatched expertise in IT operations, infrastructure management, process optimization, and digital transformation. Having led large-scale global IT initiatives, managed multimillion-dollar budgets, and built business-aligned IT models that deliver measurable impact, the leadership has been recognized with multiple prestigious awards. 
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The mission is clear: to help businesses optimize costs, streamline processes, and leverage technology for sustainable growth. With a track record of successfully leading global teams, navigating complex challenges, and delivering transformative outcomes, the company excels in turning intricate, multi-layered processes into simplified, automated, and future-ready solutions. By combining deep industry insights with innovation, every solution is designed not only to meet today’s needs but also to build a resilient foundation for tomorrow. At the core lies a commitment to excellence, customer success, and continuous innovation—delivering unmatched value to clients and driving sustainable growth in an ever-evolving business landscape


              </p>
            </div>
          </AnimatedSection>
        </div>

      </div>
    </section>
  );
};