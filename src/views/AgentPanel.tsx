import React, { useState } from 'react';
import { 
  Plus, Search, Play, Edit2, PhoneIncoming, 
  PhoneOutgoing, Globe, Terminal, Send, CheckCircle2, 
  ArrowRight, ArrowLeft, Upload, Database, Code, 
  Zap, FileText, Bot, Mic2, X, Command
} from 'lucide-react';
import { voiceTemplates, mockTools } from '../mockData';
import { motion, AnimatePresence } from 'motion/react';

type WizardStep = 
  | 'start' 
  | 'usecase' 
  | 'knowledge' 
  | 'prompt' 
  | 'tools' 
  | 'voice' 
  | 'playground' 
  | 'review';

export default function AgentPanel() {
  const [currentStep, setCurrentStep] = useState<WizardStep>('start');
  const [useTemplate, setUseTemplate] = useState<boolean>(false);
  
  const steps: { key: WizardStep; label: string }[] = [
    { key: 'start', label: 'Starting Point' },
    { key: 'usecase', label: 'Use Case' },
    { key: 'knowledge', label: 'Knowledge' },
    { key: 'prompt', label: 'AI Prompt' },
    { key: 'tools', label: 'Tools & API' },
    { key: 'voice', label: 'Voice & Lang' },
    { key: 'playground', label: 'Playground' },
    { key: 'review', label: 'Finish' },
  ];

  const handleNext = () => {
    const idx = steps.findIndex(s => s.key === currentStep);
    if (idx < steps.length - 1) setCurrentStep(steps[idx + 1].key);
  };

  const handleBack = () => {
    const idx = steps.findIndex(s => s.key === currentStep);
    if (idx > 0) setCurrentStep(steps[idx - 1].key);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header & Stepper */}
      <div className="bg-bg-secondary border border-border-subtle rounded-lg p-6 shadow-sm">
        <div className="flex items-center justify-between mb-8">
           <div>
             <h1 className="text-xl font-bold text-text-main tracking-tight">Voice Agent Deployment</h1>
             <p className="text-text-muted text-[13px]">Configure, train, and deploy high-performance voice agents.</p>
           </div>
           <div className="flex gap-2">
             <button 
               onClick={handleBack}
               disabled={currentStep === 'start'}
               className="px-4 py-2 border border-border-subtle rounded text-[12px] font-bold text-text-muted hover:bg-bg-primary disabled:opacity-30 transition-all flex items-center gap-2"
             >
               <ArrowLeft className="w-3.5 h-3.5" />
               Previous
             </button>
             {currentStep !== 'review' ? (
               <button 
                 onClick={handleNext}
                 className="px-5 py-2 bg-brand-blue text-white rounded font-bold text-[12px] hover:bg-brand-blue/90 shadow-sm flex items-center gap-2 active:scale-95 transition-all"
               >
                 Continue
                 <ArrowRight className="w-3.5 h-3.5" />
               </button>
             ) : (
               <button className="px-6 py-2 bg-success-green text-white rounded font-bold text-[12px] hover:bg-success-green/90 shadow-md flex items-center gap-2 active:scale-95 transition-all">
                 <CheckCircle2 className="w-4 h-4" />
                 Deploy Agent
               </button>
             )}
           </div>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-between px-2">
          {steps.map((step, i) => {
            const isActive = step.key === currentStep;
            const isCompleted = steps.findIndex(s => s.key === currentStep) > i;
            
            return (
              <React.Fragment key={step.key}>
                <div className="flex flex-col items-center gap-2 group cursor-pointer" onClick={() => setCurrentStep(step.key)}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold transition-all border-2 ${
                    isActive ? 'bg-brand-blue border-brand-blue text-white ring-4 ring-brand-blue/10' : 
                    isCompleted ? 'bg-success-green border-success-green text-white' : 
                    'bg-white border-border-subtle text-text-muted hover:border-brand-blue/50'
                  }`}>
                    {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? 'text-brand-blue' : 'text-text-muted'}`}>
                    {step.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-[2px] mb-6 mx-2 ${isCompleted ? 'bg-success-green' : 'bg-border-subtle'}`} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Wizard Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="min-h-[500px]"
        >
          {currentStep === 'start' && <StepStart />}
          {currentStep === 'usecase' && <StepUseCase />}
          {currentStep === 'knowledge' && <StepKnowledge />}
          {currentStep === 'prompt' && <StepPrompt />}
          {currentStep === 'tools' && <StepTools />}
          {currentStep === 'voice' && <StepVoice />}
          {currentStep === 'playground' && <StepPlayground />}
          {currentStep === 'review' && <StepReview />}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

// --- Wizard Steps Components ---

function StepStart() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto py-10">
      <div className="bg-bg-secondary border border-border-subtle rounded-xl p-8 hover:border-brand-blue/50 transition-all group cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-1">
        <div className="w-16 h-16 bg-brand-blue/10 rounded-2xl flex items-center justify-center text-brand-blue mb-6 group-hover:scale-110 transition-transform">
          <Bot className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-text-main mb-2">Use from Template</h3>
        <p className="text-text-muted text-[13px] mb-8 leading-relaxed">Select from a pre-configured list of enterprise voice agents optimized for common business flows.</p>
        
        <div className="space-y-3 mb-8 text-[12px]">
           {voiceTemplates.map(t => (
             <div key={t.id} className="p-3 bg-bg-primary border border-border-subtle rounded flex items-center justify-between hover:bg-white transition-colors">
                <span className="font-bold text-text-main">{t.title}</span>
                <span className="text-brand-blue font-bold cursor-pointer hover:underline">Preview</span>
             </div>
           ))}
        </div>
        <button className="w-full py-3 bg-brand-blue text-white rounded font-bold text-[13px] hover:bg-brand-blue/90 shadow-md">Select Template</button>
      </div>

      <div className="bg-[#111827] border border-white/5 rounded-xl p-8 hover:border-brand-blue/50 transition-all group cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-1 relative overflow-hidden">
        <Zap className="absolute -right-4 -top-4 w-32 h-32 text-brand-blue opacity-5" />
        <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
          <Command className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-white mb-2">Create from Scratch</h3>
        <p className="text-text-muted text-[13px] mb-8 leading-relaxed">Start with a blank canvas and build a custom logic flow, prompt, and tool integrations for bespoke needs.</p>
        <div className="mt-12">
          <button className="w-full py-3 bg-white text-[#111827] rounded font-bold text-[13px] hover:bg-gray-100 shadow-md">Start Blank Session</button>
        </div>
      </div>
    </div>
  );
}

function StepUseCase() {
  return (
    <div className="max-w-2xl mx-auto bg-bg-secondary border border-border-subtle rounded-xl shadow-sm p-10 space-y-10">
      <div className="space-y-4">
        <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest">Problem Statement</label>
        <textarea 
          placeholder="Example: Call merchants with drop in sales and encourage promotion activation..."
          className="w-full h-32 bg-bg-primary border border-border-subtle rounded-lg p-5 text-[14px] text-text-main leading-relaxed focus:ring-4 focus:ring-brand-blue/5 focus:border-brand-blue/50 transition-all shadow-inner outline-none font-medium"
        />
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
           <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest">Target Entity</label>
           <select className="w-full p-3 bg-bg-primary border border-border-subtle rounded-lg text-[13px] font-bold outline-none cursor-pointer">
              <option>Merchant / Business Owner</option>
              <option>Retail Customer (B2C)</option>
              <option>Internal Employee / Admin</option>
           </select>
        </div>
        <div className="space-y-4">
           <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest">Primary Objective</label>
           <select className="w-full p-3 bg-bg-primary border border-border-subtle rounded-lg text-[13px] font-bold outline-none cursor-pointer">
              <option>Revenue Recovery (Collections)</option>
              <option>Onboarding & Activation</option>
              <option>Verification & Compliance</option>
              <option>Surveys & Feedback</option>
           </select>
        </div>
      </div>
    </div>
  );
}

function StepKnowledge() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-bg-secondary border border-border-subtle rounded-xl shadow-sm p-10">
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-border-subtle rounded-xl p-12 bg-bg-primary hover:bg-white hover:border-brand-blue/40 transition-all cursor-pointer group">
           <div className="w-16 h-16 bg-white border border-border-subtle rounded-full flex items-center justify-center text-text-muted group-hover:text-brand-blue group-hover:scale-110 transition-all mb-4 shadow-sm">
              <Upload className="w-6 h-6" />
           </div>
           <p className="text-[14px] font-bold text-text-main">Click to upload training data or drop files</p>
           <p className="text-[12px] text-text-muted mt-2">PDF, DOCX, TXT (Max 50MB total)</p>
        </div>

        <div className="mt-8 space-y-3">
           <h4 className="text-[11px] font-bold text-text-muted uppercase tracking-widest">Uploaded Sources</h4>
           <div className="flex items-center justify-between p-3 bg-white border border-border-subtle rounded-lg">
              <div className="flex items-center gap-3">
                 <FileText className="w-4 h-4 text-brand-blue" />
                 <span className="text-[13px] font-bold text-text-main tracking-tight">Q4_Merchant_Promotion_Guide.pdf</span>
                 <span className="text-[10px] bg-bg-primary px-1.5 py-0.5 rounded text-text-muted uppercase font-bold">1.2 MB</span>
              </div>
              <button className="text-text-muted hover:text-red-500 transition-colors"><X className="w-4 h-4" /></button>
           </div>
           <div className="flex items-center justify-between p-3 bg-white border border-border-subtle rounded-lg opacity-60">
              <div className="flex items-center gap-3">
                 <FileText className="w-4 h-4 text-brand-blue" />
                 <span className="text-[13px] font-bold text-text-main tracking-tight">Terms_and_Conditions_V4.docx</span>
                 <span className="text-[10px] bg-bg-primary px-1.5 py-0.5 rounded text-text-muted uppercase font-bold">450 KB</span>
              </div>
              <button className="text-text-muted hover:text-red-500 transition-colors"><X className="w-4 h-4" /></button>
           </div>
        </div>
      </div>

      <div className="bg-[#111827] border border-white/5 rounded-xl p-8">
        <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest mb-4">Remote URL Crawler</label>
        <div className="flex gap-2">
           <input 
             type="text" 
             placeholder="https://help.yoursaaS.com/payout-guide" 
             className="flex-1 bg-white/5 border border-white/10 rounded-lg p-3 text-[13px] text-white outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 transition-all font-medium"
           />
           <button className="px-6 py-2 bg-brand-blue text-white rounded font-bold text-[12px] hover:bg-brand-blue/90">Add Source</button>
        </div>
        <p className="text-[11px] text-text-muted mt-3">External URLs will be periodically scraped for fresh knowledge retrieval (RAG).</p>
      </div>
    </div>
  );
}

function StepPrompt() {
  const sections = [
    { title: 'Core Objective', content: 'Incentivize the merchant to activate their promotion by highlighting business growth and ease of use.' },
    { title: 'Step-by-Step Flow', content: '1. Greet and Name Check\n2. Note drop in recent GTV\n3. Propese the "Tier 1 Sales Boost" promotion\n4. Ask for verbal consent to trigger activation API' },
    { title: 'Operational Constraints', content: '- Do not promise specific ROI numbers.\n- If user says they are busy, ask for a better time to call back.\n- Use a professional yet empathetic tone.' },
    { title: 'Fallback Scenarios', content: '- Invalid Phone: Log error and end.\n- Objection: Explain cost is $0 for first month.' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="bg-bg-secondary border border-border-subtle rounded-xl p-6 shadow-sm">
           <div className="flex items-center justify-between mb-6">
              <h3 className="text-[14px] font-bold text-text-main flex items-center gap-2">
                 <Bot className="w-4 h-4 text-brand-blue" />
                 AI Prompt Blueprint
              </h3>
              <button className="text-[11px] font-bold text-brand-blue hover:underline flex items-center gap-1">
                 <Zap className="w-3 h-3" />
                 Refine with AI
              </button>
           </div>
           
           <div className="space-y-6">
              {sections.map((s, i) => (
                <div key={i} className="space-y-2">
                   <div className="flex items-center justify-between">
                      <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{s.title}</label>
                      <button className="text-[10px] text-text-muted hover:text-text-main"><Edit2 className="w-3 h-3" /></button>
                   </div>
                   <textarea 
                     className="w-full h-24 bg-bg-primary border border-border-subtle rounded p-3 text-[12px] text-text-main font-medium leading-relaxed outline-none focus:border-brand-blue/50 transition-all"
                     defaultValue={s.content}
                   />
                </div>
              ))}
           </div>
        </div>
      </div>

      <div className="bg-[#111827] rounded-xl overflow-hidden shadow-2xl flex flex-col border border-white/5">
         <div className="p-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-red-400"></div>
               <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
               <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
               <span className="ml-2 text-[10px] font-bold text-text-muted uppercase tracking-widest">Logic Visualization</span>
            </div>
            <Terminal className="w-4 h-4 text-text-muted" />
         </div>
         <div className="flex-1 p-10 font-mono text-[11px] leading-relaxed relative">
            <div className="space-y-6">
               <div className="p-3 bg-white/5 border-l-2 border-brand-blue rounded-r">
                  <span className="text-brand-blue font-bold">INITIALIZATION</span> {'{'}
                  <div className="ml-4 text-white/60">
                     Voice: "Neutral Male"<br/>
                     Sentiment: "Encouraging"<br/>
                     Wait_for_Speech_Stop: true
                  </div>
                  {'}'}
               </div>
               <div className="p-3 bg-white/5 border-l-2 border-brand-blue rounded-r">
                  <span className="text-brand-blue font-bold">STATE: GREETING</span>
                  <div className="ml-4 text-white/60 italic">"Hi [name], Sarah here from Action Engine..."</div>
               </div>
               <div className="p-3 bg-white/5 border-l-2 border-brand-blue rounded-r relative overflow-hidden group">
                  <div className="absolute inset-0 bg-brand-blue/5 animate-pulse"></div>
                  <span className="text-brand-blue font-bold relative">DECISION_NODE: OBJECTION_HANDLING</span>
                  <div className="ml-4 text-white/60 relative">
                     IF input contains "Price", "Cost":<br/>
                     &nbsp;&nbsp;GOTO "Value_Prop_Discount"<br/>
                     ELSE:<br/>
                     &nbsp;&nbsp;GOTO "CTA_Activation"
                  </div>
               </div>
            </div>
            <div className="absolute bottom-6 right-6 p-4 bg-bg-secondary/5 border border-white/10 rounded-lg text-white/40">
               <p className="text-[10px] font-bold mb-1">Estimated Persona Score</p>
               <div className="text-xl font-bold text-white">92.5</div>
            </div>
         </div>
      </div>
    </div>
  );
}

function StepTools() {
  const [activeTab, setActiveTab] = useState('body');
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left: Tool Selection & Mapping */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-bg-secondary border border-border-subtle rounded-xl p-6 shadow-sm">
           <h3 className="text-[14px] font-bold text-text-main flex items-center gap-2 mb-6">
              <Zap className="w-4 h-4 text-brand-blue" />
              Agent Capability Matrix
           </h3>
           
           <div className="space-y-4">
              <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest">Authorized Tools</label>
              {mockTools.map(t => (
                <div key={t.id} className="flex items-center gap-3 p-3 bg-bg-primary border border-border-subtle rounded hover:border-brand-blue transition-colors cursor-pointer group">
                   <div className="w-5 h-5 rounded border border-border-subtle bg-white flex items-center justify-center group-hover:bg-brand-blue transition-colors">
                      <div className="w-2 h-2 bg-brand-blue rounded-full group-hover:bg-white"></div>
                   </div>
                   <div className="flex-1">
                      <p className="text-[12px] font-bold text-text-main">{t.name}</p>
                      <p className="text-[10px] text-text-muted font-mono">{t.method} {t.endpoint}</p>
                   </div>
                </div>
              ))}
              <button className="w-full py-2 border border-dashed border-border-subtle rounded text-[11px] font-bold text-text-muted hover:text-brand-blue hover:border-brand-blue transition-all flex items-center justify-center gap-2">
                 <Plus className="w-3 h-3" />
                 Connect New API Source
              </button>
           </div>

           <div className="mt-10 pt-8 border-t border-border-subtle space-y-4">
              <h4 className="text-[11px] font-bold text-text-muted uppercase tracking-widest">Logic Mapping</h4>
              <div className="p-4 bg-bg-primary border border-border-subtle rounded-lg space-y-4">
                 <div className="flex items-center gap-2 bg-white p-2 rounded border border-border-subtle shadow-sm">
                    <span className="text-[11px] font-bold text-text-muted">IF</span>
                    <span className="text-[11px] font-mono p-1 bg-bg-primary rounded">User provides consent</span>
                 </div>
                 <div className="flex justify-center"><ArrowRight className="w-3 h-3 text-text-muted" /></div>
                 <div className="flex items-center gap-2 bg-brand-blue p-2 rounded shadow-sm">
                    <span className="text-[11px] font-bold text-white">TRIGGER</span>
                    <span className="text-[11px] font-bold text-white uppercase bg-white/10 px-1.5 py-0.5 rounded">Activation API</span>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Right: Detailed API Config (Postman-style) */}
      <div className="lg:col-span-8 bg-[#111827] rounded-xl border border-white/5 flex flex-col shadow-2xl overflow-hidden">
         <div className="p-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
            <h3 className="text-white font-bold text-[13px] flex items-center gap-2">
               <Code className="w-4 h-4 text-brand-blue" />
               Configuration: Trigger Payment Link
            </h3>
            <div className="flex gap-2">
               <button className="px-3 py-1.5 bg-white/10 text-white rounded text-[11px] font-bold hover:bg-white/20 transition-all">Test Config</button>
               <button className="px-3 py-1.5 bg-brand-blue text-white rounded text-[11px] font-bold">Persist Settings</button>
            </div>
         </div>

         <div className="p-6 space-y-6">
            <div className="flex gap-2">
               <div className="w-24 p-3 bg-white/10 text-brand-blue border border-white/20 rounded-lg text-[13px] font-bold text-center">POST</div>
               <input 
                 className="flex-1 bg-white/5 border border-white/10 rounded-lg p-3 text-[13px] text-white outline-none focus:border-brand-blue/50 font-mono"
                 defaultValue="https://api.actionengine.io/v1/payouts/link"
               />
            </div>

            <div className="border-b border-white/10 flex gap-6">
               {['URL Params', 'Query Params', 'Headers', 'Body', 'Auth'].map(tab => (
                 <button 
                  key={tab}
                  onClick={() => setActiveTab(tab.toLowerCase())}
                  className={`pb-3 text-[11px] font-bold uppercase tracking-widest transition-all relative ${
                    activeTab === tab.toLowerCase() ? 'text-brand-blue' : 'text-text-muted hover:text-white'
                  }`}
                 >
                   {tab}
                   {activeTab === tab.toLowerCase() && <motion.div layoutId="apiTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-blue" />}
                 </button>
               ))}
            </div>

            <div className="bg-white/5 rounded-lg border border-white/10 p-6 font-mono text-[12px] min-h-[300px]">
               {activeTab === 'body' ? (
                 <div className="text-brand-blue leading-relaxed">
                   {'{'}<br/>
                   &nbsp;&nbsp;<span className="text-white">"merchant_id"</span>: <span className="text-emerald-400">"{'{{'}merchant_id{'}}'}"</span>,<br/>
                   &nbsp;&nbsp;<span className="text-white">"amount"</span>: <span className="text-emerald-400">"{'{{'}pending_balance{'}}'}"</span>,<br/>
                   &nbsp;&nbsp;<span className="text-white">"currency"</span>: <span className="text-emerald-400">"INR"</span>,<br/>
                   &nbsp;&nbsp;<span className="text-white">"expiry"</span>: <span className="text-emerald-400">"86400"</span><br/>
                   {'}'}
                 </div>
               ) : (
                 <div className="flex flex-col items-center justify-center h-full py-20 grayscale opacity-30">
                    <Database className="w-12 h-12 mb-4" />
                    <p>No attributes defined for this section</p>
                 </div>
               )}
            </div>

            <div className="grid grid-cols-3 gap-4">
               <div>
                  <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2">Timeout (MS)</label>
                  <input className="w-full bg-white/5 border border-white/10 rounded p-2 text-white text-[12px] font-mono outline-none" defaultValue="5000" />
               </div>
               <div>
                  <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2">Max TPS</label>
                  <input className="w-full bg-white/5 border border-white/10 rounded p-2 text-white text-[12px] font-mono outline-none" defaultValue="20" />
               </div>
               <div>
                  <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2">Retry Policy</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded p-2 text-white text-[12px] font-mono outline-none">
                     <option>Exponential Backoff</option>
                     <option>Immediate Retry</option>
                     <option>None</option>
                  </select>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function StepVoice() {
  const voices = [
    { name: 'Sarah (Professional)', gender: 'Female', pitch: 'Warm' },
    { name: 'David (Corporate)', gender: 'Male', pitch: 'Deep' },
    { name: 'Alex (Energetic)', gender: 'Neutral', pitch: 'Fast' },
    { name: 'Priya (Empathetic)', gender: 'Female', pitch: 'Soft' },
  ];

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 py-10">
      <div className="bg-bg-secondary border border-border-subtle rounded-xl p-8 shadow-sm">
         <h3 className="text-[14px] font-bold text-text-main flex items-center gap-2 mb-8">
            <Globe className="w-4 h-4 text-text-muted" />
            Linguistic Settings
         </h3>
         
         <div className="space-y-6">
            <div className="space-y-3">
               <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest">Base Language</label>
               <select className="w-full p-4 bg-bg-primary border border-border-subtle rounded-lg text-[14px] font-bold outline-none appearance-none cursor-pointer">
                  <option>English (India)</option>
                  <option>Hindi (Standard)</option>
                  <option>Hinglish (Hybrid)</option>
                  <option>English (US - Global)</option>
               </select>
            </div>
            <div className="space-y-3">
               <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest">Localization Profile</label>
               <div className="grid grid-cols-3 gap-2">
                  <button className="p-3 bg-brand-blue/10 border border-brand-blue text-brand-blue text-[11px] font-bold rounded">Tier 1 Urban</button>
                  <button className="p-3 bg-bg-primary border border-border-subtle text-text-muted text-[11px] font-bold rounded">Rural Semi</button>
                  <button className="p-3 bg-bg-primary border border-border-subtle text-text-muted text-[11px] font-bold rounded">Neutral Intl</button>
               </div>
            </div>
         </div>
      </div>

      <div className="bg-bg-secondary border border-border-subtle rounded-xl p-8 shadow-sm">
         <h3 className="text-[14px] font-bold text-text-main flex items-center gap-2 mb-8">
            <Mic2 className="w-4 h-4 text-text-muted" />
            Synthesized Voice Profile
         </h3>

         <div className="space-y-4">
            {voices.map((v, i) => (
              <div key={i} className={`p-4 border rounded-xl flex items-center justify-between group cursor-pointer transition-all ${
                i === 0 ? 'bg-bg-primary border-brand-blue' : 'bg-white border-border-subtle hover:border-brand-blue/40'
              }`}>
                 <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${i === 0 ? 'bg-brand-blue text-white' : 'bg-bg-primary text-text-muted'}`}>
                       <Play className="w-4 h-4" />
                    </div>
                    <div>
                       <p className="font-bold text-text-main text-[13px]">{v.name}</p>
                       <p className="text-[11px] text-text-muted uppercase font-bold tracking-tight">{v.gender} • {v.pitch}</p>
                    </div>
                 </div>
                 {i === 0 && <CheckCircle2 className="w-5 h-5 text-brand-blue" />}
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}

function StepPlayground() {
  const [chatLog, setChatLog] = useState([
    { role: 'agent', type: 'speech', text: 'Namaste! I am calling from Action Engine support. Am I speaking with the store manager?' },
    { role: 'user', type: 'speech', text: 'Yes, this is Rahul. Who is this?' },
    { role: 'agent', type: 'speech', text: 'Hi Rahul! I noticed your recent sales for "Tier 1 Sales Boost" have dipped. Would you like to activate a special promo to recover?' },
    { role: 'system', type: 'api', text: 'Triggering Payout_Link_API [ merchant_id: 10243 ]' },
  ]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[600px]">
       {/* Simulation Inputs */}
       <div className="lg:col-span-4 space-y-6">
          <div className="bg-bg-secondary border border-border-subtle rounded-xl p-6 shadow-sm flex flex-col h-full">
            <h3 className="text-[14px] font-bold text-text-main mb-6">Simulation Controls</h3>
            
            <div className="space-y-6 flex-1">
               <div className="space-y-3">
                  <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest">Mock Scenario</label>
                  <select className="w-full p-3 bg-bg-primary border border-border-subtle rounded-lg text-[13px] font-bold">
                     <option>Initial Reachout (Successful)</option>
                     <option>Busy / Unavailable Replay</option>
                     <option>Pricing Objection Handle</option>
                     <option>API Failure Recovery</option>
                  </select>
               </div>
               
               <div className="p-5 bg-bg-primary border border-border-subtle rounded-xl flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-white border border-border-subtle rounded-full flex items-center justify-center text-brand-blue animate-pulse">
                     <PhoneIncoming className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-text-main">Simulate Call</h4>
                  <p className="text-[11px] text-text-muted leading-relaxed px-4">Open an interactive voice session to test latentcy and sentiment mapping.</p>
                  <button className="px-6 py-2.5 bg-brand-blue text-white rounded-full font-bold text-[12px] shadow-lg shadow-brand-blue/30 active:scale-95 transition-all">Start Virtual Call</button>
               </div>
            </div>

            <div className="pt-6 border-t border-border-subtle">
               <div className="flex items-center gap-2 mb-4">
                  <Code className="w-4 h-4 text-text-muted" />
                  <span className="text-[11px] font-bold text-text-muted uppercase tracking-widest">Runtime Headers</span>
               </div>
               <div className="font-mono text-[10px] text-emerald-600 bg-[#111827] p-2 rounded border border-white/5 truncate">
                  X-AE-Session: 550e8400-e29b-41d4-a716-446655440000
               </div>
            </div>
          </div>
       </div>

       {/* Simulation Logs & Console */}
       <div className="lg:col-span-8 bg-[#111827] rounded-xl border border-white/5 shadow-2xl flex flex-col overflow-hidden">
          <div className="p-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
             <div className="flex gap-1.5">
                {[1,2,3].map(i => <div key={i} className="w-2.5 h-2.5 rounded-full bg-white/10" />)}
             </div>
             <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest font-mono">playbook-runtime-stdout</span>
          </div>

          <div className="flex-1 p-8 overflow-y-auto space-y-6 font-mono">
             {chatLog.map((log, i) => (
               <div key={i} className={`flex ${log.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {log.type === 'speech' ? (
                    <div className={`max-w-[80%] p-4 rounded-xl text-[12px] leading-relaxed shadow-lg ${
                      log.role === 'agent' 
                        ? 'bg-bg-secondary text-text-main border-l-4 border-brand-blue' 
                        : 'bg-brand-blue text-white border-brand-blue'
                    }`}>
                       <div className="flex items-center gap-2 mb-2 opacity-50 text-[10px] uppercase font-bold tracking-widest">
                          {log.role === 'agent' ? <Bot className="w-3.5 h-3.5" /> : <Mic2 className="w-3.5 h-3.5" />}
                          {log.role}
                       </div>
                       <p className="font-medium underline decoration-brand-blue/20 underline-offset-4">{log.text}</p>
                    </div>
                  ) : (
                    <div className="w-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-3 rounded text-[11px] flex items-center gap-3">
                       <Zap className="w-4 h-4" />
                       <span className="font-bold underline decoration-emerald-400/30">SYSTEM:</span> {log.text}
                    </div>
                  )}
               </div>
             ))}
          </div>

          <div className="p-4 bg-white/5 border-t border-white/10 flex gap-4">
             <div className="flex-1 relative">
                <input 
                  type="text" 
                  placeholder="Type standard merchant query..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-[13px] text-white outline-none focus:border-brand-blue/50"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-brand-blue text-white rounded-lg"><Send className="w-4 h-4" /></button>
             </div>
             <button className="px-6 bg-white/10 text-white rounded-lg font-bold text-[11px] hover:bg-white/20 transition-all uppercase tracking-widest shadow-[inset_0_1px_10px_rgba(255,255,255,0.05)]">Flush Tape</button>
          </div>
       </div>
    </div>
  );
}

function StepReview() {
  const metrics = [
    { label: 'Estimated Accuracy', value: '94.2%', color: 'text-success-green' },
    { label: 'Audience Coverage', value: '18,500', color: 'text-brand-blue' },
    { label: 'Latency (Avg)', value: '180ms', color: 'text-yellow-500' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-6">
       <div className="bg-bg-secondary border border-border-subtle rounded-xl p-10 shadow-sm relative overflow-hidden">
          <CheckCircle2 className="absolute -right-10 -bottom-10 w-64 h-64 text-success-green opacity-5" />
          <h2 className="text-xl font-bold text-text-main mb-8 flex items-center gap-3">
             <CheckCircle2 className="w-6 h-6 text-success-green" />
             Final Agent Deployment Manifest
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
             <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2 block">Agent Persona</label>
                  <p className="font-bold text-text-main text-[15px]">Sales Booster Alpha-1</p>
                  <p className="text-[13px] text-text-muted mt-1">Language: English (India) • Voice: Sarah (Female)</p>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2 block">Core Mission</label>
                  <p className="text-[13px] text-text-main leading-relaxed">Recover revenue from inactive high-value merchants by offering Tier-1 Sales Boost promotions via automated phone calls.</p>
                </div>
             </div>

             <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2 block">Integration Hub</label>
                  <div className="flex flex-wrap gap-2">
                     <span className="p-2 bg-bg-primary border border-border-subtle rounded text-[11px] font-bold text-text-main">Fetch_Details_v2</span>
                     <span className="p-2 bg-bg-primary border border-border-subtle rounded text-[11px] font-bold text-text-main">Payment_API</span>
                     <span className="p-2 bg-bg-primary border border-border-subtle rounded text-[11px] font-bold text-text-main">KYC_Status_Webhook</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                   {metrics.map(m => (
                     <div key={m.label} className="p-4 bg-bg-primary border border-border-subtle rounded-lg text-center">
                        <p className={`text-xl font-bold ${m.color}`}>{m.value}</p>
                        <p className="text-[9px] font-bold text-text-muted uppercase tracking-widest leading-tight mt-1">{m.label}</p>
                     </div>
                   ))}
                </div>
             </div>
          </div>
       </div>

       <div className="bg-[#111827] p-8 rounded-xl flex items-center justify-between border border-white/5">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-brand-blue">
                <Database className="w-6 h-6" />
             </div>
             <div>
                <p className="text-white font-bold text-[14px]">Ready for Production Infrastructure</p>
                <p className="text-text-muted text-[12px]">Agent will be provisioned across 4 regions with 99.9% uptime SLA.</p>
             </div>
          </div>
          <div className="flex gap-4">
             <button className="px-6 py-2 border border-white/20 text-white rounded font-bold text-[12px] hover:bg-white/5 transition-all">Export as Config</button>
             <button className="px-10 py-2 bg-brand-blue text-white rounded font-bold text-[12px] shadow-lg shadow-brand-blue/30 active:scale-95 transition-all">Go Live Now</button>
          </div>
       </div>
    </div>
  );
}

function Target(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg 
      {...props} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}
