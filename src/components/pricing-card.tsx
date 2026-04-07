import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PricingCardProps {
  tier: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export function PricingCard({ tier, price, description, features, cta, popular }: PricingCardProps) {
  return (
    <Card className={`relative p-8 flex flex-col h-full bg-card/30 border-border/50 shadow-2xl transition-all hover:translate-y-[-4px] ${popular ? 'glow-border border-primary/40 bg-primary/[0.03]' : ''}`}>
      {popular && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground border-none px-3 py-1 font-bold text-[10px] tracking-widest uppercase">
          Most Popular
        </Badge>
      )}
      
      <div className="mb-6">
        <h3 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-2">{tier}</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold tracking-tight">{price}</span>
          {price !== "Custom" && <span className="text-muted-foreground text-sm">/mo</span>}
        </div>
        <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>

      <div className="space-y-4 mb-8 flex-1">
        {features.map((feature) => (
          <div key={feature} className="flex items-start gap-3 text-sm">
            <div className="mt-1 h-4 w-4 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <Check className="h-2.5 w-2.5 text-primary" strokeWidth={4} />
            </div>
            <span className="text-muted-foreground/80">{feature}</span>
          </div>
        ))}
      </div>

      <Button 
        className={`w-full py-6 font-bold shadow-lg ${popular ? 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-primary/20' : 'bg-muted hover:bg-muted/80 text-foreground'}`}
      >
        {cta}
      </Button>
    </Card>
  );
}
