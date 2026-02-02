import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { cn } from '@/lib/utils';
import { 
  Home, 
  Hammer, 
  Brain, 
  Bot, 
  Map, 
  Share2, 
  Menu,
  X,
  Compass
} from 'lucide-react';

interface VibeLayoutProps {
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { path: '/', label: 'Entry', icon: Home, color: 'text-cyan-400', key: '1' },
  { path: '/builder', label: 'Builder', icon: Hammer, color: 'text-purple-400', key: '2' },
  { path: '/mind', label: 'Mind', icon: Brain, color: 'text-pink-400', key: '3' },
  { path: '/agent', label: 'Agent', icon: Bot, color: 'text-emerald-400', key: '4' },
  { path: '/journey', label: 'Journey', icon: Map, color: 'text-orange-400', key: '5' },
  { path: '/connect', label: 'Connect', icon: Share2, color: 'text-teal-400', key: '6' },
];

export function VibeLayout({ children }: VibeLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [agentMessage, setAgentMessage] = useState("System Online");
  const [isHoveringOrb, setIsHoveringOrb] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  
  // Parallax State
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Custom Cursor & Parallax Logic
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      
      // Normalize mouse position for parallax (-1 to 1)
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1
      });
      
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('cursor-pointer');
        
      setIsHoveringInteractive(!!isInteractive);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle Menu with 'M'
      if (e.key.toLowerCase() === 'm' && !e.repeat && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        setIsMenuOpen(prev => !prev);
      }
      
      // Close with Esc
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
      
      // Navigation Shortcuts 1-6
      if (!isMenuOpen && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        const item = NAV_ITEMS.find(item => item.key === e.key);
        if (item) {
          navigate(item.path);
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate, isMenuOpen]);

  // Simulate agent reacting to navigation
  useEffect(() => {
    const msgs: Record<string, string> = {
      '/': "Welcome to VibeID World.",
      '/builder': "Constructing reality...",
      '/mind': "Neural interface active.",
      '/agent': "I am listening.",
      '/journey': "Mapping trajectory.",
      '/connect': "Signal locked.",
    };
    setAgentMessage(msgs[location.pathname] || "Standby...");
    setIsMenuOpen(false); // Close menu on navigation
  }, [location.pathname]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden relative flex flex-col font-sans text-foreground selection:bg-primary/30 cursor-none">
      
      {/* Custom Cursor */}
      <div 
        className={cn("custom-cursor", isHoveringInteractive && "hovering")}
        style={{ left: cursorPos.x, top: cursorPos.y }}
      />

      {/* Background Ambient Effects with Parallax */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div 
          className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-primary/10 rounded-full blur-[150px] animate-pulse-glow transition-transform duration-100 ease-out" 
          style={{ transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px)` }}
        />
        <div 
          className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-secondary/10 rounded-full blur-[150px] animate-pulse-glow transition-transform duration-100 ease-out" 
          style={{ 
            animationDelay: '2s',
            transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)` 
          }} 
        />
        <div 
          className="absolute top-[40%] left-[60%] w-[40vw] h-[40vw] bg-accent/5 rounded-full blur-[120px] animate-pulse-glow transition-transform duration-100 ease-out" 
          style={{ 
            animationDelay: '4s',
            transform: `translate(${mousePos.x * -40}px, ${mousePos.y * -40}px)` 
          }} 
        />
        
        {/* Deep Space Depth Layers */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{ 
            backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            transform: `perspective(1000px) rotateX(${mousePos.y * 2}deg) rotateY(${mousePos.x * 2}deg) scale(1.1)`,
            transition: 'transform 0.2s ease-out'
          }}
        />
      </div>

      {/* Top Right Floating NAV Button */}
      <div className="fixed top-6 right-6 z-[100] flex flex-col items-end gap-2">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="group relative flex items-center justify-center w-14 h-14 rounded-full glass-panel hover:bg-white/10 transition-all duration-300 hover:scale-110 active:scale-95"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-secondary/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
          {isMenuOpen ? (
            <X className="w-6 h-6 text-foreground relative z-10" />
          ) : (
            <Menu className="w-6 h-6 text-foreground relative z-10" />
          )}
        </button>
        <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest bg-black/40 px-2 py-1 rounded backdrop-blur-sm">
          Press M
        </span>
      </div>

      {/* Full Screen Overlay Menu */}
      <div className={cn(
        "fixed inset-0 z-[90] bg-background/90 backdrop-blur-2xl transition-all duration-500 flex flex-col items-center justify-center",
        isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl w-full p-6">
          {NAV_ITEMS.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "group relative flex flex-col items-center justify-center p-8 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-300 overflow-hidden",
                  isActive && "border-primary/50 bg-primary/10",
                  isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                )}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-20 transition-opacity duration-500",
                  item.color.replace('text-', 'from-').replace('-400', '-500'),
                  "to-transparent"
                )} />
                
                <Icon className={cn("w-12 h-12 mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-2", item.color)} />
                <span className="text-2xl font-light tracking-wide">{item.label}</span>
                <span className="absolute top-4 right-4 text-xs font-mono text-white/30 border border-white/10 px-2 py-0.5 rounded">
                  {item.key}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 flex flex-col">
        {/* Page Transition Wrapper */}
        <div key={location.pathname} className="flex-1 animate-in fade-in zoom-in-95 duration-500 ease-out">
          {children}
        </div>
      </main>

      {/* VibeID Agent Orb (Bottom Right) */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3 pointer-events-none">
        
        {/* Agent Message Bubble */}
        <div className={cn(
          "glass-panel px-4 py-2 rounded-xl rounded-br-none text-sm font-medium transition-all duration-500 transform origin-bottom-right max-w-[250px] text-right border-primary/20",
          isHoveringOrb || agentMessage ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"
        )}>
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-pulse font-mono">
            {agentMessage}
          </span>
        </div>

        {/* The Orb */}
        <div 
          className="relative w-16 h-16 pointer-events-auto cursor-pointer group"
          onMouseEnter={() => setIsHoveringOrb(true)}
          onMouseLeave={() => setIsHoveringOrb(false)}
          onClick={() => {
            setAgentMessage("Processing request...");
            setTimeout(() => navigate('/agent'), 800);
          }}
        >
          {/* Core */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-secondary opacity-80 animate-float shadow-[0_0_40px_-10px_var(--primary)]" />
          
          {/* Rings */}
          <div className="absolute inset-[-6px] rounded-full border border-primary/40 animate-spin-slow border-t-transparent border-l-transparent" />
          <div className="absolute inset-[-12px] rounded-full border border-accent/30 animate-spin-slow border-b-transparent border-r-transparent" style={{ animationDirection: 'reverse', animationDuration: '8s' }} />
          
          {/* Icon */}
          <div className="absolute inset-0 flex items-center justify-center text-white">
            <Compass className="w-8 h-8 animate-pulse text-white mix-blend-overlay" />
          </div>
        </div>
      </div>

      {/* Decorative Grid/Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.04] z-[1] mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />
    </div>
  );
}
