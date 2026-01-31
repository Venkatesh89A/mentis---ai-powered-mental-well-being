
import React from 'react';
import { AppSection } from '../types';
import { Shield, Zap, Sparkles, Heart, ArrowRight, Play, CheckCircle2 } from 'lucide-react';

interface HomeProps {
  onNavigate: (section: AppSection) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 md:px-8">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/50 to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-semibold text-sm animate-fade-in">
              <Sparkles size={16} />
              <span>Redefining Mental Well-being through AI</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-outfit font-extrabold text-slate-900 leading-tight">
              Mindfulness <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                Meets Science.
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Unlock personalized mental health insights with our intelligent dashboard and empathetic AI agent. 
              Track your journey, understand your patterns, and find peace—anytime, anywhere.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <button 
                onClick={() => onNavigate(AppSection.AI_AGENT)}
                className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-full font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              >
                Talk to MENTIS AI <ArrowRight size={20} />
              </button>
              <button 
                onClick={() => onNavigate(AppSection.DASHBOARD)}
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-800 rounded-full font-bold text-lg border-2 border-slate-100 hover:border-indigo-100 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
              >
                View Dashboard <Play size={18} fill="currentColor" />
              </button>
            </div>

            <div className="pt-8 flex flex-wrap justify-center lg:justify-start gap-6 text-slate-400 font-medium text-sm">
              <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" size={18} /> HIPAA Compliant</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" size={18} /> 24/7 Availability</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" size={18} /> Zero Data Leaks</div>
            </div>
          </div>

          {/* Abstract Hero Image/UI Preview */}
          <div className="flex-1 relative">
            <div className="absolute inset-0 bg-indigo-200 blur-[120px] opacity-30 rounded-full" />
            <div className="relative z-10 bg-white rounded-[2rem] p-4 shadow-2xl border border-slate-100 rotate-2 hover:rotate-0 transition-transform duration-700 scale-90 md:scale-100">
              <div className="bg-slate-50 rounded-[1.5rem] p-4 space-y-4">
                <div className="flex justify-between items-center px-4 py-2">
                  <div className="w-16 h-2 bg-slate-200 rounded-full" />
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg" />
                </div>
                <div className="h-48 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-end justify-between p-4 gap-2">
                  {[40, 60, 45, 90, 65, 80, 70].map((h, i) => (
                    <div key={i} className="flex-1 bg-indigo-500 rounded-t-md hover:bg-indigo-400 transition-colors" style={{height: `${h}%`}} />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="h-24 bg-white rounded-2xl shadow-sm border border-slate-100 p-4 space-y-2">
                      <div className="w-1/2 h-2 bg-slate-100 rounded-full" />
                      <div className="w-full h-4 bg-indigo-50 rounded-lg" />
                   </div>
                   <div className="h-24 bg-white rounded-2xl shadow-sm border border-slate-100 p-4 space-y-2">
                      <div className="w-1/2 h-2 bg-slate-100 rounded-full" />
                      <div className="w-full h-4 bg-emerald-50 rounded-lg" />
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-outfit font-bold text-slate-900">Why choose MENTIS?</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">We combine cutting-edge technology with evidence-based psychological practices.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FeatureCard 
              icon={<Shield className="text-indigo-600" size={32} />}
              title="Secure & Private"
              description="Your conversations and health data are encrypted end-to-end. Your privacy is our absolute priority."
            />
            <FeatureCard 
              icon={<Zap className="text-amber-500" size={32} />}
              title="Real-time Tracking"
              description="Understand your emotional fluctuations as they happen. Visualize trends over days, weeks, and months."
            />
            <FeatureCard 
              icon={<Heart className="text-rose-500" size={32} />}
              title="Empathetic Support"
              description="Our AI agent is trained on verified therapeutic techniques to provide warm, human-like interaction."
            />
          </div>
        </div>
      </section>

      {/* Trust Quote */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-12">
           <div className="text-5xl font-serif italic text-indigo-400 opacity-50 font-bold">"</div>
           <p className="text-3xl md:text-4xl font-outfit leading-snug">
             "MENTIS has transformed my morning routine. Being able to visualize my stress levels alongside my journal entries helped me identify triggers I never noticed before."
           </p>
           <div className="space-y-1">
             <div className="font-bold text-lg text-indigo-300">— Sarah J., Mental Health Advocate</div>
             <div className="text-slate-400 text-sm">Verified User Since 2023</div>
           </div>
        </div>
      </section>

      {/* Footer Simple */}
      <footer className="py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8 text-slate-500 text-sm">
          <div className="flex items-center gap-2 text-slate-900 font-bold">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">M</div>
            MENTIS
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-indigo-600">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-600">Terms of Service</a>
            <a href="#" className="hover:text-indigo-600">Support</a>
          </div>
          <div>© 2024 MENTIS Ecosystem. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard: React.FC<{icon: React.ReactNode, title: string, description: string}> = ({ icon, title, description }) => (
  <div className="p-8 rounded-3xl border border-slate-100 bg-white hover:shadow-2xl hover:shadow-indigo-50 transition-all duration-300 group hover:-translate-y-2">
    <div className="mb-6 p-4 bg-slate-50 rounded-2xl w-fit group-hover:bg-indigo-50 transition-colors">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-4">{title}</h3>
    <p className="text-slate-500 leading-relaxed">{description}</p>
  </div>
);

export default Home;
