import { useState } from 'react';
import { VibeLayout } from '@/components/vibe-layout';
import { Rocket, Flag, MapPin, Zap } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from '@/components/ui/badge';
import { use3DTilt } from '@/hooks/use-3d-tilt';
import { cn } from '@/lib/utils';

const MILESTONES = [
  { 
    year: '2025', 
    title: 'The Singularity', 
    desc: 'Integration of biological and digital consciousness.', 
    icon: Zap, 
    color: 'text-yellow-400',
    details: "The barrier between user and interface dissolves. Direct neural uplinks allow for thought-based navigation and creation. VibeID becomes the primary protocol for digital existence."
  },
  { 
    year: '2024', 
    title: 'VibeID Launch', 
    desc: 'Initial deployment of the universal identity protocol.', 
    icon: Rocket, 
    color: 'text-cyan-400',
    details: "VibeID v1.0 is released to the public. Features include cross-platform identity synchronization, biometric encryption, and the first iteration of the 'Vibe' aesthetic engine."
  },
  { 
    year: '2023', 
    title: 'Foundation', 
    desc: 'Establishing core architectural principles.', 
    icon: Flag, 
    color: 'text-purple-400',
    details: "The team gathers in a remote bunker to define the axioms of the new internet. The 'Vibe Manifesto' is written, prioritizing aesthetics, privacy, and user agency above all else."
  },
  { 
    year: '2022', 
    title: 'Inception', 
    desc: 'Concept generation and prototype testing.', 
    icon: MapPin, 
    color: 'text-pink-400',
    details: "A loose collective of designers and hackers experiment with generative UI. The first 'Vibe' prototype is born—a chaotic, beautiful mess of glitch art and functional components."
  },
];

function MilestoneItem({ item, index, onClick }: { item: typeof MILESTONES[0], index: number, onClick: () => void }) {
  const { ref, style } = use3DTilt<HTMLDivElement>({
    maxRotation: 5,
    scale: 1.05,
    perspective: 1000,
    axis: 'x' // Only tilt vertically for these
  });

  const isEven = index % 2 === 0;

  return (
    <div 
      className={cn("relative flex items-center justify-between group cursor-pointer perspective-1000", isEven ? 'flex-row' : 'flex-row-reverse')}
      onClick={onClick}
    >
      
      {/* Content */}
      <div 
        ref={ref}
        style={style}
        className={cn("w-[45%] transition-all duration-500", isEven ? 'text-right' : 'text-left')}
      >
        <div className="text-8xl font-bold text-white/5 mb-[-20px] relative z-0 mix-blend-overlay transform-style-3d">
          <span className="translate-z-[-20px]">{item.year}</span>
        </div>
        <div className="relative z-10 transform-style-3d">
          <h3 className={cn("text-3xl font-bold mb-2 drop-shadow-[0_0_10px_rgba(0,0,0,0.5)] translate-z-10", item.color)}>{item.title}</h3>
          <p className="text-muted-foreground text-lg leading-relaxed translate-z-5">{item.desc}</p>
        </div>
      </div>

      {/* Node */}
      <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#0B1026] border-2 border-primary z-10 shadow-[0_0_30px_var(--primary)] flex items-center justify-center group-hover:scale-125 transition-transform duration-300">
        <div className="absolute inset-0 rounded-full bg-primary opacity-20 animate-ping" />
        <item.icon className={cn("w-5 h-5 transition-transform duration-300 group-hover:rotate-12", item.color)} />
      </div>

      {/* Spacer */}
      <div className="w-[45%]" />
      
      {/* Connector Line (Horizontal) */}
      <div className={cn(
        "absolute top-1/2 w-[45%] h-px bg-gradient-to-r from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500",
        isEven ? 'right-[50%]' : 'left-[50%]'
      )} />
      
    </div>
  );
}

export default function JourneyZone() {
  const [selectedMilestone, setSelectedMilestone] = useState<typeof MILESTONES[0] | null>(null);

  return (
    <VibeLayout>
      <div className="min-h-screen pt-32 px-6 pb-20 max-w-5xl mx-auto relative">
        
        {/* Background Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 perspective-1000">
          <div className="absolute top-[10%] left-[20%] w-2 h-2 bg-white rounded-full animate-float duration-[3s] opacity-20 shadow-[0_0_10px_white]" />
          <div className="absolute top-[40%] right-[20%] w-3 h-3 bg-primary rounded-full animate-float duration-[5s] opacity-20 shadow-[0_0_15px_var(--primary)]" />
          <div className="absolute bottom-[20%] left-[30%] w-2 h-2 bg-secondary rounded-full animate-float duration-[4s] opacity-20 shadow-[0_0_10px_var(--secondary)]" />
        </div>

        <h1 className="text-5xl md:text-8xl font-serif font-medium mb-24 text-center bg-gradient-to-b from-white to-white/20 bg-clip-text text-transparent drop-shadow-2xl">The Trajectory</h1>

        <div className="relative">
          {/* Central Beam */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-primary/50 to-transparent -translate-x-1/2 shadow-[0_0_20px_var(--primary)]">
            <div className="absolute inset-0 bg-primary/20 blur-sm" />
          </div>

          <div className="space-y-32">
            {MILESTONES.map((item, i) => (
              <MilestoneItem 
                key={i} 
                item={item} 
                index={i} 
                onClick={() => setSelectedMilestone(item)} 
              />
            ))}
          </div>
        </div>

        <Dialog open={!!selectedMilestone} onOpenChange={(open) => !open && setSelectedMilestone(null)}>
          <DialogContent className="bg-[#0B1026]/95 border-white/10 text-white backdrop-blur-xl max-w-lg shadow-3d-primary">
            {selectedMilestone && (
              <>
                <DialogHeader>
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="outline" className={cn("font-mono text-lg border-white/20", selectedMilestone.color)}>
                      {selectedMilestone.year}
                    </Badge>
                    <selectedMilestone.icon className={cn("w-6 h-6", selectedMilestone.color)} />
                  </div>
                  <DialogTitle className="text-3xl font-bold">{selectedMilestone.title}</DialogTitle>
                  <DialogDescription className="sr-only">
                    Details about {selectedMilestone.title} in {selectedMilestone.year}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="py-4 text-muted-foreground leading-relaxed">
                  {selectedMilestone.details}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

      </div>
    </VibeLayout>
  );
}
