"use client";

import { useEffect, useState } from "react";

interface CharacterCanvasProps {
  prompt?: string;
  className?: string;
}

export function CharacterCanvas({ prompt, className }: CharacterCanvasProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (prompt) {
      setIsGenerating(true);
      const timer = setTimeout(() => setIsGenerating(false), 800);
      return () => clearTimeout(timer);
    }
  }, [prompt]);

  return (
    <div className={`relative aspect-square rounded-2xl overflow-hidden glass glow-border group ${className}`}>
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      
      {/* Character Rendering Area */}
      <div className="absolute inset-0 flex items-center justify-center">
        {isGenerating ? (
          <div className="flex flex-col items-center gap-4">
            <div className="relative h-24 w-24">
              <div className="absolute inset-0 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
              <div className="absolute inset-2 rounded-full border-4 border-cyan/20 border-t-cyan animate-spin [animation-duration:1.5s]" />
            </div>
            <p className="text-sm font-mono text-primary animate-pulse">SYNTHESIZING AGENT...</p>
          </div>
        ) : (
          <div className="relative group/sprite">
            {/* Mock Character Sprite */}
            <div className="relative h-48 w-48 animate-bounce-sprite">
               {/* Visual proxy for an AI character */}
               <svg viewBox="0 0 100 100" className="w-full h-full text-primary drop-shadow-[0_0_15px_rgba(var(--primary),0.5)]">
                 {/* Body */}
                 <rect x="35" y="30" width="30" height="40" rx="4" fill="currentColor" opacity="0.9" />
                 {/* Head */}
                 <circle cx="50" cy="22" r="12" fill="currentColor" />
                 {/* Eyes */}
                 <circle cx="46" cy="20" r="2" fill="black" />
                 <circle cx="54" cy="20" r="2" fill="black" />
                 {/* Mouth */}
                 <path d="M 45 26 Q 50 29 55 26" stroke="black" strokeWidth="1.5" fill="none" />
                 {/* Arms */}
                 <rect x="25" y="35" width="10" height="25" rx="2" fill="currentColor" opacity="0.7" />
                 <rect x="65" y="35" width="10" height="25" rx="2" fill="currentColor" opacity="0.7" />
                 {/* Legs */}
                 <rect x="38" y="70" width="10" height="15" rx="2" fill="currentColor" opacity="0.8" />
                 <rect x="52" y="70" width="10" height="15" rx="2" fill="currentColor" opacity="0.8" />
               </svg>
            </div>
            
            {/* Status Indicator */}
            <div className="absolute -top-12 -right-12 glass border border-primary/30 rounded-lg px-3 py-1.5 flex items-center gap-2 animate-float">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-mono font-bold text-primary italic uppercase tracking-widest">Active State: Idle</span>
            </div>
          </div>
        )}
      </div>

      {/* Control Overlay */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
        <div className="space-y-1">
          <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-tighter">Current Agent</p>
          <p className="text-sm font-semibold truncate max-w-[200px]">
            {prompt || "Knight Prototype v1"}
          </p>
        </div>
        <div className="flex gap-1.5">
           {[1, 2, 3].map(i => (
             <div key={i} className="h-1 w-4 rounded-full bg-primary/20 group-hover:bg-primary/40 transition-colors" />
           ))}
        </div>
      </div>
    </div>
  );
}
