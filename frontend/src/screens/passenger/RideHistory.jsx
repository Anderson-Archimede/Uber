import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { TabBar } from '../../components/TabBar';
import { ChevronRight, Clock, CheckCircle2, XCircle } from 'lucide-react';

export default function RideHistory() {
  const navigate = useNavigate();
  const { rideHistory, t } = useApp();
  const [filter, setFilter] = useState('all');

  const filtered = rideHistory.filter(r => filter === 'all' || r.status === filter);

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="history-screen">
      <div className="px-5 pt-3 pb-3">
        <h1 className="font-display font-bold text-3xl">{t('your_rides')}</h1>
        <div className="flex gap-2 mt-3">
          {[
            { id: 'all', label: 'Toutes' },
            { id: 'completed', label: 'Terminées' },
            { id: 'cancelled', label: 'Annulées' },
          ].map(f => (
            <button
              key={f.id}
              data-testid={`filter-${f.id}`}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${filter === f.id ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-24">
        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <Clock className="w-10 h-10 mx-auto mb-3 opacity-50" />
            <div className="text-sm">{t('no_rides')}</div>
          </div>
        )}
        <div className="space-y-3">
          {filtered.map(r => (
            <button
              key={r.id}
              data-testid={`ride-${r.id}`}
              onClick={() => navigate(`/p/history/${r.id}`)}
              className="w-full bg-card border border-border rounded-2xl p-4 hover:border-primary transition text-left"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{r.date} · {r.id}</div>
                {r.status === 'completed' ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-primary">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Terminée
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-semibold text-destructive">
                    <XCircle className="w-3.5 h-3.5" /> Annulée
                  </span>
                )}
              </div>

              <div className="flex items-start gap-3">
                <div className="flex flex-col items-center pt-1">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="w-px h-6 bg-border my-1" />
                  <span className="w-2 h-2 bg-secondary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold truncate">{r.from}</div>
                  <div className="text-sm text-muted-foreground truncate mt-3">{r.to}</div>
                </div>
                <div className="text-right">
                  <div className="font-display font-bold text-lg">${r.price.toFixed(2)}</div>
                  <div className="text-xs text-muted-foreground">{r.vehicle}</div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground self-center" />
              </div>
            </button>
          ))}
        </div>
      </div>

      <TabBar />
    </div>
  );
}
