import { useCountUp } from "@/hooks/useCountUp";
import { Card } from "@/components/ui/card";

interface CounterCardProps {
  number: number;
  suffix?: string;
  label: string;
  description?: string;
  className?: string;
}

export const CounterCard = ({ 
  number, 
  suffix = "", 
  label, 
  description,
  className = ""
}: CounterCardProps) => {
  const { count, ref } = useCountUp({ end: number, duration: 2500 });

  return (
    <Card className={`p-8 text-center bg-gradient-card border-0 shadow-lg hover:shadow-glow transition-all duration-300 ${className}`}>
      <div ref={ref} className="space-y-3">
        <div className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent animate-count-up">
          {count}{suffix}
        </div>
        <h3 className="text-xl font-semibold text-foreground">
          {label}
        </h3>
        {description && (
          <p className="text-muted-foreground text-sm">
            {description}
          </p>
        )}
      </div>
    </Card>
  );
};