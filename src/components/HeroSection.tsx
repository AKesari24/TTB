import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import { AnimatedSection } from "@/components/AnimatedSection";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-gradient-hero"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      />
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-float"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-primary/5 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-32 left-1/4 w-12 h-12 bg-primary/10 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection animation="fade-up">
          <h1 className="text-5xl md:text-7xl font-agency font-bold mb-6 leading-tight">
            <span className="bg-gradient-primary bg-clip-text text-transparent animate-fade-up">
              Transform Your Business 
            </span>
            <br />
            <span className="text-white animate-fade-up [animation-delay:200ms]">
              
            </span>
          </h1>
        </AnimatedSection>
          
        <AnimatedSection animation="fade-up" delay={200}>
          <p className="text-white text-xl md:text-2xl text-muted-foreground mb-8 max-auto mx-auto leading-relaxed">
            <span
            style={{ color: "hsl(58, 57%, 63%)" }}
            className="font-semibold"
          >
            Welcome to The Tech Business | 
            Experts in Cost & Resource Optimization<br></br>
          </span>
          <br></br>
We specialize in helping businesses do more with less. Leveraging the latest technologies—including Artificial Intelligence—we streamline operations and reduce costs through a proven approach of Automation, Elimination, and Self-Help Tools.<br></br>

Our solutions are designed to unlock efficiency, minimize waste, and empower teams to focus on what truly matters. Whether you're scaling or refining your current operations, we provide expertise to drive measurable impact.
          </p>
        </AnimatedSection>
        
        <AnimatedSection animation="zoom-in" delay={400}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">

          </div>
        </AnimatedSection>
        

      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};