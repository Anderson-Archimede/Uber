import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { Car, Clock, CheckCircle2, XCircle, AlertCircle, X, RefreshCw, Eye, MapPin, DollarSign, Download } from 'lucide-react';

const initialRides = [
  { id: 'R-9821', client: 'Alex Lavoie', driver: 'Marc Tremblay', from: 'Plateau-Mont-Royal', to: 'Aéroport YUL', city: 'Montréal', vehicle: 'Confort', amount: 42.50, status: 'in_progress', startedAt: '14:32', durationMin: 18, distanceKm: 14.2 },
  { id: 'R-9820', client: 'Marie Lefebvre', driver: 'Sophie Cloutier', from: 'Vieux-Port', to: 'Centre Bell', city: 'Montréal', vehicle: 'Eco', amount: 11.20, status: 'in_progress', startedAt: '14:38', durationMin: 8, distanceKm: 3.4 },
  { id: 'R-9819', client: 'David Kim', driver: 'Lucas Mercier', from: 'Yorkville', to: 'CN Tower', city: 'Toronto', vehicle: 'Premium', amount: 28.40, status: 'pending', startedAt: '14:42', durationMin: 0, distanceKm: 0 },
  { id: 'R-9818', client: 'Sarah Chen', driver: 'Annie Martin', from: 'Gastown', to: 'Stanley Park', city: 'Vancouver', vehicle: 'Eco', amount: 14.80, status: 'accepted', startedAt: '14:40', durationMin: 2, distanceKm: 0.5 },
  { id: 'R-9817', client: 'Pierre Bélanger', driver: 'David K.', from: 'Outremont', to: 'Marché Jean-Talon', city: 'Montréal', vehicle: 'Confort', amount: 19.90, status: 'completed', startedAt: '14:08', durationMin: 22, distanceKm: 6.8 },
  { id: 'R-9816', client: 'Émilie Roy', driver: 'Hassan Ali', from: 'Hull', to: 'Parlement Ottawa', city: 'Gatineau', vehicle: 'Eco', amount: 9.40, status: 'cancelled', startedAt: '13:54', durationMin: 0, distanceKm: 0 },
  { id: 'R-9815', client: 'Hassan Ali', driver: '—', from: 'Aéroport YYZ', to: 'Mississauga', city: 'Toronto', vehicle: 'XL', amount: 56.20, status: 'cancelled_admin', startedAt: '13:42', durationMin: 0, distanceKm: 0, cancelReason: 'Chauffeur indisponible — remboursement total' },
  { id: 'R-9814', client: 'Lucas Mercier', driver: 'Sarah Chen', from: 'Université McGill', to: 'Mont-Royal', city: 'Montréal', vehicle: 'Confort', amount: 12.40, status: 'completed', startedAt: '13:18', durationMin: 14, distanceKm: 4.2 },
];

const STATUS_CONFIG = {
  pending: { label: 'En attente', icon: Clock, color: 'bg-secondary/15 text-secondary' },
  accepted: { label: 'Acceptée', icon: CheckCircle2, color: 'bg-primary/15 text-primary' },
  in_progress: { label: 'En cours', icon: Car, color: 'bg-primary/15 text-primary' },
  completed: { label: 'Terminée', icon: CheckCircle2, color: 'bg-muted text-muted-foreground' },
  cancelled: { label: 'Annulée', icon: XCircle, color: 'bg-destructive/15 text-destructive' },
  cancelled_admin: { label: 'Annulée par admin', icon: AlertCircle, color: 'bg-destructive/15 text-destructive' },
};

const CANCEL_REASONS = [
  'Chauffeur indisponible',
  'Demande client (annulation tardive)',
  'Comportement inapproprié du client',
  'Comportement inapproprié du chauffeur',
  'Problème technique de l\'app',
  'Erreur de tarification',
  'Conditions météo extrêmes',
  'Sécurité — incident signalé',
  'Autre (précisez)',
];

const REFUND_OPTIONS = [
  { value: 100, label: 'Remboursement total (100%)' },
  { value: 50, label: 'Remboursement partiel (50%)' },
  { value: 25, label: 'Remboursement partiel (25%)' },
  { value: 0, label: 'Aucun remboursement' },
];

