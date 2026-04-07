"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface PromptInputProps {
  onSuggest?: (prompt: string) => void;
  loading?: boolean;
}

export function PromptInput({ onSuggest, loading }: PromptInputProps) {
  const [value, setValue] = useState("");

  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-cyan rounded-xl blur opacity-20 group-focus-within:opacity-40 transition-opacity" />
      <div className="relative flex items-center gap-2 bg-card border border-border/50 rounded-xl p-2 shadow-2xl">
        <div className="flex-1">
          <Input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. 'a sarcastic medieval knight in pixel art style'..."
            className="border-none bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-base py-6 px-4"
          />
        </div>
        <Button 
          disabled={loading || !value.trim()}
          size="lg"
          className="rounded-lg h-12 px-6 font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20"
        >
          {loading ? (
            <div className="h-5 w-5 border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin rounded-full" />
          ) : (
            <>
              Generate
              <Sparkles className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </div>
      
      <div className="mt-4 flex flex-wrap gap-2">
        {["Cyberpunk Hacker", "Forest Dryad", "Ancient Golem"].map((tag) => (
          <button
            key={tag}
            onClick={() => {
              setValue(tag);
              onSuggest?.(tag);
            }}
            className="text-xs font-medium px-3 py-1.5 rounded-full border border-border/50 bg-accent/30 text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
