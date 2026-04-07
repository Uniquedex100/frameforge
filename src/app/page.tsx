import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CharacterCanvas } from "@/components/character-canvas";
import { SpritePreviewGrid } from "@/components/sprite-preview-grid";
import { AnimationTimeline } from "@/components/animation-timeline";
import { CodeSnippetBlock } from "@/components/code-snippet-block";
import { PipelineStep } from "@/components/pipeline-step";
import { UseCaseCard } from "@/components/use-case-card";
import { 
  Sparkles, 
  Wand2, 
  Zap, 
  Cpu, 
  Box, 
  Layers, 
  Activity, 
  Code2, 
  ArrowRight,
  Gamepad2,
  GraduationCap,
  Users,
  Video,
  MonitorPlay,
  Lightbulb
} from "lucide-react";

// Re-importing PromptInput correctly
import { PromptInput as CustomPromptInput } from "@/components/prompt-input";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-20">
      {/* 1. Hero Section */}
      <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-30">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-[20%] right-[-5%] w-[30%] h-[30%] bg-cyan/20 blur-[100px] rounded-full animate-pulse [animation-duration:4s]" />
        </div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="outline" className="mb-6 px-4 py-1.5 border-primary/30 bg-primary/10 text-primary font-bold tracking-wider uppercase text-[10px] animate-fade-in">
            Now in Beta: Behavior-Driven Character Synthesis
          </Badge>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter mb-8 leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-500">
            Turn prompts into fully <br />
            <span className="bg-gradient-to-r from-primary via-violet-400 to-cyan bg-clip-text text-transparent animate-gradient-x underline decoration-primary/20 underline-offset-8">
              animated AI characters
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg lg:text-xl text-muted-foreground mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-700">
            FrameForge generates sprites, animations, and behavior-driven agents from natural language. 
            Automate your production pipeline and build embodied AI interactive experiences in minutes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-900">
            <Button size="lg" className="h-14 px-8 text-base font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-2xl shadow-primary/20 group">
              Start Building
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-base font-bold glass group">
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Live Demo Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">Experience Character Synthesis</h2>
              <p className="text-muted-foreground text-lg">
                Type a description and watch our engine synthesize a unique character with procedurally mapped animation states.
              </p>
            </div>
            <CustomPromptInput />
            <div className="grid lg:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-border/50 bg-card/20 space-y-2">
                 <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase">
                   <Activity className="h-3 w-3" />
                   Animation Graph
                 </div>
                 <AnimationTimeline />
              </div>
              <div className="p-4 rounded-xl border border-border/50 bg-card/20 space-y-2">
                 <div className="flex items-center gap-2 text-xs font-bold text-cyan uppercase">
                   <Layers className="h-3 w-3" />
                   Sprite Frames
                 </div>
                 <SpritePreviewGrid />
              </div>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/10 blur-[60px] rounded-full group-hover:opacity-100 opacity-60 transition-opacity" />
            <CharacterCanvas className="h-full w-full max-w-[500px] mx-auto shadow-[0_0_100px_rgba(var(--primary),0.1)]" />
          </div>
        </div>
      </section>

      {/* 3. Value Props Section */}
      <section className="bg-muted/30 py-24 border-y border-border/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { 
                icon: <Wand2 className="h-6 w-6" />, 
                title: "Prompt → Character", 
                desc: "Go from text to a fully realized character with style-consistent sprite sheets in seconds." 
              },
              { 
                icon: <Activity className="h-6 w-6" />, 
                title: "Real-time Animation", 
                desc: "AI-driven gesture mapping and lip-sync that responds dynamically to intent and emotion." 
              },
              { 
                icon: <Cpu className="h-6 w-6" />, 
                title: "Agent-driven Behavior", 
                desc: "Built-in LLM reasoning allows characters to make decisions and remember interactions." 
              }
            ].map((prop, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-6 p-4">
                <div className="h-16 w-16 rounded-2xl glass border border-primary/20 flex items-center justify-center text-primary glow-border">
                  {prop.icon}
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-bold">{prop.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{prop.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How it Works Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">The Synthesis Pipeline</h2>
          <p className="text-muted-foreground">End-to-end automation from natural language to runtime agent.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[24px] left-[10%] right-[10%] h-px bg-gradient-to-r from-primary/30 via-cyan/30 to-primary/30 -z-10" />
          
          <PipelineStep 
            number="1" 
            title="Linguistic Parsing" 
            description="LLM extracts personality traits, intent, and physical attributes from your prompt."
            icon={<Code2 className="h-6 w-6" />}
          />
          <PipelineStep 
            number="2" 
            title="Character Synthesis" 
            description="Generative vision models create base character shapes and consistent features."
            icon={<Sparkles className="h-6 w-6" />}
          />
          <PipelineStep 
            number="3" 
            title="Consistency Logic" 
            description="Frame/sprite generation with enforced latent consistency across animations."
            icon={<Layers className="h-6 w-6" />}
          />
          <PipelineStep 
            number="4" 
            title="Agent Mapping" 
            description="Dialogue and intent are mapped to specific animation states and emotive micro-gestures."
            icon={<Wand2 className="h-6 w-6" />}
          />
          <PipelineStep 
            number="5" 
            title="Runtime Engine" 
            description="Lightweight WebGL engine renders the character with low-latency streaming."
            icon={<MonitorPlay className="h-6 w-6" />}
          />
        </div>
      </section>

      {/* 5. Use Cases Section */}
      <section className="bg-background py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">Built for any experience</h2>
              <p className="text-muted-foreground text-lg">Replace manual pipelines with dynamic generation.</p>
            </div>
            <Button variant="outline" className="glass">Explore all cases</Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <UseCaseCard 
              title="Gaming NPCs" 
              description="Infinite variety of unique quest-givers and enemies with autonomous AI personalities."
              icon={<Gamepad2 className="h-6 w-6" />}
            />
            <UseCaseCard 
              title="AI Tutors" 
              description="Engaging, expressive avatars for personalized learning platforms and education."
              icon={<GraduationCap className="h-6 w-6" />}
            />
            <UseCaseCard 
               title="Virtual Assistants" 
               description="Humanize your customer support with agents that react visually to user concerns."
               icon={<Users className="h-6 w-6" />}
            />
            <UseCaseCard 
              title="Content Creators" 
              description="Rapidly prototype and animate characters for shorts, games, and metaverses."
              icon={<Video className="h-6 w-6" />}
            />
            <UseCaseCard 
               title="Simulations" 
               description="Populate digital twins and social simulations with thousands of unique agents."
               icon={<Zap className="h-6 w-6" />}
            />
            <UseCaseCard 
              title="Interactive Art" 
              description="Creating living, responsive digital art installations and NFT avatars."
              icon={<Lightbulb className="h-6 w-6" />}
            />
          </div>
        </div>
      </section>

      {/* 6. Developer Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="bg-primary/20 text-primary border-primary/30 uppercase tracking-widest text-[10px] py-1 px-3">For Developers</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">API-First Character Systems</h2>
              <p className="text-muted-foreground leading-relaxed">
                Integrate FrameForge into your stack with a few lines of code. Our SDK handles state sync, 
                asset streaming, and intent mapping so you can focus on building rules.
              </p>
            </div>
            <ul className="space-y-4">
              {[
                { endpoint: "/generateCharacter", desc: "Synthesizes base sheet and metadata" },
                { endpoint: "/generateAnimations", desc: "Generates custom frame deltas" },
                { endpoint: "/streamDialogue", desc: "Real-time lip-sync and emotive sync" },
                { endpoint: "/stateSync", desc: "Syncs agent memory to animation state" }
              ].map((api) => (
                <li key={api.endpoint} className="flex items-center gap-4 group cursor-default">
                  <div className="h-8 w-1 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" />
                  <div>
                    <code className="text-sm font-bold text-primary">{api.endpoint}</code>
                    <p className="text-xs text-muted-foreground mt-0.5">{api.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <CodeSnippetBlock 
            filename="example.ts"
            code={`import { createCharacter } from "frameforge";

const character = await createCharacter({
  prompt: "sarcastic medieval knight",
  style: "pixel",
  personality: "caustic",
});

// Automates lip-sync and emotive body movement
character.speak("Welcome to your lesson. Try not to fail.");

// Transition to custom behavior state
character.setState("combat_ready");`}
          />
        </div>
      </section>

      {/* 7. Final CTA Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="relative rounded-[2.5rem] overflow-hidden p-8 lg:p-20 text-center glass border border-primary/20">
          {/* Background Highlight */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 blur-[150px] -z-10" />
          
          <h2 className="text-4xl lg:text-6xl font-bold tracking-tighter mb-8 leading-tight">
            Ready to forge your <br className="hidden sm:block" /> first AI agent?
          </h2>
          <p className="mx-auto max-w-xl text-lg text-muted-foreground mb-12">
            Join 2,000+ developers building the future of embodied AI. No manual pipelines, just pure synthesis.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-14 px-10 text-base font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-2xl shadow-primary/20">
              Start Building Now
            </Button>
            <Button size="lg" variant="ghost" className="h-14 px-10 text-base font-bold hover:bg-white/5 transition-colors">
              Talk to Sales
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
