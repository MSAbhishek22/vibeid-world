import { VibeLayout } from '@/components/vibe-layout';
import { Button } from '@/components/ui/button';
import { 
  ArrowRight, 
  Brain, 
  Hammer, 
  Bot, 
  Map, 
  Share2, 
  ChevronDown
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { cn } from '@/lib/utils';
import { use3DTilt } from '@/hooks/use-3d-tilt';

const PORTAL_CARDS = [
  {
    title: "Builder Zone",
    description: "Explore my latest projects and engineering experiments.",
    icon: Hammer,
    path: "/builder",
    color: "from-cyan-500/20 to-blue-600/20",
    border: "group-hover:border-cyan-500/50",
    text: "text-cyan-400",
    key: "2"
  },
  {
    title: "Neural Mind",
    description: "Dive into my thoughts, philosophy, and mental models.",
    icon: Brain,
    path: "/mind",
    color: "from-pink-500/20 to-purple-600/20",
    border: "group-hover:border-pink-500/50",
    text: "text-pink-400",
    key: "3"
  },
  {
    title: "Live Agent",
    description: "Conversational AI interface. Ask me anything.",
    icon: Bot,
    path: "/agent",
    color: "from-emerald-500/20 to-green-600/20",
    border: "group-hover:border-emerald-500/50",
    text: "text-emerald-400",
    key: "4"
  },
  {
    title: "Journey Map",
    description: "Timeline of my career, milestones, and evolution.",
    icon: Map,
    path: "/journey",
    color: "from-orange-500/20 to-red-600/20",
    border: "group-hover:border-orange-500/50",
    text: "text-orange-400",
    key: "5"
  },
  {
    title: "Connect",
    description: "Let's build something together. Get in touch.",
    icon: Share2,
    path: "/connect",
    color: "from-teal-500/20 to-cyan-600/20",
    border: "group-hover:border-teal-500/50",
    text: "text-teal-400",
    key: "6"
  }
];

function PortalCard({ card }: { card: typeof PORTAL_CARDS[0] }) {
  const navigate = useNavigate();
  const { ref, style } = use3DTilt<HTMLDivElement>({
    scale: 1.02,
    maxRotation: 10,
    perspective: 1000
  });

  return (
    <div 
      ref={ref}
      style={style}
      onClick={() => navigate(card.path)}
      className={cn(
        "group relative p-8 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-sm cursor-pointer overflow-hidden shadow-3d",
        card.border
      )}
    >
      {/* Hover Gradient Background */}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500",
        card.color
      )} />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col h-full transform-style-3d">
        <div className="flex justify-between items-start mb-6">
          <div className={cn("p-3 rounded-2xl bg-white/5 ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-lg", card.text)}>
            <card.icon className="w-8 h-8" />
          </div>
          <span className="text-xs font-mono text-white/20 border border-white/10 px-2 py-1 rounded group-hover:bg-white/10 transition-colors">
            0{card.key}
          </span>
        </div>
        
        <h3 className="text-2xl font-light mb-2 group-hover:text-white transition-colors translate-z-10">{card.title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-grow translate-z-5">
          {card.description}
        </p>
        
        <div className="flex items-center text-sm font-medium text-white/40 group-hover:text-white transition-colors">
          <span>Initialize</span>
          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </div>
  );
}

