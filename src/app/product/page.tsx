import { FeatureCard } from "@/components/feature-card";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, 
  Brain, 
  Zap, 
  Layers, 
  History, 
  Activity, 
  ShieldCheck, 
  Cpu, 
  MonitorPlay 
} from "lucide-react";

export default function ProductPage() {
  return (
    <div className="flex flex-col gap-24 py-20">
      {/* Hero / Introduction */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <Badge variant="outline" className="px-4 py-1.5 border-primary/30 bg-primary/10 text-primary font-bold">
          Core Engine Capabilities
        </Badge>
        <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">The Foundation of Character Synthesis</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Built for speed, consistency, and depth. FrameForge combines generative vision with agentic reasoning 
          to create characters that don't just look alive—they act alive.
        </p>
      </section>

      {/* Core Components Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          <FeatureCard 
            title="Sprite Generation Engine" 
            description="Our custom diffusion models are trained specifically for 2D character assets. High-fidelity sprite sheets with multi-angle and multi-frame consistency out of the box."
            icon={<Layers className="h-6 w-6" />}
          />
          <FeatureCard 
            title="Animation Intelligence" 
            description="Emotion-aware gesture mapping. Our engine understands 'subtle' vs 'exaggerated' and adapts the frame interpolation to match the character's internal state."
            icon={<Brain className="h-6 w-6" />}
          />
          <FeatureCard 
            title="Agentic Layer" 
            description="Every character is an agent. Integrated LLM reasoning (GPT-4o/Claude-3.5) enables memory, intent mapping, and autonomous decision-making."
            icon={<Cpu className="h-6 w-6" />}
          />
          <FeatureCard 
            title="Real-time Rendering Engine" 
            description="Ultra-low latency streaming for WebGL and Canvas. Optimized for web, mobile, and game engines with automatic adaptive quality scaling."
            icon={<MonitorPlay className="h-6 w-6" />}
          />
        </div>
      </section>

      {/* Deep Dive Sections */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-32">
        {/* Section 1: Consistency */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
               <History className="h-5 w-5" />
            </div>
            <h2 className="text-3xl font-bold">Guaranteed Style Consistency</h2>
            <p className="text-muted-foreground leading-relaxed">
              Traditional generative AI struggles with temporal consistency. FrameForge uses a proprietary 
              <b> Latent Consistency Enforcement (LCE)</b> layer that locks in pixels across thousands 
              of generated frames, ensuring your character never "flickers" or changes style during movement.
            </p>
            <ul className="space-y-3">
               {["Character preservation across sessions", "Zero-shot style transfer", "Custom style fine-tuning"].map((item) => (
                 <li key={item} className="flex items-center gap-3 text-sm font-medium">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    {item}
                 </li>
               ))}
            </ul>
          </div>
          <div className="glass rounded-2xl aspect-video border border-border/50 bg-grid opacity-20 relative overflow-hidden flex items-center justify-center">
             <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
             <div className="text-primary/50 font-mono text-sm tracking-widest uppercase">Latency Benchmarks v3.2</div>
          </div>
        </div>

        {/* Section 2: Emotion mapping */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="lg:order-2 space-y-6">
            <div className="h-10 w-10 rounded-lg bg-cyan/20 flex items-center justify-center text-cyan">
               <Activity className="h-5 w-5" />
            </div>
            <h2 className="text-3xl font-bold">Intent to Animation Mapping</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our SDK doesn't just play clips. It maps high-level intent like "feeling suspicious" or 
              "delighted by news" to a blend of animation states, posture adjustments, and lip-sync.
            </p>
            <div className="p-4 rounded-xl border border-border/50 bg-card/20 font-mono text-xs text-primary/80">
               {`character.setIntent("hostile");\n// Engine automatically blends [idle] + [tensed_shoulders] + [frowning]`}
            </div>
          </div>
          <div className="glass rounded-2xl aspect-video border border-border/50 bg-grid opacity-10 relative overflow-hidden flex items-center justify-center">
             <div className="absolute inset-0 bg-gradient-to-bl from-cyan/10 to-transparent" />
             <div className="text-cyan/50 font-mono text-sm tracking-widest uppercase">Emotion Vector Map</div>
          </div>
        </div>
      </section>
    </div>
  );
}
