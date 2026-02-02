import { VibeLayout } from '@/components/vibe-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Github, Linkedin, Mail, Radio, Lock, Signal, ExternalLink, Trophy } from 'lucide-react';
import toast from 'react-hot-toast';
import { use3DTilt } from '@/hooks/use-3d-tilt';
import { cn } from '@/lib/utils';

function TiltButton({ children, className, onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) {
  const { ref, style } = use3DTilt<HTMLButtonElement>({
    maxRotation: 15,
    scale: 1.1,
    perspective: 500
  });

  return (
    <Button 
      ref={ref}
      style={style}
      variant="outline" 
      size="icon" 
      className={cn("transition-all duration-100 ease-linear", className)}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}

function ContactForm() {
  const { ref, style } = use3DTilt<HTMLDivElement>({
    maxRotation: 2,
    scale: 1.01,
    perspective: 1000
  });

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Encrypted transmission initialized.", {
      style: {
        background: '#0B1026',
        color: '#fff',
        border: '1px solid rgba(255,255,255,0.1)',
      },
      iconTheme: {
        primary: '#22c55e',
        secondary: '#fff',
      },
    });
  };

  return (
    <div 
      ref={ref} 
      style={style}
      className="bg-[#0B1026]/60 backdrop-blur-xl border border-white/10 p-1 rounded-3xl shadow-3d-primary relative overflow-hidden group sticky top-32 transform-style-3d"
    >
      {/* Border Gradient */}
      <div className="absolute inset-0 rounded-3xl p-[1px] bg-gradient-to-br from-primary/50 via-transparent to-secondary/50 opacity-50 pointer-events-none" />
      
      <div className="bg-[#0B1026]/90 rounded-[22px] p-8 relative z-10 h-full transform-style-3d">
        <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4 translate-z-10">
          <span className="text-xs font-mono text-muted-foreground flex items-center gap-2">
            <Lock className="w-3 h-3 text-primary" />
            ENCRYPTED_TRANSMISSION
          </span>
          <Signal className="w-4 h-4 text-primary animate-pulse" />
        </div>
        
        <form className="space-y-6 translate-z-5" onSubmit={handleConnect}>
          <div className="space-y-2 group/field">
            <label className="text-xs font-medium ml-1 text-muted-foreground uppercase tracking-widest group-hover/field:text-primary transition-colors">Identity Protocol</label>
            <div className="relative">
              <Input placeholder="name@example.com" className="bg-white/5 border-white/10 focus:border-primary/50 focus:ring-primary/20 h-12 rounded-xl pl-4 transition-all duration-300" />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary/20 group-focus-within/field:bg-primary group-focus-within/field:animate-pulse transition-colors" />
            </div>
          </div>
          
          <div className="space-y-2 group/field">
            <label className="text-xs font-medium ml-1 text-muted-foreground uppercase tracking-widest group-hover/field:text-primary transition-colors">Data Packet</label>
            <Textarea placeholder="Enter your transmission..." className="min-h-[150px] bg-white/5 border-white/10 focus:border-primary/50 focus:ring-primary/20 rounded-xl resize-none p-4 transition-all duration-300" />
          </div>

          <Button type="submit" className="w-full h-14 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold tracking-wide hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_30px_-10px_var(--primary)] hover:shadow-[0_0_50px_-10px_var(--primary)]">
            INITIALIZE UPLINK
          </Button>
        </form>
      </div>
    </div>
  );
}

export default function ConnectZone() {
  const socialLinks = [
    { icon: Github, href: "https://github.com/MSAbhishek22" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/m-s-abhishek22" },
    { icon: Mail, href: "mailto:msabhishekanni10@gmail.com" },
  ];

  const achievements = [
    { 
      icon: Github, 
      title: "GitHub Profile", 
      handle: "@MSAbhishek22", 
      href: "https://github.com/MSAbhishek22",
      description: "Code contributions & Repositories"
    },
    { 
      icon: Linkedin, 
      title: "Professional Network", 
      handle: "M S Abhishek", 
      href: "https://www.linkedin.com/in/m-s-abhishek22",
      description: "Experience & Connections"
    },
    { 
      icon: Mail, 
      title: "Direct Contact", 
      handle: "msabhishekanni10@gmail.com", 
      href: "mailto:msabhishekanni10@gmail.com",
      description: "Inquiries & Collaborations"
    }
  ];

  return (
    <VibeLayout>
      <div className="min-h-screen pt-32 px-6 pb-20 max-w-5xl mx-auto relative perspective-1000">
        
        {/* Background Network */}
        <div className="absolute inset-0 pointer-events-none -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-red-500/5 to-purple-500/10 mix-blend-screen" />
          <svg className="w-full h-full opacity-10" style={{ transform: 'perspective(500px) rotateX(20deg) scale(1.2)' }}>
             <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
             </pattern>
             <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono tracking-widest uppercase mb-4 shadow-[0_0_10px_var(--primary)]">
              <Radio className="w-3 h-3 animate-pulse" />
              Frequency Open
            </div>
            
            <h1 className="text-6xl md:text-8xl font-serif font-medium leading-none bg-gradient-to-r from-white to-white/50 bg-clip-text text-transparent drop-shadow-2xl">Connect</h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-md">
              Establish a secure channel to the VibeID core. 
              We are constantly scanning for new signals and intelligence.
            </p>

            <div className="flex gap-4 pt-4">
              {socialLinks.map((item, i) => (
                <TiltButton 
                  key={i} 
                  className="w-14 h-14 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 hover:border-primary/50 hover:shadow-[0_0_20px_-5px_var(--primary)] group"
                  onClick={() => window.open(item.href, '_blank', 'noopener,noreferrer')}
                >
                  <item.icon className="w-6 h-6 group-hover:text-primary transition-colors" />
                </TiltButton>
              ))}
            </div>

            {/* Achievements / Handles Section */}
            <div className="pt-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground/70">
                <Trophy className="w-3 h-3 text-primary" />
                <span>Verified Channels</span>
              </div>
              
              <div className="grid gap-3">
                {achievements.map((item, i) => (
                  <a 
                    key={i}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/30 transition-all duration-300 group hover:translate-x-2"
                  >
                    <div className="p-2.5 rounded-lg bg-black/20 border border-white/5 group-hover:border-primary/20 group-hover:bg-primary/10 transition-colors">
                      <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground text-sm truncate">{item.title}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity">
                          VERIFIED
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground font-mono truncate">{item.handle}</div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </a>
                ))}
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground/50 pt-4">
              <div className="flex gap-1">
                {[1,2,3,4,5].map(i => (
                  <div key={i} className={`w-1 h-${i*2} bg-primary/50 rounded-full animate-pulse`} style={{ animationDelay: `${i*100}ms` }} />
                ))}
              </div>
              <span>SIGNAL_STRENGTH: 98%</span>
            </div>
          </div>

          <ContactForm />

        </div>

      </div>
    </VibeLayout>
  );
}
