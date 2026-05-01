import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AdminLayout } from '../../components/AdminLayout';
import { Check, X, Eye, FileText } from 'lucide-react';

export default function DriverValidation() {
  const { pendingDrivers, approveDriver, rejectDriver } = useApp();
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = pendingDrivers.filter(d => filter === 'all' || d.status === filter);

  return (
    <AdminLayout title="Validation chauffeurs">
      <div className="flex gap-2 mb-4">
        {[
          { id: 'all', label: 'Tous' },
          { id: 'pending', label: 'En attente' },
          { id: 'approved', label: 'Approuvés' },
          { id: 'rejected', label: 'Rejetés' },
        ].map(f => (
          <button
            key={f.id}
            data-testid={`driver-filter-${f.id}`}
            onClick={() => setFilter(f.id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition ${filter === f.id ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'}`}
          >
            {f.label} ({filter === 'all' ? pendingDrivers.length : pendingDrivers.filter(d => d.status === f.id).length})
          </button>
        ))}
      </div>

      <div className="bg-card border border-border rounded-3xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted">
            <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-3">Chauffeur</th>
              <th className="px-5 py-3">ID</th>
              <th className="px-5 py-3">Ville</th>
              <th className="px-5 py-3">Soumis</th>
              <th className="px-5 py-3">Documents</th>
              <th className="px-5 py-3">Statut</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map(d => (
              <tr key={d.id} className="hover:bg-muted/50 transition">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img src={d.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
                    <span className="font-semibold">{d.name}</span>
                  </div>
                </td>
                <td className="px-5 py-4 text-sm font-mono text-muted-foreground">{d.id}</td>
                <td className="px-5 py-4 text-sm">{d.city}</td>
                <td className="px-5 py-4 text-sm text-muted-foreground">{d.submitted}</td>
                <td className="px-5 py-4">
                  <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-muted rounded-full text-xs font-semibold">
                    <FileText className="w-3 h-3" /> {d.docs}/5
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${
                    d.status === 'approved' ? 'bg-primary/15 text-primary' :
                    d.status === 'rejected' ? 'bg-destructive/15 text-destructive' : 'bg-secondary/15 text-secondary'
                  }`}>{d.status}</span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <button data-testid={`view-${d.id}`} onClick={() => setSelected(d)} className="w-8 h-8 rounded-lg bg-muted hover:bg-foreground hover:text-background flex items-center justify-center transition">
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    {d.status === 'pending' && (
                      <>
                        <button data-testid={`approve-${d.id}`} onClick={() => approveDriver(d.id)} className="w-8 h-8 rounded-lg bg-primary/15 text-primary hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition">
                          <Check className="w-4 h-4" strokeWidth={3} />
                        </button>
                        <button data-testid={`reject-${d.id}`} onClick={() => rejectDriver(d.id)} className="w-8 h-8 rounded-lg bg-destructive/15 text-destructive hover:bg-destructive hover:text-destructive-foreground flex items-center justify-center transition">
                          <X className="w-4 h-4" strokeWidth={3} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="p-12 text-center text-muted-foreground text-sm">Aucun chauffeur dans cette catégorie.</div>
        )}
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-8" onClick={() => setSelected(null)}>
          <div className="bg-card border border-border rounded-3xl p-8 max-w-md w-full" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-4">
              <img src={selected.avatar} alt="" className="w-16 h-16 rounded-full object-cover" />
              <div>
                <div className="font-display font-bold text-2xl">{selected.name}</div>
                <div className="text-sm text-muted-foreground">{selected.id} · {selected.city}</div>
              </div>
            </div>
            <div className="mt-5 space-y-2">
              {['Permis de conduire', 'Assurance', 'Immatriculation', 'Antécédents', 'Photo'].map((doc, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm">{doc}</span>
                  <span className={`text-[10px] uppercase font-bold ${i < selected.docs ? 'text-primary' : 'text-muted-foreground'}`}>{i < selected.docs ? '✓ Vérifié' : 'Manquant'}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <button data-testid="modal-reject" onClick={() => { rejectDriver(selected.id); setSelected(null); }} className="py-3 rounded-full border border-destructive text-destructive font-semibold">Rejeter</button>
              <button data-testid="modal-approve" onClick={() => { approveDriver(selected.id); setSelected(null); }} className="py-3 rounded-full bg-primary text-primary-foreground font-semibold">Approuver</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
