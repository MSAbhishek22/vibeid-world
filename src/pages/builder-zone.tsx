import { useState } from 'react';
import { VibeLayout } from '@/components/vibe-layout';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Code, Layers, Box, Cpu, Hammer, ExternalLink, Github } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { use3DTilt } from '@/hooks/use-3d-tilt';
import { cn } from '@/lib/utils';

const PROJECTS = [
  {
    title: "Quantum Framework",
    desc: "Next-gen state management system with temporal travel capabilities.",
    icon: Cpu,
    tags: ["React", "Rust", "WASM"],
    color: "text-cyan-400",
    gradient: "from-cyan-500/20 to-blue-600/20",
    details: "Leverages WebAssembly for near-native performance in state calculations. Features time-travel debugging and persistent snapshots.",
    problem: "Traditional state management leads to performance bottlenecks in high-frequency trading apps.",
    why: "Traders need millisecond-level updates without UI freezing.",
    how: "Implemented a Rust-based WASM core to handle state diffing off the main thread.",
    techStack: ["React 19", "Rust", "WebAssembly", "Web Workers"],
    result: "Reduced render times by 85% and eliminated main-thread blocking."
  },
  {
    title: "Nebula UI",
    desc: "A design system generated procedurally based on user emotion.",
    icon: Layers,
    tags: ["Design", "AI", "System"],
    color: "text-purple-400",
    gradient: "from-purple-500/20 to-pink-600/20",
    details: "Uses affective computing to adjust color palettes and typography in real-time. Built on top of Tailwind CSS and Radix Primitives.",
    problem: "Static interfaces fail to resonate with users' shifting emotional states.",
    why: "Emotional resonance increases engagement and retention.",
    how: "Connects to webcam (with permission) to analyze micro-expressions and adjust CSS variables.",
    techStack: ["TensorFlow.js", "Tailwind CSS", "React Context", "Radix UI"],
    result: "Increased session duration by 40% in beta testing."
  },
  {
    title: "Hyper-Grid",
    desc: "Spatial computing interface for 2D screens.",
    icon: Box,
    tags: ["WebGL", "Three.js"],
    color: "text-amber-400",
    gradient: "from-amber-500/20 to-orange-600/20",
    details: "A lightweight WebGL renderer that transforms standard DOM elements into 3D objects. Enables immersive scrolling experiences.",
    problem: "Web layouts are stuck in a flat, 2D paradigm.",
    why: "Spatial interfaces are the future of digital interaction.",
    how: "Maps DOM elements to Three.js meshes, syncing scroll position with camera movement.",
    techStack: ["Three.js", "React Three Fiber", "GSAP", "WebGL"],
    result: "Awarded 'Site of the Day' on Awwwards."
  },
  {
    title: "Synth-Backend",
    desc: "Serverless architecture that scales based on intent.",
    icon: Code,
    tags: ["Serverless", "Edge"],
    color: "text-emerald-400",
    gradient: "from-emerald-500/20 to-teal-600/20",
    details: "Predictive scaling using machine learning models. Deploys functions to the edge before the user even clicks.",
    problem: "Cold starts in serverless functions degrade user experience.",
    why: "Latency kills conversion.",
    how: "Analyzes cursor movement and navigation patterns to pre-warm functions.",
    techStack: ["Cloudflare Workers", "Python", "Redis", "Hono"],
    result: "Zero-latency API responses for 99% of requests."
  }
];

