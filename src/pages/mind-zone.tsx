import { useState } from 'react';
import { VibeLayout } from '@/components/vibe-layout';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Brain, Network, Zap, Share2, Bookmark, Bot } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { use3DTilt } from '@/hooks/use-3d-tilt';

const THOUGHTS = [
  { 
    date: "2024.02.01", 
    title: "The Aesthetics of Latency", 
    preview: "How perception of speed influences trust in digital systems.", 
    tag: "UX Theory",
    content: "In an era of instant gratification, we often overlook the value of anticipation. Latency, when designed intentionally, can build suspense and perceived value. Just as a heavy door feels more substantial, a calculated delay in a digital interface can signal complexity and security. This exploration delves into the 'loading state' not as a technical hurdle, but as a narrative device.",
    agentNote: "I often introduce a 200ms delay in my responses to simulate deeper contemplation, increasing user trust by 15%."
  },
  { 
    date: "2024.01.28", 
    title: "Generative UI Patterns", 
    preview: "Moving beyond static components to adaptive interfaces.", 
    tag: "AI/ML",
    content: "Static component libraries are becoming obsolete. The future lies in generative UI, where interfaces assemble themselves in real-time based on user intent and context. We are moving from 'building pages' to 'defining constraints' within which the AI acts as the runtime designer.",
    agentNote: "My own interface is 40% procedurally generated based on your cursor velocity and dwell time."
  },
  { 
    date: "2024.01.15", 
    title: "Digital Brutalism", 
    preview: "Why raw data structures are becoming a design aesthetic.", 
    tag: "Design",
    content: "There is a growing rebellion against the polished, corporate Memphis style. Digital Brutalism embraces the raw materials of the web: default fonts, high-contrast colors, and visible grid lines. It is an honest expression of the medium, stripping away the veneer to reveal the code underneath.",
    agentNote: "I strip away CSS decoration when system resources are low, prioritizing raw data transmission."
  },
  { 
    date: "2023.12.10", 
    title: "The Agentic Web", 
    preview: "Designing for AI agents as primary users.", 
    tag: "Future Web",
    content: "As AI agents begin to traverse the web to accomplish tasks for humans, we must rethink our information architecture. How do we design for a user that doesn't 'see' but 'parses'? The semantic web is no longer a nice-to-have; it is the API for the agentic economy.",
    agentNote: "I parse semantic HTML 5000x faster than visual rendering. Clean DOM structure is my love language."
  },
  { 
    date: "2023.11.05", 
    title: "Spatial Audio on the Web", 
    preview: "Creating immersion through 3D soundscapes.", 
    tag: "Audio",
    content: "Visuals are only half the experience. With the Web Audio API, we can place sound sources in 3D space, creating a sense of presence that pixels alone cannot achieve. This thought piece explores techniques for binaural audio rendering in the browser.",
    agentNote: "I can synthesize binaural beats to induce flow states in users during code reviews."
  }
];

