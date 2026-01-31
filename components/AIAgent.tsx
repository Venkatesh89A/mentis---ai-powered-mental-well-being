
import React, { useState, useRef, useEffect } from 'react';
import { Mic, Sparkles, Activity, Volume2, Loader2, Info } from 'lucide-react';
import { getEmotionalSupport } from '../services/geminiService';
import { ChatMessage } from '../types';

type AgentState = 'idle' | 'listening' | 'thinking' | 'responding';

const AIAgent: React.FC = () => {
  const [agentState, setAgentState] = useState<AgentState>('idle');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello. I'm Mentis. I'm here to listen. Whenever you feel ready, tell me what's on your mind.",
      timestamp: new Date()
    }
  ]);
  const [transcription, setTranscription] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, transcription]);

  const toggleListening = async () => {
    if (agentState === 'idle') {
      setAgentState('listening');
      setTranscription('');
      
      // Simulating voice capture behavior
      setTimeout(() => {
        setTranscription("Lately, I've been feeling like I'm falling behind...");
      }, 1500);

      setTimeout(() => {
        handleStopListening("Lately, I've been feeling like I'm falling behind everyone else, and it's making me feel really anxious every morning.");
      }, 4500);
    } else {
      setAgentState('idle');
    }
  };

  const handleStopListening = async (finalText: string) => {
    setAgentState('thinking');
    
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: finalText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setTranscription('');

    const history = messages.slice(-4).map(m => ({ role: m.role, content: m.content }));
    const responseText = await getEmotionalSupport(finalText, history);

    setAgentState('responding');
    
    const assistantMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: responseText || "I hear you. That feeling of comparison can be so heavy. Let's explore that together.",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, assistantMsg]);
    
    // Simulate speaking time
    setTimeout(() => {
      setAgentState('idle');
    }, 5000);
  };

  return (
    <div className="min-h-screen pt-16 flex flex-col items-center justify-start bg-[#e8f1f8] relative overflow-hidden font-outfit">
      
      {/* Immersive Painterly Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60 scale-110 blur-sm"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=2070&auto=format&fit=crop")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/40 via-transparent to-[#e8f1f8]" />
      </div>

      <div className="z-10 w-full max-w-5xl px-6 flex flex-col items-center pt-12">
        
        {/* State Indicator Badge */}
        <div className={`mb-6 flex items-center gap-3 px-4 py-1.5 rounded-full border shadow-sm backdrop-blur-md transition-all duration-700 ${
          agentState === 'listening' ? 'bg-rose-50/80 border-rose-200 text-rose-600' :
          agentState === 'thinking' ? 'bg-amber-50/80 border-amber-200 text-amber-600' :
          'bg-white/60 border-blue-100 text-indigo-600'
        }`}>
          {agentState === 'listening' ? <div className="w-2 h-2 rounded-full bg-rose-500 animate-ping" /> : 
           agentState === 'thinking' ? <Loader2 size={14} className="animate-spin" /> : 
           <Sparkles size={14} />}
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold">
            {agentState === 'idle' ? 'Mentis: Present' : 
             agentState === 'listening' ? 'Listening Attentively' : 
             agentState === 'thinking' ? 'Reflecting' : 
             'Speaking'}
          </span>
        </div>

        {/* Ghibli Character System */}
        <div className="relative w-full max-w-md flex flex-col items-center">
          
          {/* Audio Aura Visualizer */}
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] pointer-events-none transition-opacity duration-1000 ${agentState === 'listening' ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute inset-0 border-2 border-rose-400/20 rounded-full animate-aura-pulse" />
            <div className="absolute inset-0 border-2 border-rose-300/10 rounded-full animate-aura-pulse delay-500" />
          </div>

          {/* The Character Image Container */}
          <div className={`relative z-10 w-80 h-[28rem] md:w-96 md:h-[32rem] transition-all duration-1000 transform ${
            agentState === 'listening' ? 'scale-105 -translate-y-2' : 
            agentState === 'thinking' ? 'scale-100 translate-y-0 rotate-1' : 
            'scale-100'
          }`}>
            {/* Main Character Illustration */}
            <div 
              className="w-full h-full bg-contain bg-no-repeat bg-bottom drop-shadow-2xl animate-gentle-breathe"
              style={{ backgroundImage: 'url("https://i.ibb.co/K50R0jR/character-ghibli.png")' }} // This matches the user's provided character visual style
            >
              {/* Image Overlay for custom image provided in prompt */}
              <img 
                src="https://i.ibb.co/m0fG9H7/6e58f278-831e-451e-8e81-2cc563c6210f.png" 
                alt="AI Companion"
                className="w-full h-full object-contain pointer-events-none drop-shadow-2xl"
              />
            </div>

            {/* Procedural Animation Overlays (Eyes & Mouth) */}
            <div className="absolute inset-0 pointer-events-none">
              
              {/* Mouth Lip Sync Animation */}
              {agentState === 'responding' && (
                <div className="absolute top-[40.5%] left-1/2 -translate-x-1/2 w-6 h-3 bg-white/10 flex items-center justify-center opacity-80">
                  <div className="w-4 h-2 bg-[#442b1d] rounded-full animate-lip-sync opacity-90" />
                </div>
              )}

              {/* Eyes Blinking Animation */}
              {(agentState === 'idle' || agentState === 'responding') && (
                <div className="absolute top-[34.8%] left-1/2 -translate-x-1/2 w-32 h-4 flex justify-around px-8 opacity-0 animate-blink-sequence">
                  <div className="w-5 h-full bg-[#fdf5ed]" />
                  <div className="w-5 h-full bg-[#fdf5ed]" />
                </div>
              )}
            </div>
          </div>

          {/* Persistent Voice Button */}
          <div className="absolute -bottom-8 flex flex-col items-center gap-4 z-20">
            <button
              onClick={toggleListening}
              disabled={agentState === 'thinking' || agentState === 'responding'}
              className={`group relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 shadow-xl ${
                agentState === 'listening' 
                ? 'bg-rose-500 text-white scale-110 shadow-rose-200' 
                : 'bg-white text-indigo-600 hover:scale-110 active:scale-95 border border-blue-100 hover:border-indigo-200'
              } disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed`}
            >
              {agentState === 'listening' ? (
                <Activity size={32} className="animate-pulse" />
              ) : (
                <Mic size={32} />
              )}
              
              {/* Button Glow */}
              <div className="absolute inset-0 rounded-full bg-current opacity-0 group-hover:opacity-10 animate-ping-slow pointer-events-none" />
            </button>
            <p className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-500 ${
              agentState === 'listening' ? 'text-rose-500 opacity-100' : 'text-slate-400 opacity-60'
            }`}>
              {agentState === 'listening' ? 'Listening...' : 'Tap to speak'}
            </p>
          </div>
        </div>

        {/* Captions / Conversation Display */}
        <div className="w-full max-w-xl mt-24 mb-12 flex flex-col gap-6 px-4">
          
          {/* User's Current Live Speech */}
          {transcription && (
            <div className="self-end max-w-[90%] animate-in fade-in slide-in-from-right-4 duration-500">
               <div className="bg-white/40 backdrop-blur-md border border-white/50 px-5 py-3 rounded-2xl rounded-tr-none shadow-sm italic text-slate-700">
                 "{transcription}"
               </div>
               <span className="text-[9px] text-slate-400 mt-1 block text-right font-bold uppercase tracking-wider">Your voice</span>
            </div>
          )}

          {/* Last Response (Always shown near the character) */}
          {messages.length > 0 && agentState !== 'listening' && (
            <div className="self-start max-w-[95%] animate-in fade-in slide-in-from-left-4 duration-1000">
              <div className="bg-indigo-600/90 backdrop-blur-md text-white px-6 py-4 rounded-3xl rounded-tl-none shadow-xl shadow-indigo-200/50">
                <p className="text-base font-medium leading-relaxed tracking-wide">
                  {messages[messages.length - 1].content}
                </p>
              </div>
              <div className="flex items-center gap-2 mt-2 ml-1">
                 <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center text-indigo-600">
                    <Volume2 size={10} />
                 </div>
                 <span className="text-[9px] text-indigo-500 font-extrabold uppercase tracking-widest">Mentis AI</span>
              </div>
            </div>
          )}
        </div>

        {/* Privacy Note */}
        <div className="mt-auto pb-8 flex items-center gap-2 opacity-30">
          <Info size={14} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Secure Voice-First Space</span>
        </div>
      </div>

      <style>{`
        @keyframes aura-pulse {
          0% { transform: scale(0.9); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: scale(1.4); opacity: 0; }
        }
        @keyframes gentle-breathe {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-4px) scale(1.005); }
        }
        @keyframes lip-sync {
          0%, 100% { transform: scaleY(0.4); }
          50% { transform: scaleY(1.4); }
          25% { transform: scaleY(1.1); }
          75% { transform: scaleY(0.8); }
        }
        @keyframes blink-sequence {
          0%, 94%, 100% { opacity: 0; }
          96%, 98% { opacity: 1; }
        }
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 0.2; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        .animate-aura-pulse { animation: aura-pulse 3s ease-out infinite; }
        .animate-gentle-breathe { animation: gentle-breathe 8s ease-in-out infinite; }
        .animate-lip-sync { animation: lip-sync 0.15s ease-in-out infinite; }
        .animate-blink-sequence { animation: blink-sequence 5s infinite; }
        .animate-ping-slow { animation: ping-slow 2.5s infinite; }
        
        body {
          background-color: #e8f1f8;
        }
      `}</style>
    </div>
  );
};

export default AIAgent;
