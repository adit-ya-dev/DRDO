// app/alerts/page.tsx
'use client';

import { useState } from 'react';
import {
  Bell,
  AlertCircle,
  BellOff,
  Plus,
  Settings,
  Clock,
  MoreVertical,
  X,
  Mail,
  Slack,
  Volume2,
  Globe,
  Target,
  TrendingUp,
  Shield,
  Zap,
  FileText,
  Users,
  Package
} from 'lucide-react';

export default function AlertsPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const alerts = [
    { id: '1', title: 'AI Funding Spike', description: 'Detects sudden funding increases across AI startups.', severity: 'HIGH', frequency: 'daily', triggers: 23, noise: '12%' },
    { id: '2', title: 'Semiconductor Supply Risk', description: 'Signals disruption in advanced chip manufacturing.', severity: 'CRITICAL', frequency: 'weekly', triggers: 8, noise: '6%' },
    { id: '3', title: 'Quantum Research Breakthrough', description: 'Monitors new research papers with high impact scores.', severity: 'MEDIUM', frequency: 'daily', triggers: 41, noise: '20%' },
  ];

  const recentActivity = [
    { title: 'AI Funding Spike triggered', severity: 'HIGH', time: '2 hours ago' },
    { title: 'Semiconductor Supply Risk triggered', severity: 'CRITICAL', time: '3 hours ago' },
    { title: 'Quantum Research Breakthrough triggered', severity: 'MEDIUM', time: '4 hours ago' },
    { title: 'AI Funding Spike triggered', severity: 'HIGH', time: '6 hours ago' },
    { title: 'Regulatory Change Watch triggered', severity: 'HIGH', time: '1 day ago' },
  ];

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="max-w-7xl mx-auto px-6 py-10 space-y-12">

          {/* Header */}
          <div className="space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <h1 className="text-4xl font-bold tracking-tight">Alerts & Monitoring</h1>
                <p className="text-lg text-muted-foreground mt-2">Automated monitoring with flexible delivery</p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsSettingsOpen(true)}
                  className="flex items-center gap-3 px-5 py-3 rounded-xl border border-border hover:bg-muted/80 transition font-medium"
                >
                  <Settings className="w-5 h-5" />
                  <span className="hidden sm:block">Settings</span>
                </button>
                <button
                  onClick={() => setIsCreateOpen(true)}
                  className="flex items-center gap-3 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-xl hover:bg-primary/90 transition"
                >
                  <Plus className="w-5 h-5" />
                  Create Alert
                </button>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Bell, value: '42', label: 'Total Alerts', sub: '28 active' },
                { icon: AlertCircle, value: '19', label: 'Triggers (24h)', sub: '112 this week' },
                { icon: Bell, value: '93.8%', label: 'Success Rate', sub: '4.6m avg' },
                { icon: BellOff, value: '87%', label: 'Signal / Noise', sub: '6 muted' },
              ].map((m, i) => (
                <div key={i} className="rounded-2xl border border-border bg-card/90 backdrop-blur-sm p-6 shadow-sm hover:shadow-lg transition-all">
                  <m.icon className="w-9 h-9 text-muted-foreground mb-4" />
                  <div className="text-3xl font-bold">{m.value}</div>
                  <p className="text-sm text-muted-foreground mt-1 font-medium">{m.label}</p>
                  <p className="text-xs text-muted-foreground/70 mt-2">{m.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Active Alerts */}
            <div className="lg:col-span-2 space-y-6">
              {alerts.map((alert) => (
                <div key={alert.id} className="group rounded-2xl border border-border bg-card p-6 hover:border-primary/30 hover:bg-card/95 transition-all">
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-start gap-5">
                      <div className={`p-3 rounded-xl ${alert.severity === 'CRITICAL' ? 'bg-red-500/10' :
                          alert.severity === 'HIGH' ? 'bg-orange-500/10' : 'bg-yellow-500/10'
                        }`}>
                        <AlertCircle className={`w-7 h-7 ${alert.severity === 'CRITICAL' ? 'text-red-500' :
                            alert.severity === 'HIGH' ? 'text-orange-500' : 'text-yellow-600'
                          }`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold">{alert.title}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${alert.severity === 'CRITICAL' ? 'bg-red-500/15 text-red-500' :
                              alert.severity === 'HIGH' ? 'bg-orange-500/15 text-orange-500' : 'bg-yellow-500/15 text-yellow-600'
                            }`}>
                            {alert.severity}
                          </span>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">{alert.description}</p>
                        <div className="flex items-center gap-6 mt-5 text-sm text-muted-foreground">
                          <span className="flex items-center gap-2"><Clock className="w-4 h-4" />{alert.frequency}</span>
                          <span>{alert.triggers} triggers</span>
                          <span>Noise: {alert.noise}</span>
                        </div>
                      </div>
                    </div>
                    <button className="p-2 opacity-0 group-hover:opacity-100 transition rounded-lg hover:bg-muted">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-xl font-semibold mb-2">Recent Activity</h3>
              <p className="text-sm text-muted-foreground mb-5">Latest alert triggers</p>
              <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {recentActivity.map((act, i) => (
                  <div key={i} className="flex items-center justify-between rounded-xl border border-border/60 bg-muted/40 p-4 hover:bg-muted/80 transition">
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${act.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-500' :
                          act.severity === 'HIGH' ? 'bg-orange-500/20 text-orange-500' : 'bg-yellow-500/20 text-yellow-600'
                        }`}>
                        {act.severity}
                      </span>
                      <span className="font-medium text-sm">{act.title}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{act.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Settings Drawer */}
        {isSettingsOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsSettingsOpen(false)} />
            <div className="relative w-full max-w-md bg-card border-l border-border shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-border">
                <h2 className="text-2xl font-bold flex items-center gap-3"><Settings className="w-6 h-6" /> Alert Settings</h2>
                <button onClick={() => setIsSettingsOpen(false)} className="p-2 hover:bg-muted rounded-lg"><X className="w-6 h-6" /></button>
              </div>
              <div className="p-8 space-y-8">
                <div>
                  <h3 className="font-semibold text-lg mb-5">Delivery Channels</h3>
                  <div className="space-y-4">
                    {[
                      { icon: Mail, label: 'Email', enabled: true },
                      { icon: Slack, label: 'Slack', enabled: true },
                      { icon: Volume2, label: 'Push Notifications', enabled: false },
                    ].map((ch) => (
                      <label key={ch.label} className="flex items-center justify-between cursor-pointer">
                        <div className="flex items-center gap-4"><ch.icon className="w-5 h-5 text-muted-foreground" /><span className="font-medium">{ch.label}</span></div>
                        <input type="checkbox" defaultChecked={ch.enabled} className="w-5 h-5 rounded" />
                      </label>
                    ))}
                  </div>
                </div>
                <button onClick={() => setIsSettingsOpen(false)} className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition">
                  Save Preferences
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Create Alert Modal */}
        {isCreateOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setIsCreateOpen(false)}>
            <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-border bg-card shadow-2xl" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between p-8 border-b border-border">
                <div>
                  <h2 className="text-3xl font-bold">Create New Alert</h2>
                  <p className="text-muted-foreground mt-2">Build a custom monitoring rule in seconds</p>
                </div>
                <button onClick={() => setIsCreateOpen(false)} className="p-3 hover:bg-muted rounded-xl"><X className="w-6 h-6" /></button>
              </div>
              <div className="p-8 space-y-10">
                {/* Name & Description */}
                <div className="space-y-5">
                  <div>
                    <label className="text-sm font-medium">Alert Name</label>
                    <input type="text" placeholder="e.g. China Semiconductor Export Controls" className="mt-2 w-full px-5 py-4 rounded-xl border border-border bg-muted/30 focus:outline-none focus:ring-2 focus:ring-primary transition" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Description</label>
                    <textarea rows={3} placeholder="What does this alert track?" className="mt-2 w-full px-5 py-4 rounded-xl border border-border bg-muted/30 focus:outline-none focus:ring-2 focus:ring-primary resize-none transition" />
                  </div>
                </div>

                {/* Trigger Type */}
                <div>
                  <label className="text-sm font-medium mb-4 block">Trigger Type</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: 'Keyword Surge', icon: Target, desc: 'Spikes in mentions' },
                      { label: 'Funding Event', icon: TrendingUp, desc: 'New rounds >$10M' },
                      { label: 'Regulatory Change', icon: Shield, desc: 'New laws & filings' },
                      { label: 'Hiring Surge', icon: Users, desc: 'Rapid headcount growth' },
                      { label: 'Patent Filing', icon: FileText, desc: 'New IP activity' },
                      { label: 'Supply Chain Risk', icon: Package, desc: 'Factory disruptions' },
                      { label: 'Leadership Change', icon: Users, desc: 'C-level moves' },
                      { label: 'Custom Query', icon: Zap, desc: 'Advanced boolean' },
                    ].map((type) => (
                      <label key={type.label} className="relative cursor-pointer group">
                        <input type="radio" name="trigger" className="peer sr-only" />
                        <div className="rounded-2xl border-2 border-border p-5 text-center hover:border-primary transition peer-checked:border-primary peer-checked:bg-primary/5">
                          <type.icon className="w-10 h-10 mx-auto mb-3 text-primary/70" />
                          <div className="font-semibold text-sm">{type.label}</div>
                          <div className="text-xs text-muted-foreground mt-1">{type.desc}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Filters */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium">Geography</label>
                    <select className="mt-2 w-full px-5 py-4 rounded-xl border border-border bg-muted/30">
                      <option>Global</option>
                      <option>China</option>
                      <option>United States</option>
                      <option>European Union</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Confidence Level</label>
                    <select className="mt-2 w-full px-5 py-4 rounded-xl border border-border bg-muted/30">
                      <option>Medium (recommended)</option>
                      <option>High</option>
                      <option>Critical only</option>
                    </select>
                  </div>
                </div>

                {/* Keywords */}
                <div>
                  <label className="text-sm font-medium">Keywords (one per line)</label>
                  <textarea rows={5} placeholder="ASML&#10;EUV lithography&#10;export controls&#10;SMIC&#10;Huawei" className="mt-2 w-full px-5 py-4 rounded-xl border border-border bg-muted/30 font-mono text-sm focus:ring-2 focus:ring-primary" />
                </div>

                {/* Delivery */}
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="text-sm font-medium">Frequency</label>
                    <select className="mt-2 w-full px-5 py-4 rounded-xl border border-border bg-muted/30">
                      <option>Real-time</option>
                      <option>Hourly digest</option>
                      <option>Daily summary</option>
                      <option>Weekly report</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Channels</label>
                    <div className="mt-2 space-y-3">
                      {['Email', 'Slack', 'Webhook'].map((ch) => (
                        <label key={ch} className="flex items-center gap-3">
                          <input type="checkbox" defaultChecked={ch !== 'Webhook'} className="w-5 h-5 rounded" />
                          <span>{ch}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-8 border-t border-border">
                  <div className="text-sm text-muted-foreground">
                    Estimated daily volume: <span className="font-bold text-primary">3–8 alerts</span>
                  </div>
                  <div className="flex gap-4">
                    <button onClick={() => setIsCreateOpen(false)} className="px-8 py-4 rounded-xl border border-border hover:bg-muted transition">
                      Cancel
                    </button>
                    <button className="px-10 py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition shadow-lg">
                      Create Alert
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}