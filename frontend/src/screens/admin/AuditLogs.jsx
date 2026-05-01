import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AdminLayout } from '../../components/AdminLayout';
import { Filter, Download } from 'lucide-react';

export default function AuditLogs() {
  const { auditLogs } = useApp();
  const [search, setSearch] = useState('');
  const [severity, setSeverity] = useState('all');

  const filtered = auditLogs.filter(l => {
    if (severity !== 'all' && l.severity !== severity) return false;
    if (search && !`${l.action} ${l.actor} ${l.target}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <AdminLayout
      title="Journaux d'audit"
      action={
        <button data-testid="export-logs" className="flex items-center gap-2 px-4 py-2 rounded-full bg-foreground text-background text-sm font-semibold hover:opacity-90">
          <Download className="w-3.5 h-3.5" /> Exporter
        </button>
      }
    >
      <div className="flex items-center gap-3 mb-4">
        <input
          data-testid="audit-search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Filtrer action, acteur, cible…"
          className="flex-1 px-4 py-2.5 rounded-full bg-card border border-border text-sm focus:ring-2 focus:ring-primary transition"
        />
        <div className="flex items-center gap-1">
          {[
            { id: 'all', label: 'Tous' },
            { id: 'info', label: 'Info' },
            { id: 'warning', label: 'Warning' },
            { id: 'critical', label: 'Critical' },
          ].map(s => (
            <button
              key={s.id}
              data-testid={`severity-${s.id}`}
              onClick={() => setSeverity(s.id)}
              className={`px-3 py-2 rounded-full text-xs font-semibold transition ${severity === s.id ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-3xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-3">Heure</th>
              <th className="px-5 py-3">Sévérité</th>
              <th className="px-5 py-3">Action</th>
              <th className="px-5 py-3">Acteur</th>
              <th className="px-5 py-3">Cible</th>
              <th className="px-5 py-3">IP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border font-mono">
            {filtered.map(l => (
              <tr key={l.id} className="hover:bg-muted/40 transition">
                <td className="px-5 py-3 text-muted-foreground">{l.time}</td>
                <td className="px-5 py-3">
                  <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    l.severity === 'critical' ? 'bg-destructive/15 text-destructive' :
                    l.severity === 'warning' ? 'bg-yellow-500/15 text-yellow-700 dark:text-yellow-400' :
                    'bg-muted text-muted-foreground'
                  }`}>{l.severity}</span>
                </td>
                <td className="px-5 py-3 font-semibold text-foreground font-sans">{l.action}</td>
                <td className="px-5 py-3 text-secondary">{l.actor}</td>
                <td className="px-5 py-3 text-muted-foreground">{l.target}</td>
                <td className="px-5 py-3 text-muted-foreground">{l.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="p-12 text-center text-muted-foreground text-sm">Aucun log ne correspond.</div>
        )}
      </div>

      <div className="mt-4 text-xs text-muted-foreground">
        {filtered.length} entrées · Conservation : 365 jours · Chiffrement AES-256 au repos
      </div>
    </AdminLayout>
  );
}
