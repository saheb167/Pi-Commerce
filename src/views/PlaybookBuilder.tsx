import React, { useState, useRef, useEffect } from 'react';
import { 
  Zap, MessageSquare, Mic2, Code, GitBranch, Clock, 
  Settings, Play, Save, ChevronDown, Plus, Trash2, 
  ArrowRight, Search, Info, Terminal, Layout, 
  CheckCircle2, AlertCircle, HelpCircle, Laptop,
  MoreVertical, ZoomIn, ZoomOut, Maximize, MousePointer2,
  Copy, Layers, Activity, History, Eye, Check, X,
  Globe, TerminalSquare, Database, AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type NodeType = 'start' | 'message' | 'ai_call' | 'api' | 'condition' | 'wait' | 'event' | 'sub_workflow';
type NodeStatus = 'draft' | 'configured' | 'error';
type VersionStatus = 'Draft' | 'Live';

interface PlaybookNode {
  id: string;
  type: NodeType;
  label: string;
  status: NodeStatus;
  x: number;
  y: number;
  data: any;
  error?: string;
}

interface PlaybookEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
}

interface Version {
  id: string;
  name: string;
  status: VersionStatus;
}

// --- Mock Initial States ---

const VERSIONS: Version[] = [
  { id: 'v1', name: 'v1 (Live)', status: 'Live' },
  { id: 'v2', name: 'v2 (Draft)', status: 'Draft' },
];

const INITIAL_NODES: PlaybookNode[] = [
  { id: '1', type: 'start', label: 'Flow Entry', status: 'configured', x: 100, y: 300, data: {} },
  { id: '2', type: 'condition', label: 'Segment Router', status: 'configured', x: 350, y: 300, data: { field: 'merchant_ltv', operator: '>', value: '500' } },
  { id: '3', type: 'ai_call', label: 'VIP Voice Assist', status: 'draft', x: 650, y: 200, data: { agentId: 'a1' }, error: 'Missing: Agent Persona Mapping' },
  { id: '4', type: 'message', label: 'WhatsApp Nudge', status: 'configured', x: 650, y: 450, data: { channel: 'WhatsApp', template: 're_engagement_v2' } },
  { id: '5', type: 'api', label: 'Update Salesforce', status: 'error', x: 950, y: 200, data: {}, error: 'Endpoint Unreachable (403)' },
];

const INITIAL_EDGES: PlaybookEdge[] = [
  { id: 'e1', from: '1', to: '2' },
  { id: 'e2', from: '2', to: '3', label: 'If > $500' },
  { id: 'e3', from: '2', to: '4', label: 'Else' },
  { id: 'e4', from: '3', to: '5', label: 'On Success' },
];

// --- Main Builder Component ---

