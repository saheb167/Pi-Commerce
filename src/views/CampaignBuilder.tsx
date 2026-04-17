import React, { useState, useRef } from 'react';
import { 
  Plus, 
  Search, 
  Layout, 
  Zap, 
  Target, 
  Users, 
  MessageSquare, 
  Mic2, 
  Database, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  TrendingUp, 
  Clock, 
  Rocket, 
  ChevronDown, 
  Save, 
  ZoomIn, 
  ZoomOut, 
  ExternalLink,
  Sparkles,
  Check,
  Terminal,
  RefreshCcw,
  BarChart3,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type BuilderMode = 'selector' | 'wizard' | 'engine';

export default function CampaignBuilder() {
  const [mode, setMode] = useState<BuilderMode>('selector');
  const [step, setStep] = useState(0);

  // Engine State
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 50, y: 50 });
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState(0);

  const [nodes] = useState([
    { id: '1', type: 'start', label: 'Campaign Start', x: 100, y: 100 },
    { id: '2', type: 'message', label: 'WhatsApp Nudge', x: 400, y: 100 },
    { id: '3', type: 'condition', label: 'Response Check', x: 700, y: 100 },
  ]);
  const [edges] = useState([
    { id: 'e1-2', from: '1', to: '2' },
    { id: 'e2-3', from: '2', to: '3' },
  ]);

  const handleZoom = (delta: number) => {
    setZoom(prev => Math.max(0.5, Math.min(2, prev + delta)));
  };

  const renderContent = () => {
    switch (mode) {
      case 'selector':
        return <SelectorView onSelect={(m) => setMode(m)} />;
      case 'wizard':
        return (
          <WizardView 
            step={step} 
            onStepChange={setStep} 
            onFinish={() => setMode('engine')} 
            onBack={() => {
              setMode('selector');
              setStep(0);
            }} 
          />
        );
      case 'engine':
        return (
          <EngineView 
            nodes={nodes} 
            edges={edges} 
            zoom={zoom} 
            pan={pan} 
            onZoom={handleZoom} 
            selectedNodeId={selectedNodeId}
            setSelectedNodeId={setSelectedNodeId}
            isSimulating={isSimulating}
            setIsSimulating={setIsSimulating}
            simulationStep={simulationStep}
            currentVersion={{ id: 'v2', name: 'v2 (Draft)', status: 'Draft' }}
            onSwitchToWizard={() => setMode('wizard')}
            onBack={() => setMode('selector')}
          />
        );
    }
  };

  return (
    <div className="h-screen bg-bg-primary flex flex-col overflow-hidden font-sans">
      {renderContent()}
    </div>
  );
}

// --- Subcomponent: AI Recommendation Block ---

function AIRecommendation({ title, reasoning, children }: { title: string; reasoning: string; children?: React.ReactNode }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-brand-blue/20 rounded-xl p-6 shadow-lg relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 p-4">
        <Sparkles className="w-4 h-4 text-brand-blue/10" />
      </div>
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-brand-blue" />
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">{title}</h4>
      </div>
      <p className="text-[13px] text-text-muted leading-relaxed font-medium mb-6">
        {reasoning}
      </p>
      {children}
    </motion.div>
  );
}

// --- View: Selector ---

