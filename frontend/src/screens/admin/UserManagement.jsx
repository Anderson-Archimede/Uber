import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { Users, UserCheck, UserX, Eye, Ban, Edit, Download, Star, MapPin, TrendingUp, X, AlertTriangle, CheckCircle2 } from 'lucide-react';

const initialUsers = [
  { id: 'U-2284', name: 'Alex Lavoie', email: 'alex@gmail.com', phone: '+1 514 555 0123', city: 'Montréal', rides: 142, rating: 4.92, status: 'active', lastLogin: '15 Jan · 14:32', joined: '08 Mars 2024', role: 'passenger', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80' },
  { id: 'U-2283', name: 'Marie Lefebvre', email: 'marie.l@outlook.com', phone: '+1 438 555 0987', city: 'Montréal', rides: 87, rating: 4.78, status: 'active', lastLogin: '15 Jan · 12:08', joined: '14 Juin 2024', role: 'passenger', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
  { id: 'D-8001', name: 'Marc Tremblay', email: 'marc.t@dravo.ca', phone: '+1 514 555 0456', city: 'Montréal', rides: 2847, rating: 4.96, status: 'active', lastLogin: '15 Jan · 14:55', joined: '12 Jan 2024', role: 'driver', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
  { id: 'U-2280', name: 'Pierre Bélanger', email: 'pierre.b@gmail.com', phone: '+1 438 555 0234', city: 'Toronto', rides: 23, rating: 4.50, status: 'suspended', lastLogin: '12 Jan · 09:14', joined: '20 Nov 2025', role: 'passenger', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80' },
  { id: 'U-2278', name: 'Sarah Chen', email: 'sarah.c@gmail.com', phone: '+1 778 555 0666', city: 'Vancouver', rides: 64, rating: 4.85, status: 'active', lastLogin: '14 Jan · 19:32', joined: '03 Sept 2024', role: 'passenger', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80' },
  { id: 'D-8002', name: 'Sophie Cloutier', email: 'sophie.c@dravo.ca', phone: '+1 514 555 0789', city: 'Montréal', rides: 1842, rating: 4.91, status: 'active', lastLogin: '15 Jan · 13:22', joined: '04 Avril 2024', role: 'driver', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
  { id: 'U-2270', name: 'David Kim', email: 'david.k@gmail.com', phone: '+1 416 555 1122', city: 'Toronto', rides: 38, rating: 4.71, status: 'active', lastLogin: '13 Jan · 17:08', joined: '22 Oct 2024', role: 'passenger', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80' },
  { id: 'U-2265', name: 'Émilie Roy', email: 'emilie.r@gmail.com', phone: '+1 819 555 0102', city: 'Gatineau', rides: 5, rating: 3.20, status: 'flagged', lastLogin: '11 Jan · 22:14', joined: '02 Jan 2026', role: 'passenger', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
];

const CITIES = ['Toutes', 'Montréal', 'Toronto', 'Vancouver', 'Gatineau', 'Ottawa'];

export default function UserManagement() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterRole, setFilterRole] = useState('all');
  const [filterCity, setFilterCity] = useState('Toutes');
  const [selected, setSelected] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);

  const filtered = users.filter(u => {
    if (filterStatus !== 'all' && u.status !== filterStatus) return false;
    if (filterRole !== 'all' && u.role !== filterRole) return false;
    if (filterCity !== 'Toutes' && u.city !== filterCity) return false;
    if (search && !`${u.name} ${u.email} ${u.id} ${u.phone}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const toggleStatus = (id) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'suspended' ? 'active' : 'suspended' } : u));
    setConfirmAction(null);
    setSelected(null);
  };

  const exportCSV = () => {
    const csv = ['ID,Nom,Email,Téléphone,Ville,Courses,Note,Statut\n', ...filtered.map(u => `${u.id},"${u.name}",${u.email},${u.phone},${u.city},${u.rides},${u.rating},${u.status}\n`)];
    const blob = new Blob(csv, { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `dravo-users-${Date.now()}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const stats = {
    total: users.length,
    active: users.filter(u => u.status === 'active').length,
    suspended: users.filter(u => u.status === 'suspended').length,
    flagged: users.filter(u => u.status === 'flagged').length,
  };

  return (
    <AdminLayout
      title="Gestion des utilisateurs"
      subtitle={`${stats.total} comptes · ${stats.active} actifs · ${stats.suspended} suspendus · ${stats.flagged} signalés`}
      action={
        <button data-testid="export-users-csv" onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 rounded-full bg-foreground text-background text-sm font-semibold hover:opacity-90">
          <Download className="w-3.5 h-3.5" /> Exporter CSV
        </button>
      }
    >
      <div className="grid grid-cols-4 gap-4 mb-6">
        <KPI icon={Users} label="Utilisateurs totaux" value={stats.total} sub="+24 cette semaine" />
        <KPI icon={UserCheck} label="Actifs" value={stats.active} sub={`${Math.round(stats.active / stats.total * 100)}% du total`} ok />
        <KPI icon={Ban} label="Suspendus" value={stats.suspended} sub="Action manuelle" warn />
        <KPI icon={AlertTriangle} label="Signalés" value={stats.flagged} sub="Note < 3.5 ⚠️" critical />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <input
          data-testid="user-search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher par nom, email, ID, téléphone…"
          className="flex-1 min-w-[260px] px-4 py-2.5 rounded-full bg-card border border-border text-sm focus:ring-2 focus:ring-primary transition"
        />
        <select data-testid="filter-role" value={filterRole} onChange={e => setFilterRole(e.target.value)} className="px-4 py-2.5 rounded-full bg-card border border-border text-sm font-semibold">
          <option value="all">Tous rôles</option>
          <option value="passenger">Passagers</option>
          <option value="driver">Chauffeurs</option>
        </select>
        <select data-testid="filter-status" value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="px-4 py-2.5 rounded-full bg-card border border-border text-sm font-semibold">
          <option value="all">Tous statuts</option>
          <option value="active">Actif</option>
          <option value="suspended">Suspendu</option>
          <option value="flagged">Signalé</option>
        </select>
        <select data-testid="filter-city" value={filterCity} onChange={e => setFilterCity(e.target.value)} className="px-4 py-2.5 rounded-full bg-card border border-border text-sm font-semibold">
          {CITIES.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="bg-card border border-border rounded-3xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-3">Utilisateur</th>
              <th className="px-5 py-3">Rôle</th>
              <th className="px-5 py-3">Ville</th>
              <th className="px-5 py-3 text-right">Courses</th>
              <th className="px-5 py-3 text-center">Note</th>
              <th className="px-5 py-3">Dernière connexion</th>
              <th className="px-5 py-3">Statut</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map(u => (
              <tr key={u.id} className="hover:bg-muted/50 transition">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <img src={u.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <div className="font-semibold">{u.name}</div>
                      <div className="text-xs text-muted-foreground font-mono">{u.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${u.role === 'driver' ? 'bg-secondary/15 text-secondary' : 'bg-muted text-muted-foreground'}`}>{u.role}</span>
                </td>
                <td className="px-5 py-3">
                  <span className="flex items-center gap-1 text-muted-foreground"><MapPin className="w-3 h-3" />{u.city}</span>
                </td>
                <td className="px-5 py-3 text-right font-semibold">{u.rides}</td>
                <td className="px-5 py-3 text-center">
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <Star className={`w-3 h-3 ${u.rating >= 4 ? 'fill-primary text-primary' : 'fill-yellow-500 text-yellow-500'}`} />
                    {u.rating.toFixed(2)}
                  </span>
                </td>
                <td className="px-5 py-3 text-muted-foreground">{u.lastLogin}</td>
                <td className="px-5 py-3">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${
                    u.status === 'active' ? 'bg-primary/15 text-primary' :
                    u.status === 'suspended' ? 'bg-destructive/15 text-destructive' :
                    'bg-yellow-500/15 text-yellow-700 dark:text-yellow-400'
                  }`}>{u.status}</span>
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button data-testid={`view-user-${u.id}`} onClick={() => setSelected(u)} className="w-8 h-8 rounded-lg bg-muted hover:bg-foreground hover:text-background flex items-center justify-center transition" title="Voir détails">
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button data-testid={`edit-user-${u.id}`} className="w-8 h-8 rounded-lg bg-muted hover:bg-secondary hover:text-secondary-foreground flex items-center justify-center transition" title="Modifier">
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      data-testid={`toggle-user-${u.id}`}
                      onClick={() => setConfirmAction(u)}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition ${u.status === 'suspended' ? 'bg-primary/15 text-primary hover:bg-primary hover:text-primary-foreground' : 'bg-destructive/15 text-destructive hover:bg-destructive hover:text-destructive-foreground'}`}
                      title={u.status === 'suspended' ? 'Réactiver' : 'Suspendre'}
                    >
                      {u.status === 'suspended' ? <UserCheck className="w-3.5 h-3.5" /> : <UserX className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="p-12 text-center text-muted-foreground text-sm">Aucun utilisateur ne correspond aux filtres.</div>}
      </div>

      <div className="mt-4 text-xs text-muted-foreground">{filtered.length} résultat{filtered.length > 1 ? 's' : ''} affiché{filtered.length > 1 ? 's' : ''} · Conformité PIPEDA / Loi 25 (export auditable)</div>

      {/* User detail modal */}
      {selected && <UserDetailModal user={selected} onClose={() => setSelected(null)} onToggle={() => setConfirmAction(selected)} />}

      {/* Confirm action modal */}
      {confirmAction && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-8" onClick={() => setConfirmAction(null)}>
          <div className="bg-card border border-border rounded-3xl p-6 max-w-md w-full" onClick={e => e.stopPropagation()} data-testid="confirm-modal">
            <div className={`w-12 h-12 rounded-2xl ${confirmAction.status === 'suspended' ? 'bg-primary/15 text-primary' : 'bg-destructive/15 text-destructive'} flex items-center justify-center mb-4`}>
              {confirmAction.status === 'suspended' ? <UserCheck className="w-6 h-6" /> : <UserX className="w-6 h-6" />}
            </div>
            <h3 className="font-display font-bold text-xl">
              {confirmAction.status === 'suspended' ? 'Réactiver le compte ?' : 'Suspendre le compte ?'}
            </h3>
            <p className="text-sm text-muted-foreground mt-2">
              <strong className="text-foreground">{confirmAction.name}</strong> ({confirmAction.id}) — Cette action sera enregistrée dans l'audit log et un courriel sera envoyé à l'utilisateur.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <button data-testid="confirm-cancel" onClick={() => setConfirmAction(null)} className="py-3 rounded-full border border-border font-semibold">Annuler</button>
              <button
                data-testid="confirm-proceed"
                onClick={() => toggleStatus(confirmAction.id)}
                className={`py-3 rounded-full font-semibold ${confirmAction.status === 'suspended' ? 'bg-primary text-primary-foreground' : 'bg-destructive text-destructive-foreground'}`}
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

const KPI = ({ icon: Icon, label, value, sub, ok, warn, critical }) => (
  <div className="bg-card border border-border rounded-3xl p-5">
    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-3 ${critical ? 'bg-destructive/15 text-destructive' : warn ? 'bg-yellow-500/15 text-yellow-700' : ok ? 'bg-primary/15 text-primary' : 'bg-muted'}`}>
      <Icon className="w-5 h-5" />
    </div>
    <div className="font-display font-bold text-3xl tracking-tight">{value}</div>
    <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{label}</div>
    <div className="text-xs text-muted-foreground mt-1">{sub}</div>
  </div>
);

const UserDetailModal = ({ user, onClose, onToggle }) => (
  <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-8" onClick={onClose}>
    <div className="bg-card border border-border rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()} data-testid="user-detail-modal">
      <div className="p-6 border-b border-border flex items-center gap-4">
        <img src={user.avatar} alt="" className="w-16 h-16 rounded-full object-cover" />
        <div className="flex-1">
          <div className="font-display font-bold text-2xl">{user.name}</div>
          <div className="text-sm text-muted-foreground">{user.id} · {user.role} · Inscrit {user.joined}</div>
        </div>
        <button onClick={onClose} className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><X className="w-4 h-4" /></button>
      </div>

      <div className="p-6 grid grid-cols-2 gap-6">
        <div>
          <div className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-3">Informations</div>
          <Row k="Email" v={user.email} />
          <Row k="Téléphone" v={user.phone} />
          <Row k="Ville" v={user.city} />
          <Row k="Dernière connexion" v={user.lastLogin} />
          <Row k="Statut" v={user.status} />
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-3">Statistiques</div>
          <Row k="Courses totales" v={user.rides} />
          <Row k="Note moyenne" v={`${user.rating} / 5`} />
          <Row k="Argent dépensé" v={`$${(user.rides * 14.20).toFixed(2)} CAD`} />
          <Row k="Taux de complétion" v="98.4%" />
          <Row k="Plaintes" v={user.status === 'flagged' ? 3 : 0} />
        </div>
      </div>

      <div className="p-6 border-t border-border">
        <div className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-3">3 dernières courses</div>
        <div className="space-y-2">
          {[
            { id: 'R-7821', date: '12 Jan', from: 'Plateau', to: 'YUL', amt: 42.50, status: 'completed' },
            { id: 'R-7754', date: '08 Jan', from: 'Vieux-Mtl', to: 'Mile End', amt: 14.80, status: 'completed' },
            { id: 'R-7702', date: '03 Jan', from: 'Westmount', to: 'Centre-Ville', amt: 11.20, status: 'completed' },
          ].map(r => (
            <div key={r.id} className="flex items-center justify-between text-sm py-2 border-b border-border last:border-0">
              <div>
                <span className="font-mono text-xs text-muted-foreground">{r.id}</span>
                <span className="ml-3 font-semibold">{r.from} → {r.to}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground">{r.date}</span>
                <span className="font-display font-bold">${r.amt}</span>
                <CheckCircle2 className="w-4 h-4 text-primary" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 border-t border-border flex gap-2">
        <button data-testid="modal-edit" className="flex-1 py-3 rounded-full border border-border font-semibold">Modifier le profil</button>
        <button data-testid="modal-toggle" onClick={onToggle} className={`flex-1 py-3 rounded-full font-semibold ${user.status === 'suspended' ? 'bg-primary text-primary-foreground' : 'bg-destructive text-destructive-foreground'}`}>
          {user.status === 'suspended' ? 'Réactiver' : 'Suspendre'}
        </button>
      </div>
    </div>
  </div>
);

const Row = ({ k, v }) => (
  <div className="flex justify-between py-1.5 text-sm border-b border-border last:border-0">
    <span className="text-muted-foreground">{k}</span>
    <span className="font-semibold">{v}</span>
  </div>
);
