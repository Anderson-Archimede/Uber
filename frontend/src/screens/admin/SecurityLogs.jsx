import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { Shield, AlertTriangle, Lock, Key, Activity, Globe } from 'lucide-react';

const securityEvents = [
  { id: 1, time: '14:32:18', type: 'login_failed', severity: 'critical', actor: 'user_2284', ip: '24.225.111.40', country: 'CA', details: '6 tentatives échouées en 8 min', mfa: false },
  { id: 2, time: '13:58:11', type: 'login_failed', severity: 'warning', actor: 'admin@dravo.ca', ip: '142.115.22.10', country: 'CA', details: 'Mot de passe incorrect', mfa: true },
  { id: 3, time: '13:21:09', type: 'sos', severity: 'critical', actor: 'user_8821', ip: '99.224.88.17', country: 'CA', details: 'SOS déclenché ride R-7820', mfa: false },
  { id: 4, time: '12:45:20', type: 'token_refresh', severity: 'info', actor: 'driver_8800', ip: '64.112.20.5', country: 'CA', details: 'JWT refresh nominal', mfa: true },
  { id: 5, time: '12:11:02', type: 'permission_change', severity: 'critical', actor: 'admin@dravo.ca', ip: '142.115.22.10', country: 'CA', details: 'Promotion role: support_lead → admin', mfa: true },
  { id: 6, time: '11:48:33', type: 'rate_limit', severity: 'warning', actor: 'unknown', ip: '185.220.101.5', country: 'NL', details: 'Tor exit node bloqué · 4220 req/min', mfa: false },
  { id: 7, time: '10:22:14', type: 'data_export', severity: 'critical', actor: 'admin@dravo.ca', ip: '142.115.22.10', country: 'CA', details: 'Export PII utilisateur user_2284 (PIPEDA)', mfa: true },
  { id: 8, time: '09:14:55', type: 'config_change', severity: 'warning', actor: 'admin@dravo.ca', ip: '142.115.22.10', country: 'CA', details: 'Surge multiplier max: 1.5 → 1.8', mfa: true },
];

const ICONS = { login_failed: Lock, sos: AlertTriangle, token_refresh: Key, permission_change: Shield, rate_limit: Activity, data_export: Globe, config_change: Shield };

export default function SecurityLogs() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const criticalCount = securityEvents.filter(e => e.severity === 'critical').length;
  const warningCount = securityEvents.filter(e => e.severity === 'warning').length;
  const mfaRate = Math.round(securityEvents.filter(e => e.mfa).length / securityEvents.length * 1000) / 10;

  const filtered = securityEvents.filter(e => {
    if (filter !== 'all' && e.severity !== filter) return false;
    if (search && !`${e.type} ${e.actor} ${e.ip} ${e.details}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <AdminLayout title="Logs de sécurité">
      <div className="grid grid-cols-4 gap-3 mb-6">
        <Stat icon={AlertTriangle} v={criticalCount} l="Critical (24h)" color="destructive" />
        <Stat icon={Lock} v={warningCount} l="Warnings" color="secondary" />
        <Stat icon={Shield} v={`${mfaRate}%`} l="MFA actif" color="primary" />
        <Stat icon={Globe} v="847" l="IPs uniques" color="muted" />
      </div>

      <div className="flex items-center gap-3 mb-4">
        <input
          data-testid="security-search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Filtrer type, acteur, IP, détails…"
          className="flex-1 px-4 py-2.5 rounded-full bg-card border border-border text-sm focus:ring-2 focus:ring-primary transition"
        />
        <div className="flex gap-1">
          {['all', 'critical', 'warning', 'info'].map(s => (
            <button key={s} data-testid={`sec-filter-${s}`} onClick={() => setFilter(s)} className={`px-3 py-2 rounded-full text-xs font-semibold transition ${filter === s ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'}`}>{s}</button>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-3xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-3">Heure</th>
              <th className="px-5 py-3">Sévérité</th>
              <th className="px-5 py-3">Type</th>
              <th className="px-5 py-3">Acteur</th>
              <th className="px-5 py-3">IP / Pays</th>
              <th className="px-5 py-3">MFA</th>
              <th className="px-5 py-3">Détails</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map(e => {
              const Icon = ICONS[e.type] || Activity;
              return (
                <tr key={e.id} className="hover:bg-muted/40 transition">
                  <td className="px-5 py-3 font-mono text-muted-foreground">{e.time}</td>
                  <td className="px-5 py-3">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${e.severity === 'critical' ? 'bg-destructive/15 text-destructive' : e.severity === 'warning' ? 'bg-yellow-500/15 text-yellow-700 dark:text-yellow-400' : 'bg-muted text-muted-foreground'}`}>{e.severity}</span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2 font-semibold">
                      <Icon className="w-3.5 h-3.5" />
                      <span className="font-mono text-xs">{e.type}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-secondary font-mono">{e.actor}</td>
                  <td className="px-5 py-3 font-mono text-muted-foreground">{e.ip} · {e.country}</td>
                  <td className="px-5 py-3">
                    {e.mfa ? <span className="text-primary text-xs font-semibold">✓ Oui</span> : <span className="text-destructive text-xs font-semibold">✗ Non</span>}
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{e.details}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="p-12 text-center text-muted-foreground text-sm">Aucun événement.</div>}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
        <span>{filtered.length} événements · Hash-chain vérifié ✓ · WORM storage actif</span>
        <span>Dernier scan d'intégrité : il y a 4 min</span>
      </div>
    </AdminLayout>
  );
}

const Stat = ({ icon: Icon, v, l, color }) => (
  <div className={`bg-card border border-border rounded-2xl p-4`}>
    <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${color === 'destructive' ? 'bg-destructive/15 text-destructive' : color === 'secondary' ? 'bg-secondary/15 text-secondary' : color === 'primary' ? 'bg-primary/15 text-primary' : 'bg-muted text-foreground'}`}>
      <Icon className="w-4 h-4" />
    </div>
    <div className="font-display font-bold text-2xl">{v}</div>
    <div className="text-xs text-muted-foreground uppercase tracking-wider">{l}</div>
  </div>
);
