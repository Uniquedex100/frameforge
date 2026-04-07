"use client";

import { Play, Pause, SkipBack, SkipForward, Layers } from "lucide-react";
import { Slider } from "@/components/ui/slider";

export function AnimationTimeline() {
  return (
    <div className="glass border border-border/50 rounded-xl p-4 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 p-1 bg-muted/50 rounded-md border border-border/50">
            <button className="p-1 hover:bg-accent rounded-sm text-muted-foreground hover:text-foreground transition-colors">
              <SkipBack className="h-3 w-3" />
            </button>
            <button className="p-1.5 bg-primary rounded-sm text-primary-foreground shadow-lg shadow-primary/20">
              <Pause className="h-3 w-3 fill-current" />
            </button>
            <button className="p-1 hover:bg-accent rounded-sm text-muted-foreground hover:text-foreground transition-colors">
              <SkipForward className="h-3 w-3" />
            </button>
          </div>
          <div className="hidden sm:block">
             <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground">Timeline: [Idle_Anim_01]</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-[10px] font-mono font-medium text-muted-foreground">
            <span className="text-foreground">0:12</span> / 1.00s
          </div>
          <button className="flex items-center gap-1.5 px-2 py-1 bg-accent/50 hover:bg-accent rounded-md border border-border/50 transition-colors">
            <Layers className="h-3 w-3 text-primary" />
            <span className="text-[10px] font-bold text-foreground">Graph</span>
          </button>
        </div>
      </div>

      <div className="relative h-12 flex items-center bg-muted/20 rounded-md border border-border/50 overflow-hidden">
        {/* Playhead Scrubber */}
        <div className="absolute top-0 bottom-0 w-0.5 bg-primary z-10 left-[12%]">
           <div className="absolute -top-1 -left-1 w-2.5 h-2.5 rounded-full bg-primary shadow-lg shadow-primary/40" />
        </div>
        
        {/* Frames */}
        <div className="flex gap-1 px-1 h-full items-center opacity-30">
          {Array.from({ length: 48 }).map((_, i) => (
            <div key={i} className={`h-6 w-1 rounded-full ${i % 8 === 0 ? "h-8 bg-muted-foreground" : "bg-muted-foreground/30"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
