import { Card } from "@/components/ui/card";

interface UseCaseCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export function UseCaseCard({ title, description, icon }: UseCaseCardProps) {
  return (
    <Card className="p-6 bg-card/50 hover:bg-card border-border/50 hover:border-primary/50 transition-all group shadow-xl">
      <div className="flex flex-col gap-4">
        <div className="h-10 w-10 rounded-lg glass border border-border/50 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <div>
          <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
        <div className="pt-4 mt-auto">
           {/* Mock Animation Preview Area */}
           <div className="h-24 rounded-lg bg-grid opacity-10 border border-dashed border-border flex items-center justify-center">
              <div className="h-8 w-8 rounded-full bg-primary/20 animate-pulse" />
           </div>
        </div>
      </div>
    </Card>
  );
}
