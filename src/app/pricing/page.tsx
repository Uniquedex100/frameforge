import { PricingCard } from "@/components/pricing-card";
import { Badge } from "@/components/ui/badge";

export default function PricingPage() {
  return (
    <div className="flex flex-col gap-24 py-20 pb-32">
      {/* Intro */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <Badge variant="outline" className="px-4 py-1.5 border-primary/30 bg-primary/10 text-primary font-bold uppercase tracking-widest text-[10px]">
          Pricing Plans
        </Badge>
        <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">Simple, Logic-Based Pricing</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Scale your character production from hobbyist projects to enterprise-grade NPC swarms. 
          Transparent usage costs based on generation volume and agent complexity.
        </p>
      </section>

      {/* Pricing Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <PricingCard 
            tier="Free" 
            price="$0" 
            description="Perfect for experimenting with character synthesis and building basic prototypes."
            cta="Get Started"
            features={[
              "1,000 sprites / month",
              "10 active agents",
              "Standard resolution (64x64)",
              "Common animation presets",
              "Community support"
            ]}
          />
          <PricingCard 
            tier="Pro" 
            price="$49" 
            description="Ideal for indie developers and small studios building interactive AI experiences."
            cta="Go Pro Now"
            popular
            features={[
              "50,000 sprites / month",
              "Unlimited active agents",
              "HD resolution (256x256)",
              "Custom animation blending",
              "Priority API access",
              "Discord support"
            ]}
          />
          <PricingCard 
            tier="Enterprise" 
            price="Custom" 
            description="Built for large-scale games, virtual worlds, and high-volume agent simulations."
            cta="Contact Sales"
            features={[
              "Unlimited sprites",
              "Dedicated inference clusters",
              "On-prem deployment options",
              "Custom style fine-tuning",
              "99.9% uptime SLA",
              "Dedicated account manager"
            ]}
          />
        </div>
      </section>

      {/* FAQ / Simple list */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-12">
            <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
         </div>
         <div className="space-y-6">
            {[
              { q: "What is a 'sprite' in your pricing?", a: "A sprite is a single frame produced by our generator. A typical idle animation consists of 8-16 sprites." },
              { q: "How do API limits work?", a: "Limits are based on successful generation requests. Failed generations or cached retrievals do not count towards your quota." },
              { q: "Can I export characters for Unity/Unreal?", a: "Yes, all tiers support exporting as sprite sheets (PNG) and metadata (JSON) compatible with major game engines." }
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-xl border border-border/50 bg-card/20">
                 <h4 className="font-bold text-sm text-foreground mb-2">{item.q}</h4>
                 <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
              </div>
            ))}
         </div>
      </section>
    </div>
  );
}