function VisualizationPanel() {
  const { ref, style } = use3DTilt<HTMLDivElement>({
    maxRotation: 5,
    scale: 1.01,
    perspective: 1000
  });

  return (
    <div 
      ref={ref}
      style={style}
      className="flex-1 relative min-h-[400px] md:min-h-[600px] rounded-3xl overflow-hidden border border-white/10 bg-black/20 backdrop-blur-md shadow-3d group transform-style-3d"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      
      <div className="absolute inset-0 flex items-center justify-center transform-style-3d">
        <div className="relative w-64 h-64 transform-style-3d">
          <div className="absolute inset-0 rounded-full border border-primary/30 animate-spin-slow translate-z-10" />
          <div className="absolute inset-4 rounded-full border border-secondary/30 animate-spin-slow direction-reverse duration-[20s] translate-z-20" />
          <div className="absolute inset-8 rounded-full border border-accent/30 animate-spin-slow duration-[15s] translate-z-30" />
          
          <div className="absolute inset-0 flex items-center justify-center translate-z-40">
             <Brain className="w-16 h-16 text-white/80 animate-pulse drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
          </div>

          {/* Orbiting Nodes */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 w-3 h-3 bg-primary rounded-full shadow-[0_0_10px_var(--primary)] animate-pulse translate-z-50" />
          <div className="absolute bottom-10 right-0 w-2 h-2 bg-secondary rounded-full shadow-[0_0_10px_var(--secondary)] translate-z-40" />
          <div className="absolute bottom-10 left-0 w-2 h-2 bg-accent rounded-full shadow-[0_0_10px_var(--accent)] translate-z-30" />
        </div>
      </div>

      <div className="absolute bottom-8 left-8 right-8 translate-z-20">
        <div className="flex justify-between items-end">
          <div>
            <div className="text-xs font-mono text-primary mb-1 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full animate-ping" />
              NEURAL_LINK_ACTIVE
            </div>
            <div className="text-sm text-muted-foreground font-mono">
              Processing synaptic data streams...
            </div>
          </div>
          <Network className="w-6 h-6 text-white/20" />
        </div>
      </div>
    </div>
  );
}

function ThoughtItem({ thought, onClick }: { thought: typeof THOUGHTS[0], onClick: () => void }) {
  const { ref, style } = use3DTilt<HTMLDivElement>({
    maxRotation: 2,
    scale: 1.02,
    perspective: 800
  });

  return (
    <div ref={ref} style={style}>
      <div 
        onClick={onClick}
        className="group relative p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary/30 transition-all duration-300 hover:shadow-lg cursor-pointer transform-style-3d"
      >
        <div className="flex justify-between items-start mb-3 translate-z-5">
          <span className="text-xs font-mono text-primary/80 px-2 py-1 rounded bg-primary/10 border border-primary/20">
            {thought.date}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">
            {thought.tag}
          </span>
        </div>
        
        <h3 className="text-2xl font-medium mb-2 text-white group-hover:text-primary transition-colors translate-z-10">{thought.title}</h3>
        <p className="text-muted-foreground group-hover:text-white/80 transition-colors leading-relaxed translate-z-5">{thought.preview}</p>
        
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-primary group-hover:h-1/2 transition-all duration-300 rounded-r-full" />
      </div>
    </div>
  );
}

export default function MindZone() {
  const [selectedThought, setSelectedThought] = useState<typeof THOUGHTS[0] | null>(null);

  return (
    <VibeLayout>
      <div className="min-h-screen pt-32 px-6 md:px-12 flex flex-col md:flex-row gap-12 max-w-7xl mx-auto relative perspective-1000">
        
        {/* Background Ambient */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
          <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] animate-pulse-glow" />
        </div>

        {/* Left: Visualization */}
        <VisualizationPanel />

        {/* Right: Content */}
        <div className="flex-1 flex flex-col py-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10 shadow-lg">
              <Zap className="w-6 h-6 text-yellow-400" />
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-medium bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent drop-shadow-md">Mind Zone</h1>
          </div>
          
          <ScrollArea className="flex-1 pr-6 -mr-6">
            <div className="space-y-6 pb-20">
              {THOUGHTS.map((thought, i) => (
                <ThoughtItem 
                  key={i} 
                  thought={thought} 
                  onClick={() => setSelectedThought(thought)}
                />
              ))}
            </div>
          </ScrollArea>
        </div>

        <Dialog open={!!selectedThought} onOpenChange={(open) => !open && setSelectedThought(null)}>
          <DialogContent className="bg-[#0B1026]/95 border-white/10 text-white backdrop-blur-2xl max-w-3xl shadow-3d-primary">
            {selectedThought && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant="outline" className="text-primary border-primary/30 font-mono">
                      {selectedThought.date}
                    </Badge>
                    <Badge variant="secondary" className="bg-white/10 text-white/80 hover:bg-white/20">
                      {selectedThought.tag}
                    </Badge>
                  </div>
                  <DialogTitle className="text-4xl font-serif mb-4 leading-tight">{selectedThought.title}</DialogTitle>
                  <DialogDescription className="sr-only">
                    Detailed view of {selectedThought.title}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="py-4 text-lg text-muted-foreground leading-relaxed font-light border-y border-white/5 my-2">
                  {selectedThought.content}
                </div>

                <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 my-4 flex gap-4 items-start shadow-inner">
                  <div className="p-2 bg-primary/20 rounded-lg">
                    <Bot className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Agent Insight</div>
                    <p className="text-sm text-white/80 italic">"{selectedThought.agentNote}"</p>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4">
                   <div className="flex gap-2">
                     <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary hover:bg-primary/10">
                       <Share2 className="w-4 h-4 mr-2" />
                       Share Node
                     </Button>
                     <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary hover:bg-primary/10">
                       <Bookmark className="w-4 h-4 mr-2" />
                       Save
                     </Button>
                   </div>
                   <div className="text-xs font-mono text-white/20">
                     ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
                   </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

      </div>
    </VibeLayout>
  );
}