function ProjectCard({ project, onClick }: { project: typeof PROJECTS[0], onClick: () => void }) {
  const { ref, style } = use3DTilt<HTMLDivElement>({
    scale: 1.02,
    maxRotation: 8,
    perspective: 1000
  });

  return (
    <div ref={ref} style={style}>
      <Card 
        onClick={onClick}
        className="group relative overflow-hidden border-white/5 bg-white/5 backdrop-blur-xl p-8 hover:border-white/20 transition-all duration-500 hover:shadow-3d cursor-pointer h-full transform-style-3d"
      >
        {/* Card Gradient Overlay */}
        <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500", project.gradient)} />
        
        <div className="relative z-10 transform-style-3d">
          <div className={cn("w-14 h-14 rounded-2xl bg-black/20 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-inner translate-z-10", project.color)}>
            <project.icon className="w-7 h-7" />
          </div>
          
          <h3 className="text-3xl font-bold mb-3 group-hover:text-white transition-colors translate-z-5">{project.title}</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed group-hover:text-white/80 transition-colors translate-z-5">{project.desc}</p>
          
          <div className="flex gap-2 flex-wrap translate-z-5">
            {project.tags.map(tag => (
              <Badge key={tag} variant="secondary" className="bg-white/5 border-white/5 text-white/70 hover:bg-white/10 hover:text-white transition-colors px-3 py-1">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
        
        {/* Decorative Corner */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/5 to-transparent -translate-y-10 translate-x-10 group-hover:translate-y-0 group-hover:translate-x-0 transition-transform duration-500 rounded-bl-3xl pointer-events-none" />
      </Card>
    </div>
  );
}

export default function BuilderZone() {
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);
  const [isTechnical, setIsTechnical] = useState(false);

  return (
    <VibeLayout>
      <div className="min-h-screen pt-32 px-6 md:px-12 pb-20 max-w-7xl mx-auto relative perspective-1000">
        
        {/* Background Elements */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-primary/10 rounded-full blur-[80px] animate-pulse-glow" />
        <div className="absolute bottom-40 left-20 w-80 h-80 bg-secondary/10 rounded-full blur-[100px] animate-pulse-glow delay-1000" />

          <header className="mb-16 relative z-10 flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-3d">
                  <Hammer className="w-8 h-8 text-primary" />
                </div>
                <h1 className="text-5xl md:text-7xl font-serif font-medium bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent drop-shadow-lg">Builder Zone</h1>
              </div>
              <p className="text-xl text-muted-foreground max-w-2xl border-l-2 border-primary/30 pl-6 py-2">
                Constructing the digital infrastructure of tomorrow. 
                Review active prototypes and deployed artifacts.
              </p>
            </div>

            <div className="flex items-center gap-3 bg-white/5 p-2 rounded-full border border-white/10 backdrop-blur-md shadow-lg">
              <Label htmlFor="mode-toggle" className={`text-sm font-medium cursor-pointer transition-colors ${!isTechnical ? 'text-white' : 'text-muted-foreground'}`}>Simple</Label>
              <Switch id="mode-toggle" checked={isTechnical} onCheckedChange={setIsTechnical} />
              <Label htmlFor="mode-toggle" className={`text-sm font-medium cursor-pointer transition-colors ${isTechnical ? 'text-primary' : 'text-muted-foreground'}`}>Technical</Label>
            </div>
          </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          {PROJECTS.map((project, i) => (
            <ProjectCard 
              key={i} 
              project={project} 
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
          <DialogContent className="bg-[#0B1026]/90 border-white/10 text-white backdrop-blur-xl max-w-2xl shadow-3d-primary">
            {selectedProject && (
              <>
                <DialogHeader>
                  <div className={cn("w-12 h-12 rounded-xl bg-black/20 border border-white/10 flex items-center justify-center mb-4 shadow-inner", selectedProject.color)}>
                    <selectedProject.icon className="w-6 h-6" />
                  </div>
                  <DialogTitle className="text-3xl font-bold">{selectedProject.title}</DialogTitle>
                  <DialogDescription className="text-lg text-muted-foreground pt-2">
                    {selectedProject.desc}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="py-6 space-y-6">
                  {/* Mini-World Panel Sections */}
                  <div className="grid gap-6">
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-primary uppercase tracking-wider">The Problem</h4>
                      <p className="text-white/80 leading-relaxed">{selectedProject.problem}</p>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-primary uppercase tracking-wider">Why It Matters</h4>
                      <p className="text-white/80 leading-relaxed">{selectedProject.why}</p>
                    </div>

                    {isTechnical && (
                      <>
                        <div className="space-y-2 animate-in fade-in slide-in-from-bottom-4">
                          <h4 className="text-sm font-bold text-secondary uppercase tracking-wider">How It Works</h4>
                          <p className="text-white/80 leading-relaxed">{selectedProject.how}</p>
                        </div>

                        <div className="space-y-2 animate-in fade-in slide-in-from-bottom-4 delay-100">
                          <h4 className="text-sm font-bold text-secondary uppercase tracking-wider">Tech Stack</h4>
                          <div className="flex gap-2 flex-wrap">
                            {selectedProject.techStack.map(tech => (
                              <Badge key={tech} variant="outline" className="border-white/10 text-secondary">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </>
                    )}

                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-wider">The Result</h4>
                      <p className="text-white/80 leading-relaxed">{selectedProject.result}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4 border-t border-white/10">
                  <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-primary/20">
                    <ExternalLink className="mr-2 w-4 h-4" />
                    View Deployment
                  </Button>
                  <Button variant="outline" className="flex-1 border-white/10 hover:bg-white/5">
                    <Github className="mr-2 w-4 h-4" />
                    Source Code
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

      </div>
    </VibeLayout>
  );
}
