import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { AdminLayout } from '../../components/AdminLayout';
import { TrendingUp, Users, DollarSign, Car, ArrowUpRight, ArrowDownRight, MapPin, Star, AlertTriangle, XCircle, ArrowRight } from 'lucide-react';

const chartData = [
  { d: 'L', v: 1200 }, { d: 'M', v: 1800 }, { d: 'M', v: 1500 }, { d: 'J', v: 2100 }, { d: 'V', v: 2800 }, { d: 'S', v: 3400 }, { d: 'D', v: 2200 },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { pendingDrivers, auditLogs } = useApp();
  const max = Math.max(...chartData.map(d => d.v));

  const stats = [
    { icon: Car, label: 'Courses (24h)', value: '4,238', change: '+12.4%', up: true },
    { icon: DollarSign, label: 'Revenus du jour', value: '$48,212', change: '+8.7%', up: true },
    { icon: XCircle, label: 'Taux annulation', value: '3.8%', change: '-0.4pt', up: true },
    { icon: Star, label: 'Satisfaction', value: '4.87/5', change: '+0.02', up: true },
  ];

  const alerts = [
    { id: 1, severity: 'critical', text: 'Course R-9819 bloquée depuis 18 min · Toronto', action: '/admin/rides' },
    { id: 2, severity: 'warning', text: '3 plaintes en attente · priorité haute', action: '/admin/tickets' },
    { id: 3, severity: 'info', text: '4 chauffeurs en attente de validation', action: '/admin/drivers' },
  ];

  return (
    <AdminLayout title="Tableau de bord" subtitle="Vue d'ensemble en temps réel · DRAVO Mobility">
      {/* Alerts banner */}
      {alerts.length > 0 && (
        <div className="mb-6 grid grid-cols-3 gap-3" data-testid="alerts-row">
          {alerts.map(a => (
            <button
              key={a.id}
              onClick={() => navigate(a.action)}
              data-testid={`alert-${a.id}`}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl border-2 text-left hover:translate-y-[-1px] transition group ${
                a.severity === 'critical' ? 'border-destructive/40 bg-destructive/5' :
                a.severity === 'warning' ? 'border-yellow-500/40 bg-yellow-500/5' :
                'border-secondary/40 bg-secondary/5'
              }`}
            >
              <AlertTriangle className={`w-4 h-4 shrink-0 ${
                a.severity === 'critical' ? 'text-destructive animate-pulse' :
                a.severity === 'warning' ? 'text-yellow-700 dark:text-yellow-400' :
                'text-secondary'
              }`} />
              <span className="flex-1 text-sm font-semibold">{a.text}</span>
              <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:translate-x-0.5 transition" />
            </button>
          ))}
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} data-testid={`stat-${i}`} className="bg-card border border-border rounded-3xl p-5 hover:border-primary transition">
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center">
                <s.icon className="w-5 h-5" />
              </div>
              <div className={`flex items-center gap-0.5 text-xs font-semibold ${s.up ? 'text-primary' : 'text-destructive'}`}>
                {s.up ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                {s.change}
              </div>
            </div>
            <div className="font-display font-bold text-3xl mt-3 tracking-tight">{s.value}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6">
        {/* Chart */}
        <div className="col-span-2 bg-card border border-border rounded-3xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="font-display font-bold text-xl">Activité hebdomadaire</div>
              <div className="text-xs text-muted-foreground mt-0.5">Courses par jour · 7 derniers jours</div>
            </div>
            <div className="flex gap-1">
              {['7j', '30j', '90j'].map(p => (
                <button key={p} className="px-3 py-1 rounded-full text-xs font-semibold bg-muted hover:bg-foreground hover:text-background transition">{p}</button>
              ))}
            </div>
          </div>
          <div className="flex items-end gap-3 h-56">
            {chartData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <div className="w-full bg-gradient-to-t from-primary/40 to-primary rounded-t-2xl transition-all hover:from-primary hover:to-primary/80 cursor-pointer relative group" style={{ height: `${(d.v / max) * 100}%`, minHeight: 8 }}>
                  <div className="absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-1 bg-foreground text-background rounded text-xs opacity-0 group-hover:opacity-100 transition whitespace-nowrap">{d.v} courses</div>
                </div>
                <span className="text-xs text-muted-foreground font-semibold">{d.d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pending drivers */}
        <div className="bg-card border border-border rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="font-display font-bold text-lg">Chauffeurs en attente</div>
            <button data-testid="view-pending-btn" onClick={() => navigate('/admin/drivers')} className="text-xs font-semibold text-primary">Voir tous →</button>
          </div>
          <div className="space-y-3">
            {pendingDrivers.slice(0, 4).map(d => (
              <div key={d.id} className="flex items-center gap-3">
                <img src={d.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold truncate">{d.name}</div>
                  <div className="text-xs text-muted-foreground">{d.city} · {d.id}</div>
                </div>
                <span className="text-[10px] uppercase font-semibold tracking-wider text-secondary">{d.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6">
        {/* Recent audit */}
        <div className="col-span-2 bg-card border border-border rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="font-display font-bold text-lg">Activité récente</div>
            <button onClick={() => navigate('/admin/audit')} className="text-xs font-semibold text-primary">Voir tout →</button>
          </div>
          <div className="space-y-2">
            {auditLogs.slice(0, 5).map(l => (
              <div key={l.id} className="flex items-center gap-4 py-2 border-b border-border last:border-0">
                <span className="text-xs font-mono text-muted-foreground w-16">{l.time}</span>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${l.severity === 'critical' ? 'bg-destructive/15 text-destructive' : l.severity === 'warning' ? 'bg-yellow-500/15 text-yellow-700 dark:text-yellow-400' : 'bg-muted text-muted-foreground'}`}>{l.severity}</span>
                <span className="text-sm font-semibold flex-1">{l.action}</span>
                <span className="text-xs text-muted-foreground">{l.actor}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live map */}
        <div className="bg-foreground text-background rounded-3xl p-6 relative overflow-hidden">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs uppercase tracking-wider font-semibold">Live · Montréal</span>
          </div>
          <div className="font-display font-bold text-3xl">847</div>
          <div className="text-xs text-background/70 uppercase tracking-wider">Courses en cours</div>

          <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
            <div className="bg-background/10 rounded-xl p-3">
              <div className="font-bold text-lg">3.2 min</div>
              <div className="text-background/60">ETA moyen</div>
            </div>
            <div className="bg-background/10 rounded-xl p-3">
              <div className="font-bold text-lg">98.4%</div>
              <div className="text-background/60">Acceptation</div>
            </div>
          </div>

          <MapPin className="absolute -bottom-4 -right-4 w-32 h-32 text-primary/15" />
        </div>
      </div>
    </AdminLayout>
  );
}