export default function RideManagement() {
  const [rides, setRides] = useState(initialRides);
  const [period, setPeriod] = useState('today');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCity, setFilterCity] = useState('Toutes');
  const [search, setSearch] = useState('');
  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelReason, setCancelReason] = useState('');
  const [refundPct, setRefundPct] = useState(100);
  const [customReason, setCustomReason] = useState('');
  const [success, setSuccess] = useState(null);
  const [detailRide, setDetailRide] = useState(null);

  const filtered = rides.filter(r => {
    if (filterStatus !== 'all' && r.status !== filterStatus) return false;
    if (filterCity !== 'Toutes' && r.city !== filterCity) return false;
    if (search && !`${r.id} ${r.client} ${r.driver} ${r.from} ${r.to}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const stats = {
    total: rides.length,
    inProgress: rides.filter(r => ['accepted', 'in_progress'].includes(r.status)).length,
    completed: rides.filter(r => r.status === 'completed').length,
    cancelled: rides.filter(r => r.status.includes('cancelled')).length,
    revenue: rides.filter(r => r.status === 'completed').reduce((s, r) => s + r.amount, 0),
  };

  const cancelRate = ((stats.cancelled / stats.total) * 100).toFixed(1);

  const submitCancel = () => {
    if (!cancelReason) return;
    const finalReason = cancelReason === 'Autre (précisez)' ? customReason : cancelReason;
    const refundAmount = (cancelTarget.amount * refundPct / 100).toFixed(2);
    setRides(prev => prev.map(r => r.id === cancelTarget.id ? { ...r, status: 'cancelled_admin', cancelReason: `${finalReason} — Remboursement ${refundPct}% ($${refundAmount})` } : r));
    setSuccess({
      rideId: cancelTarget.id,
      reason: finalReason,
      refund: refundAmount,
      pct: refundPct,
    });
    setCancelTarget(null);
    setCancelReason('');
    setCustomReason('');
    setRefundPct(100);
    setTimeout(() => setSuccess(null), 5000);
  };

  return (
    <AdminLayout
      title="Gestion des courses"
      subtitle={`${stats.inProgress} en cours · ${stats.completed} terminées · ${stats.cancelled} annulées · ${cancelRate}% taux d'annulation`}
      action={
        <button data-testid="export-rides" className="flex items-center gap-2 px-4 py-2 rounded-full bg-foreground text-background text-sm font-semibold hover:opacity-90">
          <Download className="w-3.5 h-3.5" /> Export
        </button>
      }
    >
      <div className="grid grid-cols-4 gap-4 mb-6">
        <KPI icon={Car} label="Courses du jour" value={stats.total} sub="+18% vs hier" />
        <KPI icon={Clock} label="En cours" value={stats.inProgress} sub="Live" ok pulse />
        <KPI icon={DollarSign} label="CA du jour" value={`$${stats.revenue.toFixed(2)}`} sub="CAD" />
        <KPI icon={XCircle} label="Taux annulation" value={`${cancelRate}%`} sub={stats.cancelled + ' annulées'} warn={parseFloat(cancelRate) > 5} />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <input
          data-testid="ride-search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="ID course, client, chauffeur, adresse…"
          className="flex-1 min-w-[260px] px-4 py-2.5 rounded-full bg-card border border-border text-sm focus:ring-2 focus:ring-primary transition"
        />
        <select data-testid="filter-period" value={period} onChange={e => setPeriod(e.target.value)} className="px-4 py-2.5 rounded-full bg-card border border-border text-sm font-semibold">
          <option value="today">Aujourd'hui</option>
          <option value="7d">7 derniers jours</option>
          <option value="30d">30 derniers jours</option>
          <option value="all">Tout l'historique</option>
        </select>
        <select data-testid="filter-ride-status" value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="px-4 py-2.5 rounded-full bg-card border border-border text-sm font-semibold">
          <option value="all">Tous statuts</option>
          {Object.entries(STATUS_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
        <select data-testid="filter-ride-city" value={filterCity} onChange={e => setFilterCity(e.target.value)} className="px-4 py-2.5 rounded-full bg-card border border-border text-sm font-semibold">
          {['Toutes', 'Montréal', 'Toronto', 'Vancouver', 'Gatineau'].map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      {/* Success banner */}
      {success && (
        <div data-testid="cancel-success" className="mb-4 p-4 rounded-2xl bg-primary/10 border border-primary/30 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-primary" />
          <div className="flex-1 text-sm">
            <strong>Course {success.rideId} annulée</strong> · Motif : {success.reason} · Remboursement {success.pct}% (${success.refund} CAD) · Notifications envoyées au client et au chauffeur.
          </div>
          <button onClick={() => setSuccess(null)} className="text-muted-foreground"><X className="w-4 h-4" /></button>
        </div>
      )}

      <div className="bg-card border border-border rounded-3xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Chauffeur</th>
              <th className="px-4 py-3">Trajet</th>
              <th className="px-4 py-3">Ville</th>
              <th className="px-4 py-3 text-right">Montant</th>
              <th className="px-4 py-3">Heure</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map(r => {
              const sc = STATUS_CONFIG[r.status];
              const SI = sc.icon;
              const canCancel = ['pending', 'accepted', 'in_progress'].includes(r.status);
              return (
                <tr key={r.id} className="hover:bg-muted/40 transition">
                  <td className="px-4 py-3 font-mono text-xs">{r.id}</td>
                  <td className="px-4 py-3 font-semibold">{r.client}</td>
                  <td className="px-4 py-3 text-muted-foreground">{r.driver}</td>
                  <td className="px-4 py-3 max-w-[200px] truncate"><span className="text-xs text-muted-foreground">{r.from}</span> → <span className="font-semibold">{r.to}</span></td>
                  <td className="px-4 py-3 text-muted-foreground">{r.city}</td>
                  <td className="px-4 py-3 text-right font-display font-bold">${r.amount.toFixed(2)}</td>
                  <td className="px-4 py-3 text-muted-foreground">{r.startedAt}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${sc.color}`}>
                      <SI className="w-3 h-3" /> {sc.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button data-testid={`view-ride-${r.id}`} onClick={() => setDetailRide(r)} className="w-8 h-8 rounded-lg bg-muted hover:bg-foreground hover:text-background flex items-center justify-center transition" title="Détails">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      {canCancel && (
                        <button data-testid={`cancel-ride-${r.id}`} onClick={() => setCancelTarget(r)} className="w-8 h-8 rounded-lg bg-destructive/15 text-destructive hover:bg-destructive hover:text-destructive-foreground flex items-center justify-center transition" title="Annuler la course">
                          <XCircle className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="p-12 text-center text-muted-foreground text-sm">Aucune course ne correspond aux filtres.</div>}
      </div>

      <div className="mt-4 text-xs text-muted-foreground">{filtered.length} course{filtered.length > 1 ? 's' : ''} affichée{filtered.length > 1 ? 's' : ''} · Toute annulation manuelle est journalisée dans l'audit log</div>

      {/* Cancel modal */}
      {cancelTarget && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-8" onClick={() => setCancelTarget(null)}>
          <div className="bg-card border border-border rounded-3xl max-w-lg w-full" onClick={e => e.stopPropagation()} data-testid="cancel-modal">
            <div className="p-6 border-b border-border">
              <div className="w-12 h-12 rounded-2xl bg-destructive/15 text-destructive flex items-center justify-center mb-3">
                <XCircle className="w-6 h-6" />
              </div>
              <div className="font-display font-bold text-2xl">Annuler la course {cancelTarget.id}</div>
              <div className="text-sm text-muted-foreground mt-1">
                {cancelTarget.client} → {cancelTarget.to} · ${cancelTarget.amount.toFixed(2)} CAD
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-1.5 block">Motif (obligatoire)</label>
                <select
                  data-testid="cancel-reason"
                  value={cancelReason}
                  onChange={e => setCancelReason(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-border bg-card text-sm focus:ring-2 focus:ring-primary"
                >
                  <option value="">— Choisir un motif —</option>
                  {CANCEL_REASONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>

              {cancelReason === 'Autre (précisez)' && (
                <div>
                  <textarea
                    data-testid="cancel-custom"
                    value={customReason}
                    onChange={e => setCustomReason(e.target.value)}
                    placeholder="Précisez le motif…"
                    rows={2}
                    className="w-full px-4 py-3 rounded-2xl border border-border bg-card text-sm focus:ring-2 focus:ring-primary resize-none"
                  />
                </div>
              )}

              <div>
                <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-1.5 block">Remboursement</label>
                <div className="grid grid-cols-2 gap-2">
                  {REFUND_OPTIONS.map(o => (
                    <button
                      key={o.value}
                      data-testid={`refund-${o.value}`}
                      onClick={() => setRefundPct(o.value)}
                      className={`px-3 py-3 rounded-2xl border-2 text-sm font-semibold transition text-left ${refundPct === o.value ? 'border-primary bg-primary/5 text-primary' : 'border-border'}`}
                    >
                      {o.label}
                      <div className="text-xs font-mono text-muted-foreground mt-0.5">${(cancelTarget.amount * o.value / 100).toFixed(2)} CAD</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-muted rounded-2xl p-3 text-xs space-y-1 text-muted-foreground">
                <div>📱 Push notification envoyée au <strong className="text-foreground">client</strong></div>
                <div>📱 Push notification envoyée au <strong className="text-foreground">chauffeur</strong></div>
                <div>💳 Remboursement Stripe automatique sous 3-5 jours</div>
                <div>📝 Action enregistrée dans l'audit log (actor: admin@dravo.ca)</div>
              </div>
            </div>

            <div className="p-6 border-t border-border flex gap-2">
              <button data-testid="cancel-modal-back" onClick={() => setCancelTarget(null)} className="flex-1 py-3 rounded-full border border-border font-semibold">Retour</button>
              <button
                data-testid="cancel-modal-confirm"
                onClick={submitCancel}
                disabled={!cancelReason || (cancelReason === 'Autre (précisez)' && !customReason.trim())}
                className="flex-1 py-3 rounded-full bg-destructive text-destructive-foreground font-semibold disabled:opacity-50"
              >
                Confirmer l'annulation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail ride modal */}
      {detailRide && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-8" onClick={() => setDetailRide(null)}>
          <div className="bg-card border border-border rounded-3xl max-w-xl w-full" onClick={e => e.stopPropagation()} data-testid="ride-detail-modal">
            <div className="p-6 border-b border-border">
              <div className="font-mono text-xs text-muted-foreground">{detailRide.id}</div>
              <div className="font-display font-bold text-2xl mt-1">{detailRide.from} → {detailRide.to}</div>
              <div className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-muted">
                {STATUS_CONFIG[detailRide.status]?.label}
              </div>
            </div>
            <div className="p-6 grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Row k="Client" v={detailRide.client} />
                <Row k="Chauffeur" v={detailRide.driver} />
                <Row k="Ville" v={detailRide.city} />
                <Row k="Catégorie" v={detailRide.vehicle} />
              </div>
              <div className="space-y-2">
                <Row k="Heure" v={detailRide.startedAt} />
                <Row k="Distance" v={`${detailRide.distanceKm} km`} />
                <Row k="Durée" v={`${detailRide.durationMin} min`} />
                <Row k="Montant" v={`$${detailRide.amount.toFixed(2)} CAD`} />
              </div>
            </div>
            {detailRide.cancelReason && (
              <div className="mx-6 mb-6 p-4 rounded-2xl bg-destructive/10 text-destructive text-sm">
                <strong>Motif d'annulation :</strong> {detailRide.cancelReason}
              </div>
            )}
            <div className="p-6 border-t border-border flex justify-end">
              <button onClick={() => setDetailRide(null)} className="px-6 py-2 rounded-full bg-foreground text-background text-sm font-semibold">Fermer</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

const KPI = ({ icon: Icon, label, value, sub, ok, warn, pulse }) => (
  <div className="bg-card border border-border rounded-3xl p-5 relative">
    {pulse && <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary animate-pulse" />}
    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-3 ${warn ? 'bg-destructive/15 text-destructive' : ok ? 'bg-primary/15 text-primary' : 'bg-muted'}`}>
      <Icon className="w-5 h-5" />
    </div>
    <div className="font-display font-bold text-3xl tracking-tight">{value}</div>
    <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{label}</div>
    <div className="text-xs text-muted-foreground mt-1">{sub}</div>
  </div>
);

const Row = ({ k, v }) => (
  <div className="flex justify-between text-sm">
    <span className="text-muted-foreground">{k}</span>
    <span className="font-semibold">{v}</span>
  </div>
);
