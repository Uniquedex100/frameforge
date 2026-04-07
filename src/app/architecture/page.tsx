import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { 
  Zap, 
  ArrowDown, 
  Database, 
  Cpu, 
  Network, 
  Infinity, 
  ShieldCheck, 
  Workflow,
  Server
} from "lucide-react";

export default function ArchitecturePage() {
  return (
    <div className="flex flex-col gap-24 py-20 pb-32">
      {/* Intro */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <Badge variant="outline" className="px-4 py-1.5 border-primary/30 bg-primary/10 text-primary font-bold">
          System Design
        </Badge>
        <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">Designed for Infinite Embodiment</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Explore the engine that powers real-time character synthesis at scale. A focus on low-latency 
          inference and deterministic frame generation.
        </p>
      </section>

      {/* System Diagram (Styled HTML) */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative p-12 glass rounded-[2rem] border border-border/50 shadow-[0_0_100px_rgba(var(--primary),0.05)]">
           <div className="grid grid-cols-1 md:grid-cols-1 gap-12 text-center max-w-2xl mx-auto">
              
              {/* Step 1 */}
              <div className="p-6 rounded-xl border border-primary/20 bg-primary/5 relative">
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">User Prompt</Badge>
                <p className="text-sm font-mono mt-2">"Sarcastic medieval knight..."</p>
              </div>

              <div className="flex justify-center -my-6">
                 <ArrowDown className="text-muted-foreground/30 animate-pulse" />
              </div>

              {/* Step 2 */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-xl border border-border bg-card/50 flex flex-col items-center gap-3">
                   <Cpu className="h-6 w-6 text-primary" />
                   <h4 className="text-xs font-bold uppercase tracking-widest">LLM Parser</h4>
                   <p className="text-[10px] text-muted-foreground">Intent Extraction</p>
                </div>
                <div className="p-6 rounded-xl border border-border bg-card/50 flex flex-col items-center gap-3">
                   <Database className="h-6 w-6 text-cyan" />
                   <h4 className="text-xs font-bold uppercase tracking-widest">MemStore</h4>
                   <p className="text-[10px] text-muted-foreground">Vector Retrieval</p>
                </div>
              </div>

              <div className="flex justify-center -my-6">
                 <ArrowDown className="text-muted-foreground/30 animate-pulse" />
              </div>

              {/* Step 3 */}
              <div className="p-8 rounded-xl border border-primary/40 bg-primary/10 glow-border group relative">
                <div className="absolute inset-0 bg-primary opacity-5 animate-pulse rounded-xl" />
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">Character Generator</Badge>
                <h4 className="text-sm font-bold uppercase tracking-tighter mb-2">Latent Diffusion Pipeline</h4>
                <div className="flex justify-center gap-2 mt-4">
                   {[1,2,3,4].map(i => <div key={i} className="h-6 w-1 rounded-full bg-primary/40" />)}
                </div>
              </div>

              <div className="flex justify-center -my-6">
                 <ArrowDown className="text-muted-foreground/30 animate-pulse" />
              </div>

              {/* Step 4 */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-xl border border-border bg-card/50 flex flex-col items-center gap-3">
                   <Workflow className="h-6 w-6 text-primary" />
                   <h4 className="text-[10px] font-bold uppercase tracking-widest">Animation Graph</h4>
                </div>
                <div className="p-6 rounded-xl border border-border bg-card/50 flex flex-col items-center gap-3">
                   <Server className="h-6 w-6 text-cyan" />
                   <h4 className="text-[10px] font-bold uppercase tracking-widest">Frame Synthesizer</h4>
                </div>
              </div>

              <div className="flex justify-center -my-6">
                 <ArrowDown className="text-muted-foreground/30 animate-pulse" />
              </div>

              {/* Step 5 */}
              <div className="p-6 rounded-xl border border-cyan/40 bg-cyan/10 relative overflow-hidden group">
                <div className="absolute inset-0 bg-grid opacity-20" />
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cyan text-black">Runtime Engine</Badge>
                <div className="flex items-center justify-center gap-6 mt-2">
                   <div className="text-[10px] font-mono">WebGL</div>
                   <div className="text-[10px] font-mono text-muted-foreground">|</div>
                   <div className="text-[10px] font-mono">Unity</div>
                   <div className="text-[10px] font-mono text-muted-foreground">|</div>
                   <div className="text-[10px] font-mono">Canvas</div>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* Technical Innovations */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
           <h2 className="text-3xl font-bold tracking-tight">Technical Highlights</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
           {[
             { title: "LCE Layer", desc: "Latent consistency enforcement ensuring style-locked frame generation.", icon: <ShieldCheck /> },
             { title: "Delta Frames", desc: "Generating only the pixel differences between frames (10x faster inference).", icon: <Zap /> },
             { title: "Streaming Pipeline", desc: "Real-time animation streaming with under 50ms total glass-to-glass latency.", icon: <Infinity /> },
             { title: "Hybrid Inference", desc: "Edge rendering combined with cloud synthesis for high-fidelity assets.", icon: <Network /> }
           ].map((item, i) => (
             <Card key={i} className="p-6 bg-card/30 border-border/50 hover:border-primary/50 transition-all group">
                <div className="h-10 w-10 rounded-lg glass border border-primary/20 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                   {item.icon}
                </div>
                <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
             </Card>
           ))}
        </div>
      </section>
    </div>
  );
}
