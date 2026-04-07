"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CodeSnippetBlockProps {
  code: string;
  filename?: string;
  language?: string;
}

export function CodeSnippetBlock({ code, filename, language = "typescript" }: CodeSnippetBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl overflow-hidden glass border border-border/50 shadow-2xl">
      {filename && (
        <div className="flex items-center justify-between px-4 py-2 border-b border-border/50 bg-muted/30">
          <span className="text-xs font-mono text-muted-foreground">{filename}</span>
          <button
            onClick={copyToClipboard}
            className="p-1.5 hover:bg-accent/50 rounded-md transition-colors text-muted-foreground hover:text-foreground"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
        </div>
      )}
      <div className="relative p-6 bg-[#030303]/50">
        {!filename && (
          <button
            onClick={copyToClipboard}
            className="absolute top-4 right-4 p-1.5 hover:bg-accent/50 rounded-md transition-colors text-muted-foreground hover:text-foreground z-10"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
        )}
        <pre className="text-sm font-mono leading-relaxed overflow-x-auto selection:bg-primary/30">
          <code className="block">
            {code.split('\n').map((line, i) => {
              // Very basic syntax highlighting simulation
              const highlightedLine = line
                .replace(/(import|from|const|await|export|default|function|return|if|else|new|class)/g, '<span class="text-primary">$1</span>')
                .replace(/(createCharacter|speak|generateCharacter|generateAnimations)/g, '<span class="text-cyan">$1</span>')
                .replace(/'([^']*)'/g, '<span class="text-green-400">\'$1\'</span>')
                .replace(/"([^"]*)"/g, '<span class="text-green-400">"$1"</span>')
                .replace(/(\{|\}|\(|\)|\[|\])/g, '<span class="text-muted-foreground">$1</span>');
                
              return (
                <div key={i} className="table-row">
                  <span className="table-cell pr-4 text-muted-foreground/30 text-right select-none w-8">{i + 1}</span>
                  <span className="table-cell" dangerouslySetInnerHTML={{ __html: highlightedLine }} />
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
}
