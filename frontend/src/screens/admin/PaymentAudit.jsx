import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { DollarSign, TrendingUp, AlertCircle, RefreshCw, Download, ArrowUpRight } from 'lucide-react';

const transactions = [
  { id: 'pi_3RzAB1Sxu', time: '15:42:18', user: 'Alex Lavoie', amount: 4250, fee: 153, status: 'paid', method: 'Visa ···· 4242', three_ds: false },
  { id: 'pi_3RzAA9Yzx', time: '15:38:02', user: 'Sophie Cloutier', amount: 1480, fee: 73, status: 'paid', method: 'Mastercard ···· 8810', three_ds: false },
  { id: 'pi_3RzA92Klp', time: '15:31:14', user: 'David Kim', amount: 1120, fee: 62, status: 'paid', method: 'Apple Pay', three_ds: false },
  { id: 'pi_3RzA88Qwt', time: '15:22:55', user: 'Marie Lefebvre', amount: 9840, fee: 315, status: 'challenge', method: 'Visa ···· 9012', three_ds: true },
  { id: 'pi_3RzA72Bnp', time: '15:18:33', user: 'Pierre Bélanger', amount: 1990, fee: 87, status: 'paid', method: 'Visa ···· 1234', three_ds: false },
  { id: 'pi_3RzA64Mvw', time: '15:11:09', user: 'Anonymous', amount: 22000, fee: 0, status: 'fraud_blocked', method: 'Carte refusée', three_ds: true },
  { id: 'pi_3RzA51Xyz', time: '14:58:42', user: 'Annie Martin', amount: 1620, fee: 76, status: 'refunded', method: 'Visa ···· 4242', three_ds: false },
  { id: 'pi_3RzA42Pqr', time: '14:42:18', user: 'Lucas Mercier', amount: 4280, fee: 154, status: 'paid', method: 'Mastercard ···· 5544', three_ds: false },
];

const STATUS_CONFIG = {
  paid: { label: 'Payé', bg: 'bg-primary/15', tx: 'text-primary' },
  challenge: { label: '3DS challenge', bg: 'bg-secondary/15', tx: 'text-secondary' },
  fraud_blocked: { label: 'Bloqué (fraude)', bg: 'bg-destructive/15', tx: 'text-destructive' },
  refunded: { label: 'Remboursé', bg: 'bg-muted', tx: 'text-muted-foreground' },
};

export default function PaymentAudit() {
  const [filter, setFilter] = useState('all');
  const filtered = transactions.filter(t => filter === 'all' || t.status === filter);

  const total = transactions.filter(t => t.status === 'paid').reduce((s, t) => s + t.amount, 0);
  const fees = transactions.filter(t => t.status === 'paid').reduce((s, t) => s + t.fee, 0);

  return (
    <AdminLayout
      title="Audit des paiements"
      action={
        <button data-testid="export-payments" className="flex items-center gap-2 px-4 py-2 rounded-full bg-foreground text-background text-sm font-semibold hover:opacity-90">
          <Download className="w-3.5 h-3.5" /> Export CSV
        </button>
      }
    >
      <div className="grid grid-cols-4 gap-4 mb-6">
        <KPI icon={DollarSign} label="Volume du jour" value={`$${(total / 100).toFixed(2)}`} change="+8.7%" up />
        <KPI icon={TrendingUp} label="Frais Stripe" value={`$${(fees / 100).toFixed(2)}`} change="2.9%+30¢" />
        <KPI icon={AlertCircle} label="Bloqué (fraude)" value="$220.00" change="1 transaction" critical />
        <KPI icon={RefreshCw} label="Remboursements" value="$16.20" change="0.4%" />
      </div>

      <div className="flex gap-2 mb-4">
        {['all', 'paid', 'challenge', 'fraud_blocked', 'refunded'].map(f => (
          <button key={f} data-testid={`pay-filter-${f}`} onClick={() => setFilter(f)} className={`px-3 py-2 rounded-full text-xs font-semibold transition ${filter === f ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'}`}>
            {f === 'all' ? 'Toutes' : STATUS_CONFIG[f]?.label}
          </button>
        ))}
      </div>

      <div className="bg-card border border-border rounded-3xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-3">Heure</th>
              <th className="px-5 py-3">ID Stripe</th>
              <th className="px-5 py-3">Utilisateur</th>
              <th className="px-5 py-3">Méthode</th>
              <th className="px-5 py-3">3DS</th>
              <th className="px-5 py-3 text-right">Montant</th>
              <th className="px-5 py-3 text-right">Frais</th>
              <th className="px-5 py-3">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map(t => {
              const sc = STATUS_CONFIG[t.status];
              return (
                <tr key={t.id} className="hover:bg-muted/40 transition">
                  <td className="px-5 py-3 font-mono text-muted-foreground">{t.time}</td>
                  <td className="px-5 py-3 font-mono text-secondary text-xs">{t.id}</td>
                  <td className="px-5 py-3 font-semibold">{t.user}</td>
                  <td className="px-5 py-3 text-muted-foreground">{t.method}</td>
                  <td className="px-5 py-3">
                    {t.three_ds ? <span className="text-secondary text-xs font-bold">✓</span> : <span className="text-muted-foreground text-xs">—</span>}
                  </td>
                  <td className="px-5 py-3 text-right font-display font-bold">${(t.amount / 100).toFixed(2)}</td>
                  <td className="px-5 py-3 text-right text-muted-foreground">${(t.fee / 100).toFixed(2)}</td>
                  <td className="px-5 py-3">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${sc.bg} ${sc.tx}`}>{sc.label}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-xs text-muted-foreground flex items-center justify-between">
        <span>{filtered.length} transactions · Conformité PCI-DSS niveau 1 · Tokenisation Stripe</span>
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> Stripe API · 99.99% uptime
        </span>
      </div>
    </AdminLayout>
  );
}

const KPI = ({ icon: Icon, label, value, change, up, critical }) => (
  <div className="bg-card border border-border rounded-3xl p-5">
    <div className="flex items-start justify-between mb-3">
      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${critical ? 'bg-destructive/15 text-destructive' : 'bg-muted'}`}>
        <Icon className="w-5 h-5" />
      </div>
      {up && (
        <span className="flex items-center gap-0.5 text-xs font-semibold text-primary">
          <ArrowUpRight className="w-3.5 h-3.5" /> {change}
        </span>
      )}
    </div>
    <div className="font-display font-bold text-3xl tracking-tight">{value}</div>
    <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{label}</div>
    {!up && <div className={`text-xs mt-1 ${critical ? 'text-destructive' : 'text-muted-foreground'}`}>{change}</div>}
  </div>
);
