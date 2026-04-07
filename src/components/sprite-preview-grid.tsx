"use client";

import { Badge } from "@/components/ui/badge";

interface SpritePreviewGridProps {
  frames?: number;
  activeFrame?: number;
}

export function SpritePreviewGrid({ frames = 8, activeFrame = 0 }: SpritePreviewGridProps) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {Array.from({ length: frames }).map((_, i) => (
        <div
          key={i}
          className={`relative aspect-square rounded-lg border flex items-center justify-center transition-all overflow-hidden ${
            i === activeFrame
              ? "border-primary bg-primary/10 glow-border"
              : "border-border/50 bg-muted/20 hover:bg-muted/40"
          }`}
        >
          <div className="absolute top-1 left-1">
            <span className="text-[8px] font-mono font-bold text-muted-foreground/50">#{i + 1}</span>
          </div>
          {/* Mock Sprite Frame */}
          <div className={`w-8 h-8 rounded-sm bg-primary/20 ${i === activeFrame ? "animate-pulse" : ""}`} />
          
          {i === activeFrame && (
            <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
          )}
        </div>
      ))}
      <div className="col-span-4 mt-2 flex items-center justify-between">
        <span className="text-[10px] font-mono text-muted-foreground">8 frames • 64x64px</span>
        <Badge variant="outline" className="text-[8px] h-4 uppercase font-bold tracking-tighter bg-primary/5 border-primary/20 text-primary">
          Consistent
        </Badge>
      </div>
    </div>
  );
}
