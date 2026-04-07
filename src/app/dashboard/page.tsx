import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { CharacterCanvas } from "@/components/character-canvas";
import { SpritePreviewGrid } from "@/components/sprite-preview-grid";
import { AnimationTimeline } from "@/components/animation-timeline";
import { CodeSnippetBlock } from "@/components/code-snippet-block";
import { 
  Wand2, 
  Activity, 
  Settings2, 
  Download, 
  Plus, 
  Play, 
  Save, 
  Cpu, 
  MessageSquare, 
  Search,
  Layers,
  Gamepad2,
  Workflow
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background/50">
      {/* Search / Sub-nav bar */}
      <div className="border-b border-border/50 bg-card/20 p-4">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-4 w-full max-w-md">
            <div className="relative w-full">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
               <Input className="pl-9 h-9 text-xs glass border-border/50" placeholder="Search characters, agents, assets..." />
            </div>
          </div>
          <div className="flex gap-2">
            <button className="h-9 w-9 glass border-border/50 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
               <Settings2 className="h-4 w-4" />
            </button>
            <button className="h-9 flex items-center gap-2 px-4 bg-primary text-primary-foreground font-bold text-xs rounded-md shadow-lg shadow-primary/10">
               <Plus className="h-4 w-4" />
               New Character
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 mx-auto max-w-7xl w-full p-4 lg:p-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
           <div>
              <h1 className="text-2xl font-bold tracking-tight">Studio Dashboard</h1>
              <p className="text-sm text-muted-foreground">Manage your character synthesis and agent behaviors.</p>
           </div>
           <div className="flex items-center gap-2">
              <Badge variant="outline" className="h-7 text-[10px] font-bold border-primary/20 bg-primary/5 text-primary">PROJECT_ID: FFG-724</Badge>
              <Badge variant="outline" className="h-7 text-[10px] font-bold">API_KEY: ACTIVE</Badge>
           </div>
        </div>

        <Tabs defaultValue="studio" className="space-y-6">
          <TabsList className="bg-card/30 border border-border/50 p-1">
            <TabsTrigger value="studio" className="text-xs font-bold gap-2">
              <Wand2 className="h-3.5 w-3.5" />
              Character Studio
            </TabsTrigger>
            <TabsTrigger value="timeline" className="text-xs font-bold gap-2">
              <Activity className="h-3.5 w-3.5" />
              Animation Timeline
            </TabsTrigger>
            <TabsTrigger value="agent" className="text-xs font-bold gap-2">
              <Cpu className="h-3.5 w-3.5" />
              Agent Editor
            </TabsTrigger>
            <TabsTrigger value="export" className="text-xs font-bold gap-2">
              <Download className="h-3.5 w-3.5" />
              Exports
            </TabsTrigger>
          </TabsList>

          {/* 1. Character Studio Tab */}
          <TabsContent value="studio" className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="grid lg:grid-cols-3 gap-6">
               <div className="lg:col-span-2 space-y-6">
                  <div className="glass border border-border/50 rounded-xl p-6 space-y-4">
                     <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Prompt Editor</h3>
                     <textarea 
                        className="w-full min-h-[120px] bg-background/50 border border-border/50 rounded-lg p-4 text-sm font-mono focus:ring-1 focus:ring-primary outline-none transition-all"
                        placeholder="Define your character style, clothing, and features..."
                        defaultValue="Sarcastic medieval knight, worn steel armor with violet sigils, weathered cloak, pixel art style, high contrast, rim lighting."
                     />
                     <div className="flex justify-between items-center">
                        <div className="flex gap-2">
                           {["Fantasy", "Sci-Fi", "Cyberpunk", "Horror"].map(tag => (
                             <Badge key={tag} variant="secondary" className="text-[10px] cursor-pointer hover:bg-primary/20">{tag}</Badge>
                           ))}
                        </div>
                        <button className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground font-bold text-sm rounded-lg shadow-xl shadow-primary/20">
                           <Save className="h-4 w-4" />
                           Commit Changes
                        </button>
                     </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                     <div className="glass border border-border/50 rounded-xl p-6 space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Base Sheet</h3>
                        <SpritePreviewGrid frames={12} activeFrame={2} />
                     </div>
                     <div className="glass border border-border/50 rounded-xl p-6 space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Emotive Vectors</h3>
                        <div className="space-y-4">
                           {["Anger", "Joy", "Suspicion", "Exhaustion"].map(emote => (
                              <div key={emote} className="space-y-1.5">
                                 <div className="flex justify-between text-[10px] font-mono">
                                    <span>{emote}</span>
                                    <span className="text-primary">82%</span>
                                 </div>
                                 <div className="h-1 w-full bg-muted rounded-full">
                                    <div className="h-full bg-primary rounded-full transition-all" style={{ width: emote === 'Suspicion' ? '82%' : '20%' }} />
                                 </div>
                              </div>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
               <div className="space-y-6">
                  <CharacterCanvas className="shadow-2xl" prompt="Sarcastic medieval knight..." />
                  <div className="glass border border-border/50 rounded-xl p-6 space-y-4">
                     <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Metadata</h3>
                     <div className="grid grid-cols-2 gap-4 text-[10px] font-mono">
                        <div className="text-muted-foreground">UID:</div>
                        <div className="text-primary text-right">CH_FFG_9092</div>
                        <div className="text-muted-foreground">VERSION:</div>
                        <div className="text-primary text-right">v1.2.4-stable</div>
                        <div className="text-muted-foreground">LATENT_SEED:</div>
                        <div className="text-primary text-right">8829-XJ-01</div>
                     </div>
                     <Separator className="bg-border/50" />
                     <button className="w-full flex items-center justify-center gap-2 py-2 glass hover:bg-white/5 transition-colors text-xs font-bold rounded-lg border-border/50">
                        <Play className="h-3 w-3" />
                        Preview All States
                     </button>
                  </div>
               </div>
            </div>
          </TabsContent>

          {/* 2. Timeline Tab */}
          <TabsContent value="timeline" className="animate-in fade-in zoom-in-95 duration-300">
             <div className="glass border border-border/50 rounded-xl p-8 flex flex-col gap-8 min-h-[400px] justify-center items-center text-center">
                <AnimationTimeline />
                <div className="max-w-md space-y-2">
                   <h3 className="font-bold">Layered State Editor</h3>
                   <p className="text-xs text-muted-foreground">
                      Our engine automatically interpolates between these frames. You are viewing the RAW sprite layer 
                      before the WebGL smoothing pass.
                   </p>
                </div>
             </div>
          </TabsContent>

          {/* 3. Agent Editor Tab */}
          <TabsContent value="agent" className="animate-in fade-in zoom-in-95 duration-300">
             <div className="grid lg:grid-cols-2 gap-8">
                <div className="glass border border-border/50 rounded-xl p-6 space-y-6">
                   <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Reasoning Logic</h3>
                      <Badge className="bg-cyan/20 text-cyan border-cyan/30 text-[9px]">Llama-3-Agent-Sync</Badge>
                   </div>
                   <div className="space-y-4">
                      {[
                        { q: "User gives non-answer", a: "Sneer and repeat question causticly" },
                        { q: "User mentions the 'Shadow Realm'", a: "Drop armor stance, show fear animation" },
                        { q: "Combat initiated", a: "Switch to 'Berserk' sprite cycle immediately" }
                      ].map((rule, i) => (
                        <div key={i} className="p-3 rounded-lg bg-background/50 border border-border/50 flex flex-col gap-1">
                           <span className="text-[10px] font-bold text-muted-foreground uppercase">IF {rule.q}</span>
                           <span className="text-[11px] font-mono text-primary">THEN {rule.a}</span>
                        </div>
                      ))}
                      <button className="w-full py-2 border border-dashed border-border/50 rounded-lg text-[10px] font-bold text-muted-foreground hover:bg-white/5 transition-colors">
                         + Add Behavior Rule
                      </button>
                   </div>
                </div>
                <div className="glass border border-border/50 rounded-xl p-6 space-y-6 bg-[#030303]/50">
                   <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-primary" />
                      <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Live Inference Logs</h3>
                   </div>
                   <div className="font-mono text-[10px] space-y-2 overflow-y-auto max-h-[300px] text-muted-foreground">
                      <p><span className="text-cyan">[12:44:01]</span> System: Initializing behavior tree...</p>
                      <p><span className="text-cyan">[12:44:02]</span> Memory: Retrieved fact "User owns the Silver Key".</p>
                      <p><span className="text-primary">[12:44:05]</span> Logic: Mapping "Curious" intent to animation "Fidget_L".</p>
                      <p><span className="text-green-500">[12:44:07]</span> Render: Streaming 48 delta frames (12ms).</p>
                      <p className="animate-pulse">_</p>
                   </div>
                </div>
             </div>
          </TabsContent>

          {/* 4. Export Tab */}
          <TabsContent value="export" className="animate-in fade-in zoom-in-95 duration-300">
             <div className="grid sm:grid-cols-3 gap-6">
                {[
                   { name: "Raw Sprite Sheets", size: "12.4 MB", ext: "PNG", icon: <Layers /> },
                   { name: "Agent Behavior Graph", size: "1.2 MB", ext: "JSON", icon: <Workflow /> },
                   { name: "Unity Engine Bundle", size: "45.0 MB", ext: "UNITYPACKAGE", icon: <Gamepad2 className="h-6 w-6" /> }
                ].map((exp, i) => (
                   <Card key={i} className="p-6 bg-card/30 border-border/50 hover:bg-card/50 transition-all cursor-pointer group">
                      <div className="h-12 w-12 rounded-xl glass border border-border/50 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                         {exp.icon}
                      </div>
                      <h4 className="font-bold mb-1 text-sm">{exp.name}</h4>
                      <p className="text-[10px] text-muted-foreground mb-4">{exp.size} • {exp.ext}</p>
                      <button className="w-full py-2 bg-muted hover:bg-muted-foreground/10 text-[10px] font-bold rounded-lg transition-colors">
                         Download Asset
                      </button>
                   </Card>
                ))}
             </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