export default function PlaybookBuilder() {
  const [nodes, setNodes] = useState<PlaybookNode[]>(INITIAL_NODES);
  const [edges, setEdges] = useState<PlaybookEdge[]>(INITIAL_EDGES);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState(0);
  const [currentVersion, setCurrentVersion] = useState(VERSIONS[1]);
  const [showVersionDropdown, setShowVersionDropdown] = useState(false);
  
  const canvasRef = useRef<HTMLDivElement>(null);
  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  // Simulation Logic
  useEffect(() => {
    let interval: any;
    if (isSimulating) {
      interval = setInterval(() => {
        setSimulationStep(prev => (prev + 1) % 5);
      }, 1500);
    } else {
      setSimulationStep(0);
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  const handleZoom = (delta: number) => {
    setZoom(prev => Math.min(Math.max(prev + delta, 0.4), 1.6));
  };

  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const getNodeIcon = (type: NodeType) => {
    switch(type) {
      case 'start': return <Zap className="w-4 h-4 text-brand-blue" />;
      case 'message': return <MessageSquare className="w-4 h-4 text-indigo-500" />;
      case 'ai_call': return <Mic2 className="w-4 h-4 text-brand-blue" />;
      case 'api': return <Code className="w-4 h-4 text-emerald-500" />;
      case 'condition': return <GitBranch className="w-4 h-4 text-amber-500" />;
      case 'wait': return <Clock className="w-4 h-4 text-slate-500" />;
      default: return <Layout className="w-4 h-4 text-slate-400" />;
    }
  };

  const getNodeColorClass = (type: NodeType, status: NodeStatus) => {
    if (status === 'error') return 'border-red-500 bg-red-50/10 shadow-red-500/10';
    switch(type) {
      case 'start': return 'border-brand-blue bg-white';
      case 'condition': return 'border-amber-400 bg-amber-50/10';
      case 'ai_call': return 'border-brand-blue bg-blue-50/10';
      case 'api': return 'border-emerald-500 bg-emerald-50/10';
      case 'message': return 'border-indigo-400 bg-indigo-50/10';
      default: return 'border-border-subtle bg-white';
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-100px)] -m-8 relative overflow-hidden bg-bg-primary">
      {/* Top Bar with Versioning */}
      <div className="h-16 bg-white border-b border-border-subtle px-6 flex items-center justify-between z-40 shadow-sm">
        <div className="flex items-center gap-4">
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
                    {VERSIONS.map(v => (
                       <button 
                         key={v.id}
                         onClick={() => { setCurrentVersion(v); setShowVersionDropdown(false); }}
                         className="w-full px-4 py-2 flex items-center justify-between hover:bg-bg-primary group"
                       >
                          <div className="flex items-center gap-2">
                             <div className={`w-1.5 h-1.5 rounded-full ${v.status === 'Live' ? 'bg-success-green' : 'bg-yellow-400'}`} />
                             <span className="text-[12px] font-bold text-text-main">{v.name}</span>
                          </div>
                          {v.id === currentVersion.id && <Check className="w-4 h-4 text-brand-blue" />}
                       </button>
                    ))}
                    <div className="h-px bg-border-subtle my-2" />
                    <button className="w-full px-4 py-2 flex items-center gap-2 text-brand-blue hover:bg-brand-blue/5 transition-all">
                       <Plus className="w-4 h-4" />
                       <span className="text-[12px] font-bold">New Version</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
           </div>
        </div>

        <div className="flex items-center gap-3">
           <button 
             onClick={() => setIsSimulating(!isSimulating)}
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
        {/* Main Canvas Area */}
        <div 
          ref={canvasRef}
          className="flex-1 relative overflow-hidden bg-[#f8fafc] cursor-grab active:cursor-grabbing"
          style={{ 
            backgroundImage: `radial-gradient(circle, #cbd5e1 1px, transparent 1px)`,
            backgroundSize: `${32 * zoom}px ${32 * zoom}px`
          }}
        >
          {/* Zoom & Navigation Interface */}
          <div className="absolute top-6 left-6 z-30 flex gap-1 p-1 bg-white border border-border-subtle rounded-lg shadow-xl">
             <button onClick={() => handleZoom(0.1)} className="p-2 hover:bg-bg-primary rounded transition-all text-text-muted hover:text-brand-blue" title="Zoom In"><ZoomIn className="w-4 h-4" /></button>
             <button onClick={() => handleZoom(-0.1)} className="p-2 hover:bg-bg-primary rounded transition-all text-text-muted hover:text-brand-blue" title="Zoom Out"><ZoomOut className="w-4 h-4" /></button>
             <div className="w-px h-6 bg-border-subtle mx-1 my-1" />
             <button onClick={handleReset} className="p-2 hover:bg-bg-primary rounded transition-all text-text-muted hover:text-brand-blue" title="Reset Viewport"><Maximize className="w-4 h-4" /></button>
          </div>

          {/* Functional Mini-Map */}
          <div className="absolute bottom-6 right-6 w-56 h-36 bg-white/90 backdrop-blur-md border border-border-subtle rounded-xl shadow-2xl z-30 overflow-hidden group border-2">
             <div className="p-2 border-b border-border-subtle flex items-center justify-between bg-white/50">
                <span className="text-[9px] font-black text-text-muted uppercase tracking-widest">Workflow Navigator</span>
                <Globe className="w-3 h-3 text-text-muted" />
             </div>
             <div className="relative w-full h-full bg-slate-50/50">
                {/* Viewport Box */}
                <div 
                  className="absolute border-2 border-brand-blue bg-brand-blue/5 rounded cursor-move shadow-[0_0_15px_rgba(37,99,235,0.2)]"
                  style={{ top: '20%', left: '20%', width: '30%', height: '30%' }}
                />
                {/* Mock Nodes on Map */}
                <div className="absolute top-1/2 left-32 w-4 h-1 bg-brand-blue/20 rounded" />
                <div className="absolute top-1/4 left-10 w-3 h-3 bg-brand-blue/20 rounded" />
                <div className="absolute top-2/3 left-15 w-3 h-3 bg-amber-400/20 rounded-full" />
             </div>
          </div>

          <motion.div 
            style={{ 
              scale: zoom, 
              originX: 0, 
              originY: 0,
              x: pan.x,
              y: pan.y
            }} 
            className="absolute inset-0"
          >
            {/* Edge Rendering Layer */}
            <svg className="absolute inset-0 pointer-events-none" style={{ overflow: 'visible' }}>
              <defs>
                <marker id="v-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orientation="auto">
                  <path d="M0,0 L0,6 L8,3 Z" fill="#94a3b8" />
                </marker>
                <marker id="v-arrow-active" markerWidth="8" markerHeight="6" refX="7" refY="3" orientation="auto">
                  <path d="M0,0 L0,6 L8,3 Z" fill="#2563EB" />
                </marker>
              </defs>
              {edges.map((edge, idx) => {
                const fromN = nodes.find(n => n.id === edge.from);
                const toN = nodes.find(n => n.id === edge.to);
                if (!fromN || !toN) return null;

                const sX = fromN.x + 200; // Right of node
                const sY = fromN.y + 40;  // Middle of node
                const eX = toN.x;         // Left of node
                const eY = toN.y + 40;

                const mX = (sX + eX) / 2;
                const isActive = isSimulating && simulationStep >= idx;

                return (
                  <g key={edge.id} className="group pointer-events-auto cursor-pointer">
                    <path 
                      d={`M ${sX} ${sY} C ${mX} ${sY}, ${mX} ${eY}, ${eX} ${eY}`}
                      fill="none"
                      stroke={isActive ? '#2563EB' : '#94a3b8'}
                      strokeWidth={isActive ? '3' : '2'}
                      markerEnd={isActive ? 'url(#v-arrow-active)' : 'url(#v-arrow)'}
                      className="transition-all duration-300 group-hover:stroke-brand-blue"
                      strokeDasharray={isActive ? '8,6' : '0'}
                      style={{ animation: isActive ? 'edgeFlow 1.5s linear infinite' : 'none' }}
                    />
                    {edge.label && (
                      <foreignObject x={mX - 45} y={(sY + eY) / 2 - 12} width="90" height="24">
                        <div className={`px-2 py-0.5 rounded text-[9px] font-black uppercase text-center transition-all bg-white shadow-md border ${
                          isActive ? 'text-brand-blue border-brand-blue shadow-brand-blue/10' : 'text-text-muted border-border-subtle hover:border-brand-blue hover:text-brand-blue'
                        }`}>
                          {edge.label}
                        </div>
                      </foreignObject>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Node Rendering Layer */}
            {nodes.map(node => (
              <NodeCard 
                key={node.id} 
                node={node} 
                isSelected={selectedNodeId === node.id}
                isActiveRun={isSimulating && simulationStep === nodes.indexOf(node)}
                onClick={() => setSelectedNodeId(node.id)}
                icon={getNodeIcon(node.type)}
                className={getNodeColorClass(node.type, node.status)}
              />
            ))}
          </motion.div>
        </div>

        {/* Improved Properties Panel */}
        <div className="w-80 bg-white border-l border-border-subtle flex flex-col z-40 shadow-[-10px_0_30px_rgba(0,0,0,0.03)]">
           {selectedNode ? (
             <React.Fragment>
               <div className="p-5 border-b border-border-subtle flex items-center justify-between bg-bg-primary/30">
                  <div className="flex items-center gap-3">
                     <div className="p-2.5 bg-white rounded-lg text-brand-blue border border-border-subtle shadow-sm">
                        {getNodeIcon(selectedNode.type)}
                     </div>
                     <div>
                        <h3 className="text-[14px] font-bold text-text-main tracking-tight leading-none">{selectedNode.label}</h3>
                        <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest mt-1.5 flex items-center gap-2">
                           {selectedNode.type}
                           <span className={`w-1 h-1 rounded-full ${selectedNode.status === 'error' ? 'bg-red-500' : 'bg-success-green'}`} />
                        </p>
                     </div>
                  </div>
                  <button onClick={() => setSelectedNodeId(null)} className="p-2 hover:bg-bg-primary rounded-full transition-all text-text-muted"><X className="w-4 h-4" /></button>
               </div>
               
               <div className="flex-1 overflow-y-auto p-5 space-y-8 scrollbar-hide">
                  <section className="space-y-4">
                     <div className="flex items-center justify-between">
                        <h4 className="text-[11px] font-black text-text-muted uppercase tracking-widest">Configuration</h4>
                        <div className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-tighter ${
                           selectedNode.status === 'configured' ? 'bg-emerald-50 text-emerald-600' : 
                           selectedNode.status === 'draft' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
                        }`}>
                           {selectedNode.status}
                        </div>
                     </div>
                     
                     <div className="space-y-4">
                        <div>
                           <label className="block text-[10px] font-bold text-text-muted mb-1.5 uppercase tracking-wide">Step ID: {selectedNode.id}</label>
                           <div className="relative group">
                              <input 
                                className="w-full bg-bg-primary border border-border-subtle rounded-lg p-3 text-[13px] font-semibold text-text-main outline-none focus:ring-4 focus:ring-brand-blue/5 focus:border-brand-blue/50 transition-all font-sans"
                                defaultValue={selectedNode.label}
                              />
                           </div>
                        </div>

                        {selectedNode.error && (
                           <div className="p-3 bg-red-50 border border-red-100 rounded-lg flex items-start gap-3">
                              <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                              <p className="text-[11px] font-medium text-red-700 leading-relaxed">{selectedNode.error}</p>
                           </div>
                        )}

                        {selectedNode.type === 'condition' && (
                          <div className="space-y-3">
                             <div className="flex items-center justify-between">
                                <label className="block text-[10px] font-bold text-text-muted uppercase">Logic Rule</label>
                                <button className="text-[10px] font-bold text-brand-blue hover:underline">Clear</button>
                             </div>
                             <div className="p-4 bg-bg-primary border border-border-subtle rounded-xl space-y-3 shadow-inner">
                                <div className="space-y-1">
                                   <label className="text-[9px] font-black text-text-muted uppercase">Data Attribute</label>
                                   <div className="relative">
                                      <select className="w-full bg-white border border-border-subtle p-2 text-[12px] font-bold rounded-lg outline-none appearance-none cursor-pointer">
                                         <option>merchant_ltv</option>
                                         <option>last_call_sentiment</option>
                                         <option>transaction_velocity</option>
                                      </select>
                                      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
                                   </div>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                   <select className="bg-white border border-border-subtle p-2 text-[12px] font-bold rounded-lg cursor-pointer">
                                      <option>{'>'}</option>
                                      <option>{'<'}</option>
                                      <option>is in</option>
                                   </select>
                                   <input className="bg-white border border-border-subtle p-2 text-[12px] font-bold rounded-lg outline-none" defaultValue="500" />
                                </div>
                             </div>
                          </div>
                        )}
                        
                        {selectedNode.type === 'ai_call' && (
                          <div className="space-y-4">
                             <div className="p-4 bg-blue-50/30 border border-blue-100 rounded-xl space-y-4">
                                <div>
                                   <label className="block text-[10px] font-bold text-text-muted uppercase mb-2">Primary Voice Agent</label>
                                   <div className="flex items-center gap-3 p-3 bg-white border border-border-subtle rounded-lg">
                                      <Mic2 className="w-4 h-4 text-brand-blue" />
                                      <span className="text-[12px] font-bold">Sarah (VIP Collections)</span>
                                   </div>
                                </div>
                                <button className="w-full py-2.5 bg-brand-blue text-white rounded-lg text-[11px] font-bold shadow-md shadow-brand-blue/20">Edit Persona Tuning</button>
                             </div>
                             
                             <div className="space-y-2">
                                <label className="block text-[10px] font-black text-text-muted uppercase flex items-center gap-1">
                                   Dynamic Attributes
                                   <HelpCircle className="w-3 h-3" />
                                </label>
                                <div className="p-3 bg-bg-primary border border-border-subtle rounded-lg font-mono text-[11px] text-brand-blue shadow-inner">
                                   "{'{{'}userName{'}}'}" → merchant_name<br/>
                                   "{'{{'}pendingAmt{'}}'}" → current_dues
                                </div>
                             </div>
                          </div>
                        )}
                     </div>
                  </section>

                  <section className="space-y-4 pt-4 border-t border-border-subtle">
                     <h4 className="text-[11px] font-black text-text-muted uppercase tracking-widest">Automation Controls</h4>
                     <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-white border border-border-subtle rounded-xl cursor-not-allowed opacity-60">
                           <div className="flex items-center gap-3">
                              <History className="w-4 h-4 text-text-muted" />
                              <span className="text-[12px] font-bold text-text-main">Retry Timeline</span>
                           </div>
                           <ChevronDown className="w-4 h-4 text-text-muted" />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white border border-border-subtle rounded-xl cursor-pointer hover:bg-bg-primary hover:border-brand-blue/30 transition-all">
                           <div className="flex items-center gap-3">
                              <TerminalSquare className="w-4 h-4 text-brand-blue" />
                              <span className="text-[12px] font-bold text-text-main">Variables Picker</span>
                           </div>
                           <Plus className="w-4 h-4 text-brand-blue" />
                        </div>
                     </div>
                  </section>
               </div>

               <div className="p-5 border-t border-border-subtle bg-bg-primary/30 flex gap-2">
                  <button className="flex-1 py-3 bg-white border border-border-subtle text-text-main rounded-xl font-bold text-[12px] hover:bg-bg-primary transition-all">Test Single</button>
                  <button className="flex-1 py-3 bg-brand-blue text-white rounded-xl font-bold text-[12px] hover:bg-brand-blue/90 transition-all shadow-lg shadow-brand-blue/30">Commit Node</button>
               </div>
             </React.Fragment>
           ) : (
             <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-6">
                <div className="w-20 h-20 bg-bg-primary border-2 border-dashed border-border-subtle rounded-3xl flex items-center justify-center text-text-muted/20 rotate-12">
                   <Zap className="w-10 h-10" />
                </div>
                <div>
                   <h4 className="text-[16px] font-black text-text-main tracking-tight uppercase">Ready for Logic</h4>
                   <p className="text-[13px] text-text-muted mt-2 max-w-[200px] leading-relaxed mx-auto">Select a node to refine its operation or drag new actions from the library.</p>
                </div>
                
                <div className="w-full pt-10 grid grid-cols-2 gap-3">
                   {[
                      { l: 'Message', i: MessageSquare },
                      { l: 'AI Voice', i: Mic2 },
                      { l: 'API Call', i: Code },
                      { l: 'Wait', i: Clock },
                   ].map(item => (
                      <div key={item.l} className="p-4 bg-white border border-border-subtle rounded-xl shadow-sm cursor-grab hover:border-brand-blue group transition-all">
                         <item.i className="w-5 h-5 text-text-muted group-hover:text-brand-blue mb-2 transition-colors mx-auto" />
                         <span className="text-[10px] font-black uppercase text-text-muted block group-hover:text-text-main">{item.l}</span>
                      </div>
                   ))}
                </div>
             </div>
           )}
        </div>
      </div>

      <style>{`
        @keyframes edgeFlow {
          to { stroke-dashoffset: -100; }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}

// --- Node Component View ---

interface NodeProps {
  key?: string | number;
  node: PlaybookNode;
  isSelected: boolean;
  isActiveRun: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  className: string;
}

function NodeCard({ node, isSelected, isActiveRun, onClick, icon, className }: NodeProps) {
  const isError = node.status === 'error';
  
  return (
    <motion.div 
      initial={false}
      animate={{ 
        x: node.x, 
        y: node.y,
        scale: isSelected ? 1.05 : 1,
        boxShadow: isSelected ? '0 25px 40px -10px rgba(0,0,0,0.1)' : '0 10px 15px -3px rgba(0,0,0,0.05)',
      }}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className={`absolute w-[200px] bg-white rounded-xl border-2 transition-all z-10 select-none group flex flex-col overflow-hidden ${className} 
        ${isActiveRun ? 'ring-4 ring-brand-blue/30 ring-offset-4' : ''} 
        ${isSelected ? 'ring-2 ring-brand-blue z-30' : ''}
        ${isError ? 'border-red-500 shadow-lg shadow-red-500/10' : ''}`}
    >
      <div className={`p-1 flex items-center px-3 justify-between border-b ${isError ? 'bg-red-50 border-red-100' : 'bg-bg-primary/40 border-border-subtle'}`}>
         <div className="flex items-center gap-1.5 overflow-hidden">
            <span className="text-[9px] font-black text-text-muted uppercase tracking-tighter truncate opacity-50">#{node.id}</span>
         </div>
         <div className="flex items-center gap-1">
            <MoreVertical className="w-3 h-3 text-text-muted/40" />
         </div>
      </div>

      <div className="p-4 relative">
         <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-lg bg-white border border-border-subtle shadow-sm transition-all group-hover:scale-110 ${isSelected ? 'border-brand-blue scale-110 shadow-md' : ''}`}>
               {icon}
            </div>
            <div className="flex-1 min-w-0">
               <p className={`text-[13px] font-black tracking-tight truncate ${isSelected ? 'text-brand-blue' : 'text-text-main'}`}>
                 {node.label}
               </p>
               <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest leading-none mt-1">{node.type}</p>
            </div>
         </div>
      </div>

      {/* Connection Ports */}
      <div className="absolute left-[-8px] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-slate-200 rounded-full hover:border-brand-blue hover:scale-125 transition-all cursor-crosshair z-20" />
      <div className="absolute right-[-8px] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-slate-200 rounded-full hover:border-brand-blue hover:scale-125 transition-all cursor-crosshair z-20" />

      {/* Advanced Status Badge */}
      <div className="absolute top-1.5 right-1.5 group/badge transition-all z-30">
         {node.status === 'draft' && (
           <div className="bg-amber-400 p-1 rounded-full shadow-lg ring-2 ring-white cursor-help">
             <AlertTriangle className="w-2.5 h-2.5 text-white" />
           </div>
         )}
         {node.status === 'configured' && (
           <div className="bg-success-green p-1 rounded-full shadow-lg ring-2 ring-white cursor-help">
             <Check className="w-2.5 h-2.5 text-white" />
           </div>
         )}
         {node.status === 'error' && (
           <div className="bg-red-500 p-1 rounded-full shadow-lg ring-2 ring-white cursor-help animate-pulse">
             <AlertCircle className="w-2.5 h-2.5 text-white" />
           </div>
         )}
      </div>

      {isActiveRun && (
        <div className="absolute inset-0 bg-brand-blue/5 rounded-lg animate-pulse pointer-events-none" />
      )}
      
      {isError && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-red-500 animate-[width-grow_0.3s_ease-out]" />
      )}
    </motion.div>
  );
}
