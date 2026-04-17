import React from 'react';
import { 
  Users, Plus, Search, Filter, MoreVertical, Download, 
  Trash2, Edit, UserPlus, Upload, Database, Ruler
} from 'lucide-react';
import { mockSegments } from '../mockData';
import { motion } from 'motion/react';

export default function SegmentsPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-main tracking-tight">Segments & Audience</h1>
          <p className="text-text-muted text-[13px] mt-1">Organize and manage your granular customer audience groups.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-border-subtle rounded text-[12px] font-bold text-text-muted hover:bg-bg-primary transition-all bg-white shadow-sm">
            <Upload className="w-3.5 h-3.5" />
            Bulk Import
          </button>
          <button className="bg-brand-blue text-white px-5 py-2 rounded font-bold text-[12px] hover:bg-brand-blue/90 shadow-sm flex items-center gap-2 transition-all active:scale-95 shadow-brand-blue/20">
            <Plus className="w-4 h-4" />
            New Segment
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left: Rule Builder Preview */}
        <div className="lg:col-span-1 space-y-6">
           <div className="bg-bg-secondary border border-border-subtle rounded-lg p-6 shadow-sm space-y-6">
              <h3 className="font-bold text-text-main border-b border-border-subtle pb-4 flex items-center gap-2 text-[14px]">
                <Ruler className="w-4 h-4 text-text-muted" />
                Logic Scratchpad
              </h3>
              
              <div className="space-y-4">
                 <div>
                   <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2">Attribute</label>
                   <select className="w-full text-[12px] font-bold p-2 bg-bg-primary border border-border-subtle rounded focus:ring-1 focus:ring-brand-blue outline-none transition-all cursor-pointer">
                      <option>Gross Merchant Value (GMV)</option>
                      <option>Days Since Last Payout</option>
                      <option>KYC Status</option>
                   </select>
                 </div>
                 <div>
                   <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2">Operator</label>
                   <select className="w-full text-[12px] font-bold p-2 bg-bg-primary border border-border-subtle rounded focus:ring-1 focus:ring-brand-blue outline-none transition-all cursor-pointer">
                      <option>is greater than</option>
                      <option>is less than</option>
                      <option>equals</option>
                   </select>
                 </div>
                 <div>
                   <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2">Threshold Value</label>
                   <input type="text" placeholder="e.g. 5000" className="w-full text-[12px] font-bold p-2 bg-white border border-border-subtle rounded focus:ring-1 focus:ring-brand-blue outline-none transition-all" />
                 </div>
              </div>

              <div className="pt-2">
                 <button className="w-full py-2.5 bg-brand-blue text-white text-[12px] font-bold rounded hover:bg-brand-blue/90 transition-all flex items-center justify-center gap-2 active:scale-[0.98]">
                   <Target className="w-3.5 h-3.5" />
                   Calculate Impact
                 </button>
              </div>
           </div>

           <div className="bg-[#111827] p-6 rounded-lg text-white relative overflow-hidden shadow-xl">
              <Database className="absolute -right-4 -bottom-4 w-32 h-32 opacity-5" />
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-8">Audience Health</h4>
              <div className="space-y-5 relative z-10">
                 <div>
                    <div className="flex justify-between text-[11px] mb-2">
                       <span className="text-text-muted font-bold">Data Fidelity</span>
                       <span className="font-bold text-brand-blue">84%</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-brand-blue rounded-full w-[84%]"></div>
                    </div>
                 </div>
                 <p className="text-[11px] text-text-muted leading-relaxed font-medium">
                   Proprietary sync engine validated 1.4B rows in <span className="text-white">4.2s</span>. Next flush in 14m.
                 </p>
              </div>
           </div>
        </div>

        {/* Right: Segments List */}
        <div className="lg:col-span-3 space-y-4">
           <div className="bg-bg-secondary border border-border-subtle rounded-lg shadow-sm overflow-hidden flex flex-col">
             <div className="p-3 border-b border-border-subtle flex items-center gap-4 bg-white">
                <div className="relative flex-1 group">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-muted group-focus-within:text-brand-blue transition-colors" />
                   <input 
                     type="text" 
                     placeholder="Filter by name, region or playbook source..." 
                     className="w-full pl-9 pr-4 py-1.5 text-[13px] focus:outline-none text-text-main font-semibold placeholder:text-text-muted/50" 
                   />
                </div>
                <div className="flex items-center gap-2 pr-2">
                   <button className="p-1.5 text-text-muted hover:text-text-main hover:bg-bg-primary rounded transition-all">
                      <Filter className="w-4 h-4" />
                   </button>
                   <div className="w-px h-5 bg-border-subtle mx-1" />
                   <button className="p-1.5 text-text-muted hover:text-text-main hover:bg-bg-primary rounded transition-all">
                      <MoreVertical className="w-4 h-4" />
                   </button>
                </div>
             </div>

             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead>
                      <tr className="bg-bg-primary">
                         <th className="px-6 py-3 text-[10px] font-bold text-text-muted uppercase tracking-wider">Entity Identifier</th>
                         <th className="px-6 py-3 text-[10px] font-bold text-text-muted uppercase tracking-wider">Population</th>
                         <th className="px-6 py-3 text-[10px] font-bold text-text-muted uppercase tracking-wider">Last Computed</th>
                         <th className="px-6 py-3 text-[10px] font-bold text-text-muted uppercase tracking-wider text-right">Actions</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-border-subtle">
                      {mockSegments.map((segment) => (
                         <tr key={segment.id} className="hover:bg-bg-primary/50 transition-colors group">
                            <td className="px-6 py-5">
                               <div className="flex items-center gap-3">
                                  <div className="w-9 h-9 rounded bg-brand-blue/5 border border-brand-blue/10 flex items-center justify-center group-hover:bg-brand-blue/10 transition-colors">
                                     <Users className="w-4 h-4 text-brand-blue" />
                                  </div>
                                  <div>
                                     <p className="font-bold text-text-main text-[13px] leading-tight">{segment.name}</p>
                                     <div className="flex gap-2 mt-1">
                                        <span className="text-[9px] text-text-muted font-bold border border-border-subtle px-1.5 py-0.5 rounded-sm uppercase tracking-tighter bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02)]">Production</span>
                                     </div>
                                  </div>
                               </div>
                            </td>
                            <td className="px-6 py-5 font-bold text-[13px] text-text-main">
                               {segment.size.toLocaleString()}
                            </td>
                            <td className="px-6 py-5 text-[12px] font-medium text-text-muted">
                               {segment.lastUpdated}
                            </td>
                            <td className="px-6 py-5 text-right">
                               <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-1 group-hover:translate-x-0">
                                  <button title="Enroll in Playbook" className="p-2 text-text-muted hover:text-brand-blue hover:bg-brand-blue/5 rounded transition-all">
                                     <UserPlus className="w-4 h-4" />
                                  </button>
                                  <button title="Redefine Rules" className="p-2 text-text-muted hover:text-text-main hover:bg-bg-primary rounded transition-all">
                                     <Edit className="w-4 h-4" />
                                  </button>
                                  <button title="Archive" className="p-2 text-text-muted hover:text-red-600 hover:bg-red-50 rounded transition-all">
                                     <Trash2 className="w-4 h-4" />
                                  </button>
                               </div>
                            </td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
             <div className="p-4 border-t border-border-subtle flex items-center justify-between text-[11px] text-text-muted font-bold bg-bg-primary/30">
                <p>INDEXING {mockSegments.length} REGISTRY ENTITIES</p>
                <div className="flex gap-2">
                   <button className="px-4 py-1.5 bg-white border border-border-subtle rounded text-text-muted font-bold hover:shadow-sm transition-all disabled:opacity-30" disabled>PREV</button>
                   <button className="px-4 py-1.5 bg-white border border-border-subtle rounded text-text-main font-bold hover:shadow-sm transition-all">NEXT</button>
                </div>
             </div>
           </div>
        </div>
      </div>
    </motion.div>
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
