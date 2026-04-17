import React, { useState } from 'react';
import { 
  Database, Plus, Search, Filter, MoreVertical, 
  ExternalLink, CheckCircle2, AlertCircle, Trash2, Edit,
  ArrowLeft, FileJson, Shield, Zap, Code, ChevronDown, Save, X,
  Activity, Clock, Terminal, Lock, Info, TerminalSquare
} from 'lucide-react';
import { mockTools } from '../mockData';
import { motion, AnimatePresence } from 'motion/react';

type ToolView = 'list' | 'editor';

export default function ToolLibrary() {
  const [view, setView] = useState<ToolView>('list');
  const [editingTool, setEditingTool] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [methodFilter, setMethodFilter] = useState('All');

  const filteredTools = mockTools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.endpoint.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMethod = methodFilter === 'All' || tool.method === methodFilter;
    return matchesSearch && matchesMethod;
  });

  const handleCreate = () => {
    setEditingTool({
      name: '',
      description: '',
      method: 'GET',
      endpoint: '',
      params: [],
      headers: [],
      body: '{\n  "userId": "{{userId}}"\n}',
      auth: 'None'
    });
    setView('editor');
  };

  const handleEdit = (tool: any) => {
    setEditingTool({ ...tool, auth: 'None', params: [], headers: [], body: '{\n  "userId": "{{userId}}"\n}' });
    setView('editor');
  };

  return (
    <div className="h-full">
      <AnimatePresence mode="wait">
        {view === 'list' ? (
          <ListView 
            key="list"
            tools={filteredTools} 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            methodFilter={methodFilter}
            setMethodFilter={setMethodFilter}
            onCreate={handleCreate} 
            onEdit={handleEdit}
          />
        ) : (
          <EditorView 
            key="editor"
            tool={editingTool} 
            onBack={() => setView('list')} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// --- List View Component ---

function ListView({ tools, searchQuery, setSearchQuery, methodFilter, setMethodFilter, onCreate, onEdit }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-main tracking-tight">Tools</h1>
          <p className="text-text-muted text-[13px] mt-1">Define reusable APIs for agent actions and data retrieval.</p>
        </div>
        <button 
          onClick={onCreate}
          className="bg-brand-blue text-white px-5 py-2 rounded font-bold text-[12px] hover:bg-brand-blue/90 shadow-sm flex items-center gap-2 transition-all active:scale-95 shadow-brand-blue/20"
        >
          <Plus className="w-4 h-4" />
          Create New API
        </button>
      </div>

      <div className="bg-bg-secondary border border-border-subtle rounded-lg shadow-sm overflow-hidden flex flex-col min-h-[400px]">
        <div className="p-3 border-b border-border-subtle flex items-center gap-4 bg-white">
          <div className="relative flex-1 group">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-muted group-focus-within:text-brand-blue transition-colors" />
             <input 
               type="text" 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               placeholder="Search registry by name or endpoint..." 
               className="w-full pl-9 pr-4 py-1.5 text-[13px] focus:outline-none text-text-main font-semibold placeholder:text-text-muted/50" 
             />
          </div>
          <div className="flex items-center gap-3 pr-2">
             <div className="flex items-center gap-2 bg-bg-primary border border-border-subtle rounded px-2 py-1">
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Method:</span>
                <select 
                  value={methodFilter}
                  onChange={(e) => setMethodFilter(e.target.value)}
                  className="bg-transparent text-[11px] font-bold text-text-main outline-none cursor-pointer"
                >
                  <option>All</option>
                  <option>GET</option>
                  <option>POST</option>
                  <option>PUT</option>
                  <option>DELETE</option>
                </select>
             </div>
             <div className="w-px h-5 bg-border-subtle" />
             <button className="p-1.5 text-text-muted hover:text-text-main hover:bg-bg-primary rounded transition-all">
                <MoreVertical className="w-4 h-4" />
             </button>
          </div>
        </div>

        <div className="overflow-x-auto flex-1">
          {tools.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                  <tr className="bg-bg-primary/50">
                    <th className="px-6 py-3 text-[10px] font-black text-text-muted uppercase tracking-widest border-b border-border-subtle">Tool Name</th>
                    <th className="px-6 py-3 text-[10px] font-black text-text-muted uppercase tracking-widest border-b border-border-subtle">Method</th>
                    <th className="px-6 py-3 text-[10px] font-black text-text-muted uppercase tracking-widest border-b border-border-subtle">Endpoint</th>
                    <th className="px-6 py-3 text-[10px] font-black text-text-muted uppercase tracking-widest border-b border-border-subtle">Status</th>
                    <th className="px-6 py-3 text-[10px] font-black text-text-muted uppercase tracking-widest border-b border-border-subtle">Last Tested</th>
                    <th className="px-6 py-3 text-[10px] font-black text-text-muted uppercase tracking-widest border-b border-border-subtle text-right">Actions</th>
                  </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                  {tools.map((tool: any) => (
                    <tr key={tool.id} className="hover:bg-bg-primary/30 transition-colors group">
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded bg-white border border-border-subtle flex items-center justify-center text-text-muted group-hover:text-brand-blue group-hover:shadow-sm transition-all">
                                <Code className="w-4 h-4" />
                              </div>
                              <span className="font-bold text-text-main text-[13px] tracking-tight">{tool.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shadow-sm ${
                            tool.method === 'GET' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                            tool.method === 'POST' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                            'bg-gray-50 text-gray-600 border-gray-100'
                          }`}>
                            {tool.method}
                          </span>
                        </td>
                        <td className="px-6 py-5 font-mono text-[12px] text-text-muted">
                          <span className="truncate max-w-[200px] block">{tool.endpoint}</span>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2">
                              {tool.status === 'Active' ? (
                                <>
                                  <div className="w-1.5 h-1.5 bg-success-green rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                  <span className="text-[11px] font-bold text-text-main">Active</span>
                                </>
                              ) : tool.status === 'Inactive' ? (
                                <>
                                  <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
                                  <span className="text-[11px] font-bold text-text-main">Not Tested</span>
                                </>
                              ) : (
                                <>
                                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                                  <span className="text-[11px] font-bold text-text-main">Error</span>
                                </>
                              )}
                          </div>
                        </td>
                        <td className="px-6 py-5 text-[12px] font-medium text-text-muted">
                          {tool.lastUsed}
                        </td>
                        <td className="px-6 py-5 text-right">
                          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                              <button 
                                onClick={() => onEdit(tool)}
                                title="Edit" 
                                className="p-2 text-text-muted hover:text-text-main hover:bg-bg-primary rounded transition-all"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button title="Test" className="p-2 text-text-muted hover:text-brand-blue hover:bg-brand-blue/5 rounded transition-all">
                                <Activity className="w-4 h-4" />
                              </button>
                              <button title="Delete" className="p-2 text-text-muted hover:text-red-600 hover:bg-red-50 rounded transition-all">
                                <Trash2 className="w-4 h-4" />
                              </button>
                          </div>
                        </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
               <div className="w-16 h-16 bg-bg-primary border border-border-subtle rounded-2xl flex items-center justify-center text-text-muted/30 mb-4 animate-pulse">
                  <Database className="w-8 h-8" />
               </div>
               <h3 className="text-[15px] font-bold text-text-main">No tools created yet</h3>
               <p className="text-[13px] text-text-muted mt-1 max-w-xs">Create your first API to enable agent actions.</p>
               <button 
                onClick={onCreate}
                className="mt-6 text-brand-blue font-bold text-[13px] hover:underline flex items-center gap-1"
               >
                 <Plus className="w-4 h-4" /> Start Integrating
               </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// --- Editor View Component ---

function EditorView({ tool, onBack }: any) {
  const [activeTab, setActiveTab] = useState('url_params');
  const [authType, setAuthType] = useState('None');
  const [testing, setTesting] = useState(false);
  const [testResponse, setTestResponse] = useState<any>(null);

  const handleTest = () => {
    setTesting(true);
    setTimeout(() => {
      setTesting(false);
      setTestResponse({
        status: 200,
        time: '142ms',
        body: JSON.stringify({
          status: "success",
          data: {
            user_id: "USR-9921",
            name: "Saurabh Singh",
            tier: "Enterprise",
            balance: 1450.50,
            active: true
          }
        }, null, 2)
      });
    }, 1200);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6 pb-20"
    >
      <div className="flex items-center gap-4">
        <button 
          onClick={onBack}
          className="p-2 border border-border-subtle rounded hover:bg-bg-primary transition-all"
        >
          <ArrowLeft className="w-4 h-4 text-text-muted" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-text-main tracking-tight">
            {tool.id ? `Edit API: ${tool.name}` : 'Create New API'}
          </h1>
          <p className="text-text-muted text-[13px] mt-0.5">Configure endpoint details and operational limits.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Section 1: Basic Information */}
        <div className="bg-bg-secondary border border-border-subtle rounded-xl p-8 shadow-sm space-y-6">
          <h2 className="text-[14px] font-black text-text-main uppercase tracking-widest border-b border-border-subtle pb-4">Basic Information</h2>
          <div className="space-y-4">
            <div>
               <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest mb-2 flex items-center gap-1">
                 Request Name <span className="text-red-500">*</span>
               </label>
               <input 
                 className="w-full bg-bg-primary border border-border-subtle rounded-lg p-3 text-[13px] text-text-main font-semibold outline-none focus:ring-4 focus:ring-brand-blue/5 focus:border-brand-blue/50 transition-all font-sans"
                 placeholder="e.g., Fetch User Details"
                 defaultValue={tool.name}
               />
               <div className="text-right text-[10px] text-text-muted mt-1 font-bold">0/100</div>
            </div>
            <div>
               <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest mb-2">Description</label>
               <textarea 
                 className="w-full h-24 bg-bg-primary border border-border-subtle rounded-lg p-3 text-[13px] text-text-main font-medium outline-none focus:ring-4 focus:ring-brand-blue/5 focus:border-brand-blue/50 transition-all font-sans resize-none"
                 placeholder="Brief description of what this API does..."
                 defaultValue={tool.description}
               />
               <div className="text-right text-[10px] text-text-muted mt-1 font-bold">0/500</div>
            </div>
          </div>
        </div>

        {/* Section 2: Request Configuration */}
        <div className="bg-bg-secondary border border-border-subtle rounded-xl p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
             <h2 className="text-[14px] font-black text-text-main uppercase tracking-widest">Request Configuration</h2>
             <button className="flex items-center gap-2 px-4 py-2 bg-bg-primary border border-border-subtle rounded text-[11px] font-bold text-text-main hover:bg-white transition-all">
                <TerminalSquare className="w-3.5 h-3.5" />
                Import cURL
             </button>
          </div>
          
          <div className="space-y-6">
            <div className="flex gap-4">
               <div className="w-32">
                  <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest mb-2 flex items-center gap-1">Method <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <select className="w-full bg-bg-primary border border-border-subtle rounded-lg p-3 text-[13px] font-bold text-text-main outline-none appearance-none cursor-pointer">
                        <option>GET</option>
                        <option>POST</option>
                        <option>PUT</option>
                        <option>DELETE</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
                  </div>
               </div>
               <div className="flex-1">
                  <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest mb-2 flex items-center gap-1">Endpoint URL <span className="text-red-500">*</span></label>
                  <input 
                    className="w-full bg-bg-primary border border-border-subtle rounded-lg p-3 text-[13px] text-text-main font-mono outline-none focus:ring-4 focus:ring-brand-blue/5 focus:border-brand-blue/50 transition-all"
                    placeholder="https://api.example.com/v1/resource/{{paramName}}"
                    defaultValue={tool.endpoint}
                  />
                  <p className="text-[10px] text-text-muted mt-2 font-bold flex items-center gap-1">
                    <Info className="w-3 h-3" />
                    Use <span className="text-brand-blue">{'{{'}paramName{'}}'}</span> for path parameters
                  </p>
               </div>
            </div>

            {/* Section 3: Parameters (Tabs) */}
            <div className="border border-border-subtle rounded-lg overflow-hidden bg-white">
               <div className="bg-bg-primary/50 border-b border-border-subtle flex">
                  {[
                    { key: 'url_params', label: 'URL Parameters' },
                    { key: 'query_params', label: 'Query Parameters', count: 1 },
                    { key: 'headers', label: 'Headers' },
                    { key: 'body', label: 'Body' }
                  ].map(tab => (
                    <button 
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-all relative flex items-center gap-2 ${
                        activeTab === tab.key ? 'text-brand-blue' : 'text-text-muted hover:text-text-main'
                      }`}
                    >
                      {tab.label}
                      {tab.count && <span className="bg-brand-blue text-white w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold">{tab.count}</span>}
                      {activeTab === tab.key && <motion.div layoutId="tabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-blue" />}
                    </button>
                  ))}
               </div>

               <div className="p-6">
                  {activeTab === 'url_params' && (
                    <div className="space-y-4">
                       <table className="w-full text-left">
                          <thead>
                             <tr>
                                <th className="text-[10px] font-black text-text-muted uppercase tracking-widest pb-3">Key</th>
                                <th className="text-[10px] font-black text-text-muted uppercase tracking-widest pb-3">Default Value</th>
                             </tr>
                          </thead>
                          <tbody>
                             <tr>
                                <td className="py-2 pr-4"><div className="bg-bg-primary p-2.5 rounded font-mono text-[12px] text-text-main">merchantId</div></td>
                                <td className="py-2"><input className="w-full bg-bg-primary border border-border-subtle p-2.5 rounded font-mono text-[12px]" placeholder="Value" /></td>
                             </tr>
                          </tbody>
                       </table>
                    </div>
                  )}

                  {activeTab === 'query_params' && (
                    <div className="space-y-4">
                       <table className="w-full text-left">
                          <thead>
                             <tr className="border-b border-border-subtle">
                                <th className="text-[10px] font-black text-text-muted uppercase tracking-widest py-3 pb-4">Key</th>
                                <th className="text-[10px] font-black text-text-muted uppercase tracking-widest py-3 pb-4">Value</th>
                                <th className="text-[10px] font-black text-text-muted uppercase tracking-widest py-3 pb-4">Masked</th>
                                <th className="text-[10px] font-black text-text-muted uppercase tracking-widest py-3 pb-4">Read Only</th>
                                <th className="text-[10px] font-black text-text-muted uppercase tracking-widest py-3 pb-4 text-right">Delete</th>
                             </tr>
                          </thead>
                          <tbody className="divide-y divide-border-subtle">
                             <tr>
                                <td className="py-4 pr-4"><input className="w-full bg-bg-primary border border-border-subtle p-2.5 rounded font-mono text-[12px]" defaultValue="region" /></td>
                                <td className="py-4 pr-4"><input className="w-full bg-bg-primary border border-border-subtle p-2.5 rounded font-mono text-[12px]" defaultValue="APAC-West" /></td>
                                <td className="py-4 pr-4"><div className="flex justify-center"><input type="checkbox" className="w-4 h-4 rounded border-border-subtle text-brand-blue focus:ring-brand-blue" /></div></td>
                                <td className="py-4 pr-4"><div className="flex justify-center"><input type="checkbox" className="w-4 h-4 rounded border-border-subtle text-brand-blue focus:ring-brand-blue" /></div></td>
                                <td className="py-4 text-right"><button className="text-red-400 hover:text-red-500"><X className="w-4 h-4" /></button></td>
                             </tr>
                          </tbody>
                       </table>
                       <button className="w-full py-2.5 border border-dashed border-border-subtle rounded text-[11px] font-bold text-text-muted hover:text-brand-blue hover:border-brand-blue transition-all flex items-center justify-center gap-2 bg-bg-primary/30">
                          <Plus className="w-3.5 h-3.5" />
                          Add Query Parameter
                       </button>

                       <div className="p-4 bg-brand-blue/5 border border-brand-blue/10 rounded-lg">
                          <p className="text-[11px] text-brand-blue font-bold leading-relaxed">
                            <span className="font-black">Note:</span> Masked values will be encrypted at rest and displayed as ******** in the UI for security.
                          </p>
                       </div>
                    </div>
                  )}

                  {activeTab === 'headers' && (
                    <div className="flex flex-col items-center justify-center py-20 grayscale transition-all">
                       <Shield className="w-12 h-12 text-text-muted mb-4 opacity-20" />
                       <p className="text-[12px] font-bold text-text-muted">No custom headers defined.</p>
                       <button className="mt-3 text-brand-blue font-bold text-[11px] hover:underline">+ Add Header</button>
                    </div>
                  )}

                  {activeTab === 'body' && (
                    <div className="space-y-4">
                       <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest">JSON Body</label>
                       <textarea 
                         className="w-full h-48 bg-bg-primary border border-border-subtle rounded-lg p-5 text-[12px] text-emerald-600 font-mono outline-none focus:ring-4 focus:ring-brand-blue/5 focus:border-brand-blue/50 transition-all shadow-inner"
                         defaultValue={tool.body}
                       />
                    </div>
                  )}
               </div>
            </div>
          </div>
        </div>

        {/* Section 4: Security & Limits */}
        <div className="bg-bg-secondary border border-border-subtle rounded-xl p-8 shadow-sm space-y-8">
           <h2 className="text-[14px] font-black text-text-main uppercase tracking-widest border-b border-border-subtle pb-4">Security & Limits</h2>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                 <div>
                    <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest mb-2 flex items-center gap-1">Timeout (milliseconds) <span className="text-red-500">*</span></label>
                    <input className="w-full bg-bg-primary border border-border-subtle rounded-lg p-3 text-[13px] font-bold text-text-main outline-none" defaultValue="5000" />
                    <p className="text-[10px] text-text-muted mt-2 font-bold italic">Min: 1000ms (1s), Max: 10000ms (10s), Default: 5000ms (5s)</p>
                 </div>
                 <div>
                    <label className="block text-[11px] font-bold text-text-muted uppercase tracking-widest mb-2">TPS Limit (requests/sec)</label>
                    <input className="w-full bg-bg-primary border border-border-subtle rounded-lg p-3 text-[13px] font-bold text-text-main outline-none" placeholder="No limit" />
                    <p className="text-[10px] text-text-muted mt-2 font-bold italic">Optional. Leave empty for no rate limiting. Minimum: 1</p>
                 </div>
              </div>

              <div className="p-6 bg-bg-primary border border-border-subtle rounded-xl space-y-6">
                 <div className="flex items-center justify-between">
                    <label className="text-[11px] font-black text-text-main uppercase tracking-widest flex items-center gap-2">
                       <Lock className="w-4 h-4" />
                       Authentication
                    </label>
                    <div className="flex items-center gap-2">
                       <span className="text-[10px] font-bold text-text-muted uppercase">Auth Type:</span>
                       <select 
                        value={authType}
                        onChange={(e) => setAuthType(e.target.value)}
                        className="bg-white border border-border-subtle rounded p-1.5 text-[11px] font-bold text-text-main outline-none cursor-pointer"
                       >
                          <option>None</option>
                          <option>API Key</option>
                          <option>Bearer Token</option>
                          <option>Basic Auth</option>
                       </select>
                    </div>
                 </div>

                 {authType !== 'None' && (
                   <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-4 pt-4 border-t border-border-subtle"
                   >
                     {authType === 'API Key' && (
                       <div className="grid grid-cols-2 gap-4">
                          <div>
                             <label className="block text-[10px] font-bold text-text-muted uppercase mb-1">Key</label>
                             <input className="w-full bg-white border border-border-subtle rounded p-2 text-[12px]" placeholder="X-API-Key" />
                          </div>
                          <div>
                             <label className="block text-[10px] font-bold text-text-muted uppercase mb-1">Value</label>
                             <input className="w-full bg-white border border-border-subtle rounded p-2 text-[12px]" placeholder="********" type="password" />
                          </div>
                       </div>
                     )}
                     {authType === 'Bearer Token' && (
                        <div>
                          <label className="block text-[10px] font-bold text-text-muted uppercase mb-1">Token</label>
                          <input className="w-full bg-white border border-border-subtle rounded p-2 text-[12px]" placeholder="Bearer ********" type="password" />
                        </div>
                     )}
                   </motion.div>
                 )}

                 {authType === 'None' && (
                   <div className="flex flex-col items-center justify-center py-4 text-center">
                      <p className="text-[11px] text-text-muted font-medium italic">No authentication credentials will be sent with this request.</p>
                   </div>
                 )}
              </div>
           </div>
        </div>

        {/* Section 5: Testing Panel */}
        <div className="bg-bg-secondary border border-border-subtle rounded-xl shadow-sm overflow-hidden">
           <div className="p-6 border-b border-border-subtle flex items-center justify-between">
              <button 
                onClick={handleTest}
                disabled={testing}
                className={`px-6 py-2 bg-white border border-border-subtle rounded text-[12px] font-bold text-text-main hover:bg-bg-primary transition-all flex items-center gap-2 shadow-sm ${testing ? 'opacity-50 cursor-wait' : ''}`}
              >
                {testing ? (
                  <>
                    <div className="w-3 h-3 border-2 border-brand-blue border-t-transparent rounded-full animate-spin"></div>
                    Executing Test...
                  </>
                ) : (
                  <>
                    <Activity className="w-4 h-4 text-brand-blue" />
                    Test Request
                  </>
                )}
              </button>
           </div>

           {testResponse && (
             <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-4"
             >
                <div className="p-6 border-r border-border-subtle space-y-4 bg-bg-primary/20">
                   <div>
                      <label className="block text-[10px] font-black text-text-muted uppercase tracking-widest mb-1">Status Code</label>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                        <span className="text-xl font-black text-emerald-600 font-mono">{testResponse.status} OK</span>
                      </div>
                   </div>
                   <div>
                      <label className="block text-[10px] font-black text-text-muted uppercase tracking-widest mb-1">Response Time</label>
                      <p className="text-[13px] font-bold text-text-main font-mono">{testResponse.time}</p>
                   </div>
                </div>
                <div className="md:col-span-3 p-6 bg-[#111827] flex flex-col h-[300px]">
                   <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
                      <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">Response Body (JSON)</span>
                      <button className="text-[10px] text-text-muted hover:text-white uppercase font-bold">Copy</button>
                   </div>
                   <div className="flex-1 overflow-y-auto font-mono text-[12px] text-emerald-400">
                      <pre>{testResponse.body}</pre>
                   </div>
                </div>
             </motion.div>
           )}
        </div>

        {/* Section 6: Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-6">
           <button 
            onClick={onBack}
            className="px-6 py-2.5 text-[13px] font-bold text-text-muted hover:text-text-main transition-all"
           >
             Cancel
           </button>
           <button 
            onClick={onBack}
            className="px-10 py-2.5 bg-brand-blue text-white rounded font-bold text-[13px] hover:bg-brand-blue/90 shadow-lg shadow-brand-blue/20 transition-all flex items-center gap-2"
           >
             <Save className="w-4 h-4" />
             Save API Tool
           </button>
        </div>
      </div>
    </motion.div>
  );
}