function HeroSection() {
  const navigate = useNavigate();
  const { ref: heroRef, style: heroStyle } = use3DTilt<HTMLDivElement>({
    scale: 1,
    maxRotation: 5,
    perspective: 1000
  });

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative perspective-1000">
      {/* Hero Content */}
      <div 
        ref={heroRef}
        style={heroStyle}
        className="relative z-10 flex flex-col items-center text-center p-8 max-w-5xl mx-auto"
      >
        <div className="mb-8 animate-float">
          <span className="px-6 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-mono font-bold tracking-[0.3em] uppercase backdrop-blur-md shadow-[0_0_15px_-3px_var(--primary)]">
            System Online v3.0
          </span>
        </div>

        <h1 className="text-8xl md:text-[10rem] font-serif font-medium tracking-tighter mb-8 leading-[0.8] mix-blend-overlay opacity-90 animate-in fade-in slide-in-from-bottom-8 duration-1000 drop-shadow-2xl">
          VibeID<span className="text-primary animate-pulse">.</span>World
        </h1>

        <p className="text-xl md:text-3xl text-muted-foreground max-w-3xl mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 text-balance font-light italic drop-shadow-lg">
          "I craft digital experiences that breathe.<br/>
          Bridging the gap between logic and emotion.<br/>
          Welcome to my digital consciousness."
        </p>

        <div className="flex flex-col sm:flex-row gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 transform-style-3d">
          <Button 
            size="lg" 
            className="h-16 px-8 text-lg rounded-full shadow-3d-primary hover:shadow-[0_0_50px_-5px_var(--primary)] transition-all duration-500 group bg-primary text-primary-foreground hover:scale-105 hover:-translate-y-1"
            onClick={() => navigate('/builder')}
          >
            Explore My Work
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          
          <Button 
            variant="outline" 
            size="lg" 
            className="h-16 px-8 text-lg rounded-full border-white/20 hover:bg-white/10 hover:border-white/40 transition-all duration-500 backdrop-blur-sm hover:scale-105 hover:-translate-y-1 group shadow-3d"
            onClick={() => navigate('/mind')}
          >
            <Brain className="mr-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
            Enter My Mind
          </Button>
        </div>

        {/* Shortcut Hint */}
        <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
          <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm shadow-lg">
            <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Navigation Shortcut</span>
            <div className="h-4 w-px bg-white/10" />
            <div className="flex items-center gap-1.5">
              <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded border border-white/10 bg-muted/20 px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                <span className="text-xs">M</span>
              </kbd>
              <span className="text-xs text-muted-foreground">+</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5, 6].map(n => (
                  <span key={n} className="w-5 h-5 flex items-center justify-center rounded bg-white/5 text-[10px] font-mono text-muted-foreground border border-white/5">
                    {n}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements - Enhanced 3D Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 perspective-2000">
        {/* Central Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-primary/20 via-purple-500/10 to-transparent rounded-full blur-[100px] animate-pulse-glow" />
        
        {/* Rotating Rings with 3D Transform */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary/20 rounded-full animate-spin-slow duration-[30s] opacity-40 preserve-3d" 
             style={{ transform: 'translate(-50%, -50%) rotateX(60deg)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-secondary/20 rounded-full animate-spin-slow duration-[45s] direction-reverse opacity-30 preserve-3d" 
             style={{ transform: 'translate(-50%, -50%) rotateY(60deg)' }} />
        
        {/* Floating Particles - Depth Layers */}
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary rounded-full blur-[2px] animate-float duration-[4s] shadow-[0_0_20px_var(--primary)]" />
        <div className="absolute bottom-1/3 right-1/4 w-6 h-6 bg-accent rounded-full blur-[4px] animate-float duration-[6s] delay-1000 shadow-[0_0_30px_var(--accent)]" />
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-secondary rounded-full blur-[2px] animate-float duration-[5s] delay-500 shadow-[0_0_20px_var(--secondary)]" />
        
        {/* Background Grid Plane */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [transform:perspective(1000px)_rotateX(60deg)_translateY(200px)_scale(2)] opacity-20 pointer-events-none origin-bottom" />
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce duration-[2000ms]">
        <ChevronDown className="w-6 h-6 text-muted-foreground/50" />
      </div>
    </div>
  );
}

export default function EntryPortal() {
  return (
    <VibeLayout>
      <div className="relative w-full flex flex-col">
        
        <HeroSection />

        {/* PORTAL CARDS SECTION */}
        <div className="relative z-10 py-32 px-6 max-w-7xl mx-auto w-full">
          <div className="flex flex-col items-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-light mb-6 text-center">
              Explore the <span className="text-primary italic">System</span>
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
            {PORTAL_CARDS.map((card) => (
              <PortalCard key={card.path} card={card} />
            ))}
          </div>
        </div>

        {/* HIGHLIGHTS / FOOTER SECTION */}
        <div className="relative z-10 py-24 px-6 border-t border-white/5 bg-black/20 backdrop-blur-lg">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-serif">VibeID<span className="text-primary">.</span>World</h3>
              <p className="text-sm text-muted-foreground">
                Architecting the future, one pixel at a time.
              </p>
            </div>
            
            <div className="flex gap-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <span className="sr-only">Twitter</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <span className="sr-only">GitHub</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>

      </div>
    </VibeLayout>
  );
}
