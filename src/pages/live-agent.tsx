import { useState, useRef, useEffect } from 'react';
import { VibeLayout } from '@/components/vibe-layout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Bot, Terminal, Cpu, Wifi, Mic, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router';
import { use3DTilt } from '@/hooks/use-3d-tilt';

export default function LiveAgent() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { role: 'agent', text: 'I am the VibeID Agent. How can I assist you with the architecture today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { ref: containerRef, style: containerStyle } = use3DTilt<HTMLDivElement>({
    maxRotation: 3,
    scale: 1.01,
    perspective: 1200
  });

  const SUGGESTED_ACTIONS = [
    { label: "Explain Experience", text: "Tell me about your background and experience." },
    { label: "Show GitHub", text: "Can I see your GitHub profile?" },
    { label: "Walk through Projects", text: "Take me to the Builder Zone to see your projects." },
    { label: "Schedule Demo", text: "I'd like to schedule a call or demo." }
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const processCommand = (text: string) => {
    const lower = text.toLowerCase();
    
    if (lower.includes('experience') || lower.includes('background') || lower.includes('about')) {
      return { text: "I have 5+ years of experience in React, TypeScript, and Creative Development. I specialize in bridging the gap between design and engineering.", action: null };
    }
    if (lower.includes('github') || lower.includes('code') || lower.includes('repo')) {
      return { text: "Opening GitHub transmission channels...", action: () => window.open('https://github.com', '_blank') };
    }
    if (lower.includes('demo') || lower.includes('call') || lower.includes('schedule')) {
      return { text: "Excellent. Redirecting you to the Connect Zone to coordinate a frequency sync.", action: () => navigate('/connect') };
    }
    if (lower.includes('builder') || lower.includes('project') || lower.includes('work')) {
      return { text: "Accessing Builder Zone protocols. Initiating transport...", action: () => navigate('/builder') };
    }
    if (lower.includes('mind') || lower.includes('thought') || lower.includes('idea')) {
      return { text: "Connecting to Neural Interface in Mind Zone...", action: () => navigate('/mind') };
    }
    if (lower.includes('journey') || lower.includes('map') || lower.includes('history')) {
      return { text: "Retrieving trajectory data. Moving to Journey Zone...", action: () => navigate('/journey') };
    }
    if (lower.includes('connect') || lower.includes('contact') || lower.includes('email')) {
      return { text: "Opening secure frequency channels in Connect Zone...", action: () => navigate('/connect') };
    }
    if (lower.includes('home') || lower.includes('entry') || lower.includes('start')) {
      return { text: "Returning to Entry Portal...", action: () => navigate('/') };
    }
    
    return { text: "I am simulating a response. My neural pathways are currently limited to navigational assistance. Try asking to go to the Builder, Mind, or Journey zones.", action: null };
  };

  const handleSend = (text: string = input) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: text }]);
    setInput('');
    setIsTyping(true);
    
    const response = processCommand(text);
    
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'agent', text: response.text }]);
      setIsTyping(false);
      
      if (response.action) {
        setTimeout(() => {
          response.action!();
        }, 1500);
      }
    }, 1000);
  };

  return (
    <VibeLayout>
      <div className="min-h-screen pt-24 pb-12 px-4 flex flex-col items-center max-w-4xl mx-auto relative perspective-1000">
        
        {/* Energetic Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-cyan-500/20 via-purple-500/20 to-yellow-500/20 rounded-full blur-[100px] animate-pulse-glow" />
           <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        </div>
        
        {/* Holographic Container */}
        <div 
          ref={containerRef}
          style={containerStyle}
          className="w-full flex-1 bg-[#0B1026]/60 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden flex flex-col shadow-3d-primary relative group transform-style-3d"
        >
          
          {/* Scanlines Overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 bg-[length:100%_2px,3px_100%] translate-z-10" />
          
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5 relative z-30 translate-z-20">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30 shadow-[0_0_15px_var(--primary)]">
                  <Bot className="w-6 h-6 text-primary animate-pulse" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-background animate-pulse" />
              </div>
              <div>
                <h2 className="font-bold text-lg tracking-wide text-white">VibeID Agent <span className="text-primary text-xs font-mono ml-2 border border-primary/30 px-1 rounded">v4.2.0</span></h2>
                <div className="flex items-center gap-2 text-xs text-primary/70 font-mono">
                  <Wifi className="w-3 h-3" />
                  SECURE_CONNECTION_ESTABLISHED
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="w-24 h-8 bg-black/40 rounded border border-white/10 flex items-center justify-center">
                <div className="flex gap-1 h-3 items-end">
                  <div className="w-1 bg-primary/50 h-full animate-pulse" />
                  <div className="w-1 bg-primary/50 h-2/3 animate-pulse delay-75" />
                  <div className="w-1 bg-primary/50 h-1/2 animate-pulse delay-150" />
                  <div className="w-1 bg-primary/50 h-3/4 animate-pulse delay-100" />
                </div>
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 p-6 space-y-6 overflow-y-auto relative z-30 translate-z-10" ref={scrollRef}>
            {messages.map((msg, i) => (
              <div key={i} className={cn("flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300", msg.role === 'user' ? "flex-row-reverse" : "")}>
                {msg.role === 'agent' && (
                   <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 mt-1">
                     <Terminal className="w-4 h-4 text-primary" />
                   </div>
                )}
                <div className={cn(
                  "max-w-[80%] p-5 rounded-2xl text-sm leading-relaxed shadow-lg backdrop-blur-sm border transform-style-3d",
                  msg.role === 'user' 
                    ? "bg-primary/20 border-primary/30 text-white rounded-tr-none shadow-[0_0_15px_-5px_var(--primary)]" 
                    : "bg-white/5 border-white/10 text-white/90 rounded-tl-none"
                )}>
                  <span className="translate-z-5 block">{msg.text}</span>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-4 animate-in fade-in">
                 <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 mt-1">
                   <Cpu className="w-4 h-4 text-primary animate-spin" />
                 </div>
                 <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none flex items-center gap-1 h-12">
                   <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                   <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce delay-100" />
                   <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce delay-200" />
                 </div>
              </div>
            )}
          </div>

          {/* Suggested Actions */}
          {messages.length < 4 && (
            <div className="px-6 pb-4 flex gap-2 overflow-x-auto no-scrollbar mask-gradient-right relative z-30 translate-z-20">
              {SUGGESTED_ACTIONS.map((action, i) => (
                <button 
                  key={i}
                  onClick={() => handleSend(action.text)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/50 transition-all whitespace-nowrap text-xs text-white/80 hover:text-white"
                >
                  <Sparkles className="w-3 h-3 text-primary" />
                  {action.label}
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 border-t border-white/10 bg-black/20 relative z-30 translate-z-20">
            <div className="relative group/input">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur opacity-0 group-hover/input:opacity-50 transition-opacity duration-500" />
              <Input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                placeholder="Enter command sequence..." 
                className="relative h-14 pl-6 pr-24 rounded-full bg-[#0B1026] border-white/10 focus:border-primary/50 focus:ring-primary/20 text-white placeholder:text-white/30"
              />
              <div className="absolute right-2 top-2 flex gap-1">
                <Button 
                  size="icon" 
                  variant="ghost"
                  className="rounded-full w-10 h-10 text-muted-foreground hover:text-white hover:bg-white/10"
                >
                  <Mic className="w-4 h-4" />
                </Button>
                <Button 
                  onClick={() => handleSend(input)}
                  size="icon" 
                  className="rounded-full w-10 h-10 bg-primary text-primary-foreground hover:scale-105 transition-transform shadow-[0_0_15px_var(--primary)]"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="text-center mt-2">
              <span className="text-[10px] text-white/20 font-mono tracking-widest uppercase">Encryption Level: Quantum-256</span>
            </div>
          </div>

        </div>

      </div>
    </VibeLayout>
  );
}
