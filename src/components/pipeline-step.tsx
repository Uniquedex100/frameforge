interface PipelineStepProps {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export function PipelineStep({ number, title, description, icon }: PipelineStepProps) {
  return (
    <div className="relative group">
      <div className="absolute -left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 to-transparent md:hidden" />
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl glass border border-primary/30 text-primary font-bold shadow-lg shadow-primary/10 group-hover:bg-primary/10 transition-colors">
            {icon}
          </div>
          <div className="text-[10px] font-mono font-bold text-primary uppercase tracking-[0.2em]">Step {number}</div>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