function SelectorView({ onSelect }: { onSelect: (m: BuilderMode) => void }) {
  const recommendations = [
    {
      title: "Merchant Churn Recovery",
      what: "Proactive outreach to re-activate merchants who haven't transacted in 15 days.",
      who: "High-value, North India based merchants with historical LTV &gt; $5,000.",
      when: "Triggering tomorrow at 10:00 AM (optimal pickup time).",
      why: "Predicted 12% churn reduction based on historical similar segments.",
      impact: "$12.5k Recov. GTV",
      icon: TrendingUp,
      color: "bg-emerald-500",
      stats: { reach: "1.2k", conv: "8.4%" }
    },
    {
      title: "KYC Success Sprint",
      what: "Automated guide through the simplified documentation process for pending verifications.",
      who: "New onboards stuck in 'Document Submission' for more than 48 hours.",
      when: "Immediate execution upon selection.",
      why: "92% of stuck users convert within 24 hours of a WhatsApp nudge.",
      impact: "+40% Conversion",
      icon: CheckCircle2,
      color: "bg-brand-blue",
      stats: { reach: "450", conv: "92%" }
    }
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 overflow-y-auto scrollbar-hide bg-bg-primary">
      <div className="max-w-6xl w-full py-12">
        <div className="text-center mb-16 relative">
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-blue/10 border border-brand-blue/20 rounded-full text-brand-blue text-[11px] font-black uppercase tracking-[0.15em] mb-6 shadow-sm"
           >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              AI Intelligence Engine Active
           </motion.div>
           <h1 className="text-5xl font-black text-text-main tracking-tight mb-4 italic leading-none">High-Impact Growth Strategies</h1>
           <p className="text-text-muted font-medium max-w-xl mx-auto italic text-[15px] leading-relaxed">
             Our models have scanned your merchant ecosystem and identified these high-probability triggers.
           </p>
        </div>

        {/* Recommended Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
           {recommendations.map((rec, i) => (
             <motion.div 
               key={rec.title}
               initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: i * 0.1, duration: 0.5 }}
               whileHover={{ y: -12 }}
               onClick={() => onSelect('wizard')}
               className="group relative"
             >
                <div className={`absolute -inset-0.5 ${rec.color} opacity-0 group-hover:opacity-10 transition-opacity rounded-xl`} />
                
                <div className="relative bg-white border border-border-subtle rounded-xl p-8 shadow-sm cursor-pointer hover:shadow-md transition-all flex flex-col h-full overflow-hidden">
                   {/* Background Pattern */}
                   <div className="absolute top-0 right-0 w-32 h-32 bg-bg-primary rounded-full -mr-12 -mt-12 opacity-50 group-hover:scale-110 transition-transform" />
                   
                   <div className="flex items-start justify-between mb-8 relative">
                      <div className={`p-4 rounded-xl ${rec.color} text-white shadow-sm`}>
                         <rec.icon className="w-6 h-6" />
                      </div>
                      <div className="flex gap-4">
                         <div className="text-right">
                            <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-0.5">Reach</p>
                            <p className="text-[14px] font-bold text-text-main">{rec.stats.reach}</p>
                         </div>
                         <div className="text-right">
                            <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-0.5">Conv</p>
                            <p className="text-[14px] font-bold text-success-green">{rec.stats.conv}</p>
                         </div>
                      </div>
                   </div>

                   <h3 className="text-xl font-bold text-text-main mb-6 tracking-tight group-hover:text-brand-blue transition-colors">
                      {rec.title}
                   </h3>

                   <div className="grid grid-cols-2 gap-x-6 gap-y-6 flex-1 relative">
                      <div className="space-y-1.5">
                         <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">What</p>
                         <p className="text-[13px] font-medium text-text-main leading-relaxed">{rec.what}</p>
                      </div>
                      <div className="space-y-1.5">
                         <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Who</p>
                         <p className="text-[13px] font-medium text-text-main leading-relaxed">{rec.who}</p>
                      </div>
                      <div className="space-y-1.5">
                         <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">When</p>
                         <p className="text-[13px] font-medium text-text-main leading-relaxed">{rec.when}</p>
                      </div>
                      <div className="space-y-1.5">
                         <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Impact</p>
                         <p className="text-[13px] font-bold text-brand-blue">{rec.impact}</p>
                      </div>
                   </div>

                   <div className="mt-8 pt-6 border-t border-border-subtle flex items-center justify-between relative">
                      <div className="flex items-center gap-3">
                         <div className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">Strategy View</div>
                         <div className="flex -space-x-1.5">
                            {[1,2,3].map(j => (
                               <div key={j} className="w-5 h-5 rounded-full border-2 border-white bg-bg-primary flex items-center justify-center overflow-hidden">
                                  <div className="w-full h-full bg-brand-blue/10" />
                               </div>
                            ))}
                         </div>
                      </div>
                      <div className="flex items-center gap-2">
                         <span className="text-brand-blue font-bold text-[11px] uppercase tracking-wider">Configure</span>
                         <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center text-white shadow-sm group-hover:scale-110 transition-transform">
                            <ArrowRight className="w-4 h-4" />
                         </div>
                      </div>
                   </div>
                </div>
             </motion.div>
           ))}
        </div>

        {/* Create from Scratch - Secondary */}
        <div className="flex flex-col items-center">
           <motion.div 
             whileHover={{ scale: 1.01 }}
             onClick={() => onSelect('engine')}
             className="px-8 py-6 bg-bg-primary border border-border-subtle rounded-xl cursor-pointer group hover:border-brand-blue hover:bg-white transition-all flex items-center gap-6 shadow-sm"
           >
              <div className="p-3 bg-white rounded-lg shadow-sm border border-border-subtle text-text-muted group-hover:text-brand-blue transition-colors">
                 <Layout className="w-6 h-6" />
              </div>
              <div className="text-left">
                 <p className="text-[15px] font-bold text-text-main mb-0.5">Custom Builder</p>
                 <p className="text-[13px] text-text-muted font-medium">Create custom logic from scratch using the node canvas.</p>
              </div>
              <div className="w-10 h-10 border border-border-subtle rounded-lg flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white group-hover:border-brand-blue transition-all ml-4">
                 <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
              </div>
           </motion.div>
        </div>
      </div>
    </div>
  );
}

// --- View: Wizard ---

