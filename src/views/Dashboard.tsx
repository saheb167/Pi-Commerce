import React from 'react';
import { TrendingUp, Users, Target, CheckCircle2, MoreHorizontal, Filter, Calendar } from 'lucide-react';
import { mockCampaigns } from '../mockData';
import { motion } from 'motion/react';

export default function Dashboard() {
  const kpis = [
    { label: 'Revenue Recovered', value: '$842,500', change: '+12.5%', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Users Contacted', value: '254,000', change: '+5.2%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Conversion Rate', value: '14.2%', change: '+1.8%', icon: Target, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Actions Completed', value: '42,100', change: '+8.4%', icon: CheckCircle2, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-main tracking-tight">Executive Dashboard</h1>
          <p className="text-text-muted text-[13px] mt-1">Real-time performance metrics and business impact.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-1.5 border border-border-subtle bg-bg-secondary rounded-md text-[12px] font-semibold text-text-main hover:bg-bg-primary transition-all shadow-sm">
            <Calendar className="w-3.5 h-3.5 text-text-muted" />
            Last 30 Days
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 border border-border-subtle bg-bg-secondary rounded-md text-[12px] font-semibold text-text-main hover:bg-bg-primary transition-all shadow-sm">
            <Filter className="w-3.5 h-3.5 text-text-muted" />
            Segment View
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-bg-secondary p-5 rounded-lg border border-border-subtle shadow-sm flex flex-col justify-between h-32">
            <div>
              <p className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-2">{kpi.label}</p>
              <h3 className="text-2xl font-bold text-text-main">{kpi.value}</h3>
            </div>
            <div className="flex items-center justify-between">
               <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                 kpi.change.startsWith('+') ? 'text-success-green bg-success-green/10' : 'text-red-600 bg-red-50'
               }`}>
                 {kpi.change}
               </span>
               <kpi.icon className={`w-4 h-4 text-text-muted opacity-40`} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts section with theme layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-bg-secondary rounded-lg border border-border-subtle shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-border-subtle flex items-center justify-between bg-white">
            <h3 className="text-sm font-bold text-text-main">Conversions vs Targets</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-brand-blue rounded-full"></span>
                <span className="text-[11px] text-text-muted font-medium">Actuals</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-gray-200 rounded-full"></span>
                <span className="text-[11px] text-text-muted font-medium">Projection</span>
              </div>
            </div>
          </div>
          <div className="p-6 h-[300px] flex items-end gap-3 px-4">
            {[35, 55, 40, 75, 50, 85, 65, 80, 45, 60, 70, 90].map((h, i) => (
              <div key={i} className="flex-1 bg-gray-50 rounded-t-[2px] hover:bg-brand-blue/10 transition-colors group relative h-full flex flex-col justify-end">
                <div style={{ height: `${h}%` }} className="bg-brand-blue w-full rounded-t-[2px] opacity-20 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20">
                  {h + 10} conversions
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between p-3 px-6 border-t border-border-subtle bg-gray-50/50">
            <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider">Historical Week 01</span>
            <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider">Active Cycle</span>
          </div>
        </div>
        
        <div className="bg-bg-secondary rounded-lg border border-border-subtle shadow-sm flex flex-col">
          <div className="p-4 border-b border-border-subtle bg-white">
            <h3 className="text-sm font-bold text-text-main">Channel Distribution</h3>
          </div>
          <div className="p-6 space-y-6 flex-1">
            {[
              { label: 'Voice AI (Outbound)', value: 62, color: 'bg-brand-blue' },
              { label: 'WhatsApp Flows', value: 28, color: 'bg-success-green' },
              { label: 'SMS Gateway', value: 7, color: 'bg-indigo-500' },
              { label: 'Legacy Support', value: 3, color: 'bg-gray-300' },
            ].map((c, i) => (
              <div key={i}>
                <div className="flex justify-between text-[11px] mb-2 uppercase tracking-tight">
                  <span className="font-bold text-text-muted">{c.label}</span>
                  <span className="text-text-main font-bold">{c.value}%</span>
                </div>
                <div className="h-1.5 w-full bg-bg-primary border border-border-subtle rounded-full overflow-hidden">
                  <div style={{ width: `${c.value}%` }} className={`h-full ${c.color} rounded-full`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Campaigns Table styling update */}
      <div className="bg-bg-secondary rounded-lg border border-border-subtle shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border-subtle flex items-center justify-between text-sm bg-white">
          <h3 className="font-bold text-text-main">Campaign Analytics</h3>
          <button className="text-brand-blue text-[12px] font-bold hover:underline">Download Report</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="bg-bg-primary">
                <th className="px-6 py-3 font-semibold text-text-muted uppercase tracking-wider text-[11px]">Playbook Name</th>
                <th className="px-6 py-3 font-semibold text-text-muted uppercase tracking-wider text-[11px]">Reach</th>
                <th className="px-6 py-3 font-semibold text-text-muted uppercase tracking-wider text-[11px]">Primary Channel</th>
                <th className="px-6 py-3 font-semibold text-text-muted uppercase tracking-wider text-[11px]">Conversion</th>
                <th className="px-6 py-3 font-semibold text-text-muted uppercase tracking-wider text-[11px]">Status</th>
                <th className="px-6 py-3 font-semibold text-text-muted uppercase tracking-wider text-[11px] text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {mockCampaigns.map((camp) => (
                <tr key={camp.id} className="hover:bg-bg-primary/50 transition-colors group">
                  <td className="px-6 py-4 font-semibold text-text-main">{camp.name}</td>
                  <td className="px-6 py-4 text-text-muted">{camp.audienceSize.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      camp.channel === 'Voice' ? 'bg-blue-50 text-brand-blue border border-brand-blue/20' : 
                      camp.channel === 'WhatsApp' ? 'bg-emerald-50 text-success-green border border-success-green/20' : 
                      'bg-gray-100 text-text-muted'
                    }`}>
                      {camp.channel}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <span className="font-bold text-text-main underline decoration-brand-blue/30 underline-offset-4">{camp.conversionRate}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${camp.status === 'Active' ? 'bg-success-green' : 'bg-gray-300'}`}></div>
                      <span className="text-[12px] font-medium text-text-muted">{camp.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1 px-2 hover:bg-white hover:shadow-sm border border-transparent hover:border-border-subtle rounded transition-all">
                      <MoreHorizontal className="w-4 h-4 text-text-muted" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