function WizardView({ step, onStepChange, onFinish, onBack }: { step: number; onStepChange: (s: number) => void; onFinish: () => void; onBack: () => void }) {
  const steps = ['Goal', 'Audience', 'Channels', 'Execution Plan', 'Review & Launch'];
  
  const handleNext = () => {
    if (step < steps.length - 1) onStepChange(step + 1);
    else onFinish();
  };

  const handlePrev = () => {
    if (step > 0) onStepChange(step - 1);
    else onBack();
  };

  return (
    <div className="flex-1 flex flex-col bg-bg-primary overflow-hidden">
      {/* Wizard Header - Premium Stepper */}
      <div className="h-24 px-12 border-b border-border-subtle flex items-center justify-between bg-white z-10 shadow-sm shrink-0">
         <button onClick={onBack} className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-text-muted hover:text-text-main transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Exit Setup
         </button>
         
         <div className="flex items-center gap-5">
            {steps.map((s, i) => (
               <React.Fragment key={s}>
                  <div className="flex items-center gap-3">
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-bold transition-all ${
                        step >= i ? 'bg-brand-blue text-white shadow-sm' : 'bg-bg-primary text-text-muted border border-border-subtle'
                     }`}>
                        {step > i ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                     </div>
                     <div className="hidden xl:block">
                        <p className={`text-[10px] font-bold uppercase tracking-wider ${step === i ? 'text-text-main' : 'text-text-muted opacity-40'}`}>{s}</p>
                     </div>
                  </div>
                  {i < steps.length - 1 && <div className={`w-12 h-[1px] ${step > i ? 'bg-brand-blue' : 'bg-border-subtle'}`} />}
               </React.Fragment>
            ))}
         </div>

         <div className="flex items-center gap-4">
            <div className="text-right">
               <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted mb-0.5">Assist Mode</p>
               <div className="flex items-center gap-1.5 justify-end">
                  <Sparkles className="w-3 h-3 text-brand-blue" />
                  <p className="text-[12px] font-bold text-text-main leading-none">AI Guided</p>
               </div>
            </div>
         </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
         {/* Main Journey Content */}
         <div className="flex-1 overflow-y-auto p-20 scrollbar-hide flex flex-col items-center bg-white/50">
            <div className="max-w-3xl w-full">
               <AnimatePresence mode="wait">
                  <motion.div 
                    key={step}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -40 }}
                    transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                  >
                     {/* Phase Branding */}
                     <div className="mb-12">
                        <div className="flex items-center gap-2 text-brand-blue text-[11px] font-bold uppercase tracking-wider mb-4 p-1 px-3 bg-brand-blue/5 border border-brand-blue/10 rounded-md w-max">
                           <Zap className="w-3.5 h-3.5" />
                           Logical Execution Phase 0{step + 1}
                        </div>
                        <h2 className="text-4xl font-bold text-text-main tracking-tight mb-4">
                           {steps[step]}
                        </h2>
                        <p className="text-[15px] text-text-muted font-medium max-w-2xl leading-relaxed">
                           Building the strategic core of your automated outreach. AI prompts will appear in the sidebar to refine your choices based on historical campaign data.
                        </p>
                     </div>

                     <div className="min-h-[400px]">
                         {step === 0 && (
                          <div className="space-y-8">
                             <div className="space-y-3">
                                <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">Campaign Name</label>
                                <div className="relative group">
                                   <input 
                                     className="w-full h-14 px-6 bg-white border border-border-subtle rounded-xl text-lg font-bold outline-none focus:border-brand-blue transition-all shadow-sm focus:ring-4 focus:ring-brand-blue/5"
                                     defaultValue="Merchant Recovery Initiative [AI-GEN] v1"
                                   />
                                   <Sparkles className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-blue opacity-30 group-focus-within:opacity-100 transition-opacity" />
                                </div>
                             </div>
                             <div className="space-y-3">
                                <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">Primary Conversion Outcome</label>
                                <div className="grid grid-cols-2 gap-4">
                                   {['Payment Recovery', 'KYC Success', 'Dormancy Alert', 'Feedback Loop'].map(g => (
                                      <button key={g} className={`p-6 rounded-xl border-2 text-left transition-all relative overflow-hidden group ${
                                         g === 'Payment Recovery' ? 'border-brand-blue bg-white shadow-lg' : 'border-border-subtle bg-bg-primary/50 hover:border-brand-blue/30'
                                      }`}>
                                         {g === 'Payment Recovery' && <div className="absolute top-0 right-0 p-4"><Sparkles className="w-4 h-4 text-brand-blue/30" /></div>}
                                         <Target className={`w-8 h-8 mb-4 ${g === 'Payment Recovery' ? 'text-brand-blue' : 'text-text-muted opacity-40'}`} />
                                         <span className={`text-[15px] font-bold block ${g === 'Payment Recovery' ? 'text-text-main' : 'text-text-muted'}`}>{g}</span>
                                         <p className="text-[10px] text-text-muted mt-1 font-bold uppercase tracking-wider opacity-60">High Confidence</p>
                                      </button>
                                   ))}
                                </div>
                             </div>
                          </div>
                        )}

                         {step === 1 && (
                          <div className="space-y-8">
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-8 bg-white border border-border-subtle rounded-xl shadow-sm relative overflow-hidden">
                                   <div className="flex justify-between items-start mb-8">
                                      <div className="p-4 bg-brand-blue text-white rounded-lg"><Users className="w-6 h-6" /></div>
                                      <div className="px-3 py-1 bg-success-green/10 text-success-green rounded-full text-[10px] font-bold uppercase tracking-wider">Propensity High</div>
                                   </div>
                                   <h4 className="text-xl font-bold text-text-main mb-2">Inactive High-Tier Fleet</h4>
                                   <p className="text-[14px] text-text-muted font-medium mb-8 leading-relaxed">Merchants with historical volume &gt; $5k/mo who have zero transactions in the last 15 days.</p>
                                   <div className="flex items-end justify-between pt-6 border-t border-border-subtle">
                                      <div className="space-y-0.5">
                                         <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted opacity-50">Target Population</p>
                                         <p className="text-3xl font-bold text-brand-blue">1,250 <span className="text-[12px] uppercase opacity-40 font-bold tracking-normal">users</span></p>
                                      </div>
                                      <button className="h-10 px-4 border border-border-subtle rounded-md text-[11px] font-bold uppercase tracking-wider text-text-muted hover:bg-bg-primary transition-all">Refine</button>
                                   </div>
                                </div>
                                <button className="p-8 bg-bg-primary border border-dashed border-border-subtle rounded-xl flex flex-col items-center justify-center gap-4 hover:border-brand-blue hover:bg-white transition-all group">
                                   <div className="p-4 bg-white rounded-lg border border-border-subtle group-hover:scale-110 transition-all"><Database className="w-6 h-6 text-text-muted group-hover:text-brand-blue" /></div>
                                   <div className="text-center">
                                      <p className="text-[15px] font-bold text-text-muted group-hover:text-brand-blue transition-colors">Custom Segment Architect</p>
                                      <p className="text-[11px] text-text-muted mt-1 opacity-50 font-bold tracking-wider uppercase">Design manual filters</p>
                                   </div>
                                </button>
                             </div>
                          </div>
                        )}

                         {step === 2 && (
                          <div className="space-y-8">
                             <div className="p-10 bg-slate-900 rounded-xl text-white shadow-xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:scale-110 transition-transform"><Zap className="w-32 h-32" /></div>
                                <h4 className="text-[11px] font-bold uppercase tracking-wider text-white/30 mb-8 border-b border-white/5 pb-4">Strategy: High-Velocity Recovery</h4>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative">
                                   <div className="space-y-8">
                                      <div className="flex items-center gap-4">
                                         <div className="p-3 bg-emerald-500 rounded-lg text-white"><MessageSquare className="w-6 h-6" /></div>
                                         <div>
                                            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1">Phase 01: Nudge</p>
                                            <p className="text-xl font-bold">WhatsApp Enterprise</p>
                                         </div>
                                      </div>
                                      <div className="space-y-2">
                                         <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider text-white/40">Open Probability <span className="text-emerald-400">92.4%</span></div>
                                         <div className="h-1.5 bg-white/5 rounded-full overflow-hidden"><div className="w-[92.4%] h-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.5)]" /></div>
                                      </div>
                                   </div>
                                   <div className="space-y-8">
                                      <div className="flex items-center gap-4">
                                         <div className="p-3 bg-brand-blue rounded-lg text-white"><Mic2 className="w-6 h-6" /></div>
                                         <div>
                                            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-blue mb-1">Phase 02: Resolve</p>
                                            <p className="text-xl font-bold">Voice AI [Humanoid]</p>
                                         </div>
                                      </div>
                                      <div className="space-y-2">
                                         <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider text-white/40">Interactive Conversion <span className="text-brand-blue">74.8%</span></div>
                                         <div className="h-1.5 bg-white/5 rounded-full overflow-hidden"><div className="w-[74.8%] h-full bg-brand-blue shadow-[0_0_10px_rgba(37,99,235,0.5)]" /></div>
                                      </div>
                                   </div>
                                </div>
                                <div className="mt-12 text-[13px] font-medium text-white/40 leading-relaxed border-t border-white/5 pt-8">
                                   "Strategic Mix: Predictive models favor WhatsApp for synchronous recovery, escalating to Voice AI only for high-intent dormant accounts."
                                </div>
                             </div>
                          </div>
                        )}

                         {step === 3 && (
                          <div className="space-y-8">
                             <div className="p-10 bg-white border border-border-subtle rounded-xl shadow-sm relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-5"><Sparkles className="w-32 h-32" /></div>
                                <div className="flex items-center justify-between mb-16">
                                   <div>
                                      <h4 className="text-xl font-bold text-text-main mb-1">Visual Strategy Path</h4>
                                      <p className="text-[13px] text-text-muted font-medium">Predicted journey for a high-value merchant entity</p>
                                   </div>
                                   <button onClick={() => onFinish()} className="group h-12 px-6 bg-text-main rounded-lg flex items-center gap-3 text-white shadow hover:bg-brand-blue transition-all">
                                      <span className="text-[11px] font-bold uppercase tracking-wider">Editor Mode</span>
                                      <ExternalLink className="w-4 h-4" />
                                   </button>
                                </div>
                                <div className="flex items-center gap-6 justify-center py-10 relative">
                                   <div className="absolute h-px bg-border-subtle w-[80%] z-0" />
                                   
                                   <div className="flex flex-col items-center gap-4 relative z-10">
                                      <div className="w-16 h-16 rounded-xl bg-bg-primary border border-border-subtle flex items-center justify-center shadow-sm group hover:border-brand-blue transition-all">
                                         <Users className="w-6 h-6 text-text-main" />
                                      </div>
                                      <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Source</p>
                                   </div>

                                   <ArrowRight className="w-5 h-5 text-text-muted opacity-20" />

                                   <div className="flex flex-col items-center gap-4 relative z-10">
                                      <div className="w-20 h-20 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20 group animate-pulse">
                                         <MessageSquare className="w-8 h-8" />
                                      </div>
                                      <p className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider">WhatsApp</p>
                                   </div>

                                   <ArrowRight className="w-5 h-5 text-text-muted opacity-20" />

                                   <div className="flex flex-col items-center gap-4 relative z-10">
                                      <div className="w-16 h-16 rounded-xl bg-bg-primary border border-border-subtle flex items-center justify-center shadow-sm hover:border-brand-blue transition-all">
                                         <Clock className="w-6 h-6 text-text-main" />
                                      </div>
                                      <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">24H Wait</p>
                                   </div>

                                   <ArrowRight className="w-5 h-5 text-text-muted opacity-20" />

                                   <div className="flex flex-col items-center gap-4 relative z-10">
                                      <div className="w-16 h-16 rounded-xl bg-brand-blue text-white flex items-center justify-center shadow-lg shadow-brand-blue/20 hover:scale-105 transition-all">
                                         <Mic2 className="w-6 h-6" />
                                      </div>
                                      <p className="text-[10px] font-bold text-brand-blue uppercase tracking-wider">Voice AI</p>
                                   </div>
                                </div>
                             </div>
                          </div>
                        )}

                         {step === 4 && (
                          <div className="space-y-8">
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="p-10 bg-white border border-border-subtle rounded-xl shadow-sm relative overflow-hidden group">
                                   <p className="text-[11px] font-bold uppercase tracking-wider text-text-muted mb-8 border-b border-border-subtle pb-4">Standard Checklist</p>
                                   <div className="space-y-6">
                                      {[
                                         { label: 'Merchant Target Group (1.2k)', status: true },
                                         { label: 'WA Integration Link (v2)', status: true },
                                         { label: 'AI Voice Logic Synthesized', status: true },
                                         { label: 'Privacy Safeguards Active', status: true }
                                      ].map(check => (
                                         <div key={check.label} className="flex items-center gap-4 text-[15px] font-bold text-text-main">
                                            <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${check.status ? 'bg-success-green text-white' : 'bg-red-500 text-white'}`}>
                                               <CheckCircle2 className="w-4 h-4" />
                                            </div>
                                            {check.label}
                                         </div>
                                      ))}
                                   </div>
                                </div>
                                <div className="flex flex-col gap-6">
                                   <div className="flex-1 p-10 bg-slate-900 text-white rounded-xl shadow-lg relative overflow-hidden group">
                                      <p className="text-[11px] uppercase font-bold tracking-wider text-white/30 mb-4">Readiness Score</p>
                                      <p className="text-6xl font-bold tracking-tight mb-4">94%</p>
                                      <p className="text-[14px] font-medium opacity-50 leading-relaxed border-t border-white/5 pt-4">All systems active and calibrated. Distribution initiated across selected channels upon deployment.</p>
                                   </div>
                                </div>
                             </div>
                          </div>
                        )}
                     </div>

                     {/* Navigation Footer Controls */}
                     <div className="mt-16 pt-10 border-t border-border-subtle flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex items-center gap-6">
                           {step > 0 && (
                              <button 
                                onClick={handlePrev}
                                className="h-14 px-8 border border-border-subtle rounded-lg text-[13px] font-bold uppercase tracking-wider text-text-muted hover:text-text-main hover:bg-white transition-all flex items-center gap-3 shadow-sm active:scale-95"
                              >
                                 <ArrowLeft className="w-5 h-5" />
                                 Previous
                              </button>
                           )}
                           <div className="hidden lg:block">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted mb-0.5 opacity-60">Strategic Progress</p>
                              <p className="text-[13px] font-bold text-text-main tracking-tight">{5 - step} decisions remaining</p>
                           </div>
                        </div>
                        
                        <div className="flex items-center gap-6 w-full md:w-auto">
                           <button 
                              onClick={handleNext}
                              className={`h-14 px-12 rounded-lg text-[14px] font-bold uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-4 flex-1 md:flex-none shadow-sm ${
                                 step === 4 
                                 ? 'bg-success-green text-white hover:bg-emerald-600' 
                                 : 'bg-brand-blue text-white hover:bg-brand-blue-hover hover:-translate-y-0.5'
                              }`}
                           >
                              {step === 4 ? 'Launch Campaign' : 'Confirm & Proceed'}
                              <ArrowRight className="w-5 h-5" />
                           </button>
                        </div>
                     </div>
                  </motion.div>
               </AnimatePresence>
            </div>
         </div>

         {/* AI Strategy Advisor (Right Sidebar) */}
         <div className="w-[400px] border-l border-border-subtle bg-bg-primary/50 backdrop-blur-xl p-10 overflow-y-auto scrollbar-hide shrink-0">
            <div className="mb-10">
               <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 bg-brand-blue rounded-full shadow-[0_0_10px_#2563EB]" />
                  <h3 className="text-[14px] font-bold uppercase tracking-wider text-text-main">Intelligence Hub</h3>
               </div>
               <p className="text-[12px] text-text-muted font-medium">Strategic guidance based on real-time ecosystem scanning.</p>
            </div>

            <AnimatePresence mode="wait">
               {step === 0 && (
                 <motion.div key="r0" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="space-y-8">
                    <AIRecommendation 
                      title="Performance Recommendation" 
                      reasoning="Historical patterns indicate 'Payment Recovery' has a 12.4x higher efficiency in this region compared to generic alerts."
                    >
                      <button className="w-full h-12 bg-brand-blue rounded-lg text-[11px] font-bold uppercase tracking-wider text-white hover:bg-brand-blue/90 transition-all flex items-center justify-center gap-2 shadow-sm">
                         Optimize Parameters
                         <Sparkles className="w-4 h-4" />
                      </button>
                    </AIRecommendation>
                    
                     <div className="p-8 bg-slate-900 rounded-xl text-white space-y-8 shadow-lg relative overflow-hidden group">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-white/30 border-b border-white/5 pb-4 leading-none">Global Segment Benchmark</p>
                        <div className="flex items-end justify-between">
                           <div className="space-y-1">
                              <p className="text-[10px] font-bold uppercase tracking-wider opacity-40 leading-none">Sector Average</p>
                              <p className="text-2xl font-bold tracking-tight text-white/80">$9.4M</p>
                           </div>
                           <div className="text-right space-y-1">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Projected</p>
                              <p className="text-4xl font-bold tracking-tight text-emerald-400">$12.5M</p>
                           </div>
                        </div>
                        <p className="text-[13px] font-medium text-emerald-400/80 leading-relaxed italic">"Strategic configuration projected to outperform regional benchmarks by 32%."</p>
                     </div>
                 </motion.div>
               )}
               {step === 1 && (
                 <motion.div key="r1" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="space-y-8">
                   <AIRecommendation 
                     title="Refinement Guide" 
                     reasoning="140 merchants in this segment have open support tickets. Exclusion is recommended to prevent friction during recovery."
                   >
                     <div className="space-y-4">
                        <p className="text-[12px] font-bold text-text-main uppercase tracking-wider">Insight: Exclusion Filter</p>
                        <div className="p-4 bg-white border border-border-subtle rounded-xl flex items-center justify-between shadow-sm hover:border-brand-blue transition-all group cursor-pointer">
                           <div className="flex items-center gap-4">
                              <div className="w-10 h-10 bg-amber-500/10 text-amber-600 rounded-lg flex items-center justify-center"><Users className="w-5 h-5" /></div>
                              <div>
                                 <p className="text-[13px] font-bold tracking-tight leading-none mb-1">Security Tickets</p>
                                 <p className="text-[11px] text-text-muted font-bold tracking-wider leading-none">140 Entities</p>
                              </div>
                           </div>
                           <CheckCircle2 className="w-5 h-5 text-amber-500" />
                        </div>
                     </div>
                   </AIRecommendation>

                   <div className="bg-slate-900 p-8 rounded-xl text-white shadow-lg relative overflow-hidden group">
                      <p className="text-[10px] font-bold tracking-wider text-white/30 uppercase mb-8 border-b border-white/5 pb-4">Real-Time Stats</p>
                      <div className="space-y-6">
                         <div className="space-y-3">
                            <div className="flex items-center justify-between text-[11px]">
                               <span className="opacity-40 flex items-center gap-2 font-bold uppercase tracking-wider"><MessageSquare className="w-4 h-4" /> Reach Ability</span>
                               <span className="font-bold text-emerald-400 text-lg">92.4%</span>
                            </div>
                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden"><div className="w-[92.4%] h-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.5)]" /></div>
                         </div>
                         <div className="space-y-3">
                            <div className="flex items-center justify-between text-[11px]">
                               <span className="opacity-40 flex items-center gap-2 font-bold uppercase tracking-wider"><Mic2 className="w-4 h-4" /> Voice Success</span>
                               <span className="font-bold text-brand-blue text-lg">74.8%</span>
                            </div>
                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden"><div className="w-[74.8%] h-full bg-brand-blue shadow-[0_0_10px_rgba(37,99,235,0.5)]" /></div>
                         </div>
                      </div>
                      <div className="pt-8 mt-8 grid grid-cols-2 gap-8 border-t border-white/5">
                         <div>
                            <p className="text-[10px] font-bold text-white/20 uppercase tracking-wider mb-1">Avg. LTV</p>
                            <p className="text-2xl font-bold tracking-tight">$1.4k</p>
                         </div>
                         <div>
                            <p className="text-[10px] font-bold text-white/20 uppercase tracking-wider mb-1">Risk Profile</p>
                            <p className="text-2xl font-bold tracking-tight text-amber-400">Critical</p>
                         </div>
                      </div>
                   </div>
                 </motion.div>
               )}
               {step >= 3 && (
                 <motion.div key="r3" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}>
                    <div className="p-10 bg-emerald-500 rounded-xl text-white shadow-lg relative overflow-hidden group">
                       <TrendingUp className="w-48 h-48 absolute -right-12 -bottom-12 opacity-10" />
                       <p className="text-[11px] font-bold uppercase tracking-wider opacity-40 mb-10 border-b border-white/10 pb-4">Strategy Outlook</p>
                       <div className="space-y-10 relative">
                          <div className="space-y-1">
                             <p className="text-5xl font-bold tracking-tight leading-none">$1.2M</p>
                             <p className="text-[11px] font-bold uppercase tracking-wider opacity-50">Est. Monthly Recovery</p>
                          </div>
                          <div className="h-px bg-white/10 w-2/3" />
                          <div className="space-y-1">
                             <p className="text-4xl font-bold tracking-tight leading-none">84%</p>
                             <p className="text-[11px] font-bold uppercase tracking-wider opacity-50">Confidence Score</p>
                          </div>
                       </div>
                    </div>
                 </motion.div>
               )}
             </AnimatePresence>
          </div>
       </div>
    </div>
  );
}

// --- View: Engine (Existing Node Builder) ---

function EngineView({ 
  nodes, edges, zoom, pan, onZoom, selectedNodeId, setSelectedNodeId, 
  isSimulating, setIsSimulating, simulationStep, currentVersion,
  onSwitchToWizard, onBack 
}: any) {
  const [showVersionDropdown, setShowVersionDropdown] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const selectedNode = nodes.find((n: any) => n.id === selectedNodeId);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Top Bar with Versioning */}
      <div className="h-16 bg-white border-b border-border-subtle px-6 flex items-center justify-between z-40 shadow-sm shrink-0">
        <div className="flex items-center gap-4">
           <button onClick={onBack} className="p-2 hover:bg-bg-primary rounded-full text-text-muted"><ArrowLeft className="w-4 h-4" /></button>
           <div className="w-px h-6 bg-border-subtle" />
           <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-blue/10 rounded-lg">
                <Layout className="w-5 h-5 text-brand-blue" />
              </div>
              <div>
                <h1 className="text-[15px] font-bold text-text-main tracking-tight flex items-center gap-2">
                  Merchant Recovery Logic
                  <span className="px-2 py-0.5 bg-yellow-400/10 border border-yellow-400/20 text-yellow-600 text-[10px] font-bold rounded uppercase tracking-widest ml-1">Draft</span>
                </h1>
              </div>
           </div>
           
           <div className="w-px h-6 bg-border-subtle mx-2" />
           
           <div className="relative">
              <button 
                onClick={() => setShowVersionDropdown(!showVersionDropdown)}
                className="flex items-center gap-2 bg-bg-primary border border-border-subtle rounded px-3 py-1.5 cursor-pointer hover:bg-white transition-all shadow-sm"
              >
                <div className={`w-2 h-2 rounded-full ${currentVersion.status === 'Live' ? 'bg-success-green shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-yellow-400'}`} />
                <span className="text-[12px] font-bold text-text-main">{currentVersion.name}</span>
                <ChevronDown className="w-3.5 h-3.5 text-text-muted" />
              </button>
              
              <AnimatePresence>
                {showVersionDropdown && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute top-10 left-0 w-48 bg-white border border-border-subtle rounded-lg shadow-2xl py-2 z-50 overflow-hidden"
                  >
                    {[
                      { id: 'v1', name: 'v1 (Live)', status: 'Live' },
                      { id: 'v2', name: 'v2 (Draft)', status: 'Draft' },
                    ].map(v => (
                       <button 
                         key={v.id}
                         className="w-full px-4 py-2 flex items-center justify-between hover:bg-bg-primary group"
                       >
                          <div className="flex items-center gap-2">
                             <div className={`w-1.5 h-1.5 rounded-full ${v.status === 'Live' ? 'bg-success-green' : 'bg-yellow-400'}`} />
                             <span className="text-[12px] font-bold text-text-main">{v.name}</span>
                          </div>
                          {v.id === currentVersion.id && <Check className="w-4 h-4 text-brand-blue" />}
                       </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
           </div>
        </div>

        <div className="flex items-center gap-3">
           <button 
             onClick={() => onSwitchToWizard()}
             className="px-4 py-2 border border-brand-blue/30 text-brand-blue bg-brand-blue/5 rounded font-bold text-[12px] hover:bg-brand-blue/10 transition-all flex items-center gap-2"
           >
              <Sparkles className="w-4 h-4" />
              Switch to AI Mode
           </button>
           <button 
             onClick={() => setIsSimulating(!setIsSimulating)}
             className={`px-4 py-2 rounded font-bold text-[12px] flex items-center gap-2 transition-all shadow-sm ${
               isSimulating ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-bg-primary text-text-muted border border-border-subtle hover:text-text-main'
             }`}
           >
             <Terminal className={`w-3.5 h-3.5 ${isSimulating ? 'animate-pulse' : ''}`} />
             {isSimulating ? 'Stop Debug' : 'Test Run'}
           </button>
           <button className="px-5 py-2 bg-brand-blue text-white rounded font-bold text-[12px] shadow-lg shadow-brand-blue/20 hover:bg-brand-blue/90 active:scale-95 transition-all flex items-center gap-2">
             <Save className="w-4 h-4" />
             Publish Version
           </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative">
        <div 
          ref={canvasRef}
          className="flex-1 relative overflow-hidden bg-[#f8fafc] cursor-grab active:cursor-grabbing"
          style={{ 
            backgroundImage: `radial-gradient(circle, #cbd5e1 1px, transparent 1px)`,
            backgroundSize: `${32 * zoom}px ${32 * zoom}px`
          }}
        >
          {/* Zoom Interface */}
          <div className="absolute top-6 left-6 z-30 flex gap-1 p-1 bg-white border border-border-subtle rounded-lg shadow-xl">
             <button onClick={() => onZoom(0.1)} className="p-2 hover:bg-bg-primary rounded transition-all text-text-muted hover:text-brand-blue"><ZoomIn className="w-4 h-4" /></button>
             <button onClick={() => onZoom(-0.1)} className="p-2 hover:bg-bg-primary rounded transition-all text-text-muted hover:text-brand-blue"><ZoomOut className="w-4 h-4" /></button>
          </div>

          <motion.div style={{ scale: zoom, originX: 0, originY: 0, x: pan.x, y: pan.y }} className="absolute inset-0">
            {/* SVG Edges */}
            <svg className="absolute inset-0 pointer-events-none" style={{ overflow: 'visible' }}>
              {edges.map((edge: any) => {
                const fN = nodes.find((n: any) => n.id === edge.from);
                const tN = nodes.find((n: any) => n.id === edge.to);
                if (!fN || !tN) return null;
                const sX = fN.x + 200; const sY = fN.y + 40; const eX = tN.x; const eY = tN.y + 40;
                return (
                  <path 
                    key={edge.id}
                    d={`M ${sX} ${sY} C ${(sX+eX)/2} ${sY}, ${(sX+eX)/2} ${eY}, ${eX} ${eY}`}
                    fill="none" stroke="#94a3b8" strokeWidth="2"
                  />
                );
              })}
            </svg>

            {/* Nodes */}
            {nodes.map((node: any) => (
              <NodeCard 
                key={node.id} 
                node={node} 
                isSelected={selectedNodeId === node.id}
                isActiveRun={isSimulating && (simulationStep === nodes.indexOf(node))}
                onClick={() => setSelectedNodeId(node.id)}
                icon={<Mic2 className="w-4 h-4" />}
                className="border-brand-blue"
              />
            ))}
          </motion.div>
        </div>

        {/* Mock Side Panel */}
        <div className="w-80 bg-white border-l border-border-subtle flex flex-col p-5">
           {selectedNode ? (
             <div className="space-y-6">
                <h3 className="text-[14px] font-black uppercase italic tracking-tighter text-brand-blue">Properties Panel</h3>
                <div className="space-y-4">
                   <div>
                      <label className="text-[10px] font-black uppercase text-text-muted mb-2">Node Name</label>
                      <input className="w-full bg-bg-primary border border-border-subtle rounded-lg p-2 text-[12px] font-bold outline-none" defaultValue={selectedNode.label} />
                   </div>
                   <div className="p-4 bg-bg-primary rounded-xl border border-border-subtle">
                      <p className="text-[11px] font-bold text-text-main">Advanced Mapping</p>
                      <p className="text-[10px] text-text-muted mt-1 leading-relaxed">Configure how data flows from the trigger into this execution step.</p>
                   </div>
                </div>
             </div>
           ) : (
             <div className="flex flex-col items-center justify-center p-10 h-full text-center space-y-4">
                <div className="w-16 h-16 bg-bg-primary border border-border-subtle rounded-full flex items-center justify-center text-text-muted opacity-30">
                   <Layout className="w-8 h-8" />
                </div>
                <h4 className="text-[14px] font-black uppercase italic text-text-main">No Selection</h4>
                <p className="text-[12px] text-text-muted font-medium">Click on a node to configure its logic.</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}

// --- Node Card Helper ---

function NodeCard({ node, isSelected, isActiveRun, onClick, icon, className }: any) {
  return (
    <motion.div 
      initial={false}
      animate={{ x: node.x, y: node.y, scale: isSelected ? 1.05 : 1 }}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className={`absolute w-[200px] bg-white rounded-xl border-2 p-4 shadow-xl cursor-default transition-all z-10 select-none ${className} ${isSelected ? 'ring-2 ring-brand-blue' : ''} ${isActiveRun ? 'bg-blue-50 border-brand-blue shadow-brand-blue/20' : ''}`}
    >
      <div className="flex items-center gap-3">
         <div className="p-2 bg-bg-primary border border-border-subtle rounded-lg">{icon}</div>
         <div className="flex-1 min-w-0">
            <p className="text-[12px] font-black truncate text-text-main uppercase italic">{node.label}</p>
            <p className="text-[9px] font-bold text-text-muted uppercase tracking-widest mt-0.5">{node.type}</p>
         </div>
      </div>
      <div className="absolute right-[-8px] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-slate-200 rounded-full" />
      <div className="absolute left-[-8px] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-slate-200 rounded-full" />
    </motion.div>
  );
}
