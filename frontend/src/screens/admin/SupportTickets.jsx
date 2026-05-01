import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { MessageSquare, Clock, CheckCircle2, AlertCircle, Send } from 'lucide-react';

const initialTickets = [
  { id: 'T-4421', user: 'Marie Lefebvre', subject: 'Paiement non reflété', priority: 'high', status: 'open', assignee: 'Sophie L.', time: 'il y a 12 min', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80', messages: [
    { from: 'user', text: 'Bonjour, j\'ai été chargée 42$ mais la course apparaît comme "annulée" dans mon historique.', time: '14:08' },
    { from: 'support', text: 'Bonjour Marie, je vérifie tout de suite avec notre équipe paiements.', time: '14:11' },
  ]},
  { id: 'T-4420', user: 'Pierre Bélanger', subject: 'Chauffeur impoli', priority: 'medium', status: 'in_progress', assignee: 'David K.', time: 'il y a 34 min', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80', messages: [] },
  { id: 'T-4419', user: 'Lucas Mercier', subject: 'Compte chauffeur — documents rejetés', priority: 'low', status: 'open', assignee: 'Annie M.', time: 'il y a 1h', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80', messages: [] },
  { id: 'T-4418', user: 'Sarah Chen', subject: 'Carte refusée à plusieurs reprises', priority: 'medium', status: 'resolved', assignee: 'Sophie L.', time: 'il y a 2h', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80', messages: [] },
  { id: 'T-4417', user: 'Hassan Ali', subject: 'Demande de reçu manquant', priority: 'low', status: 'resolved', assignee: 'David K.', time: 'il y a 3h', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80', messages: [] },
  { id: 'T-4416', user: 'Émilie Roy', subject: 'Bug app · OTP non reçu', priority: 'high', status: 'open', assignee: '—', time: 'il y a 4h', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80', messages: [] },
];

const PRIORITY = { high: 'bg-destructive/15 text-destructive', medium: 'bg-yellow-500/15 text-yellow-700 dark:text-yellow-400', low: 'bg-muted text-muted-foreground' };
const STATUS = { open: 'bg-secondary/15 text-secondary', in_progress: 'bg-primary/15 text-primary', resolved: 'bg-muted text-muted-foreground' };

export default function SupportTickets() {
  const [tickets, setTickets] = useState(initialTickets);
  const [selected, setSelected] = useState(initialTickets[0]);
  const [filter, setFilter] = useState('all');
  const [reply, setReply] = useState('');

  const filtered = tickets.filter(t => filter === 'all' || t.status === filter);

  const sendReply = () => {
    if (!reply.trim() || !selected) return;
    const time = new Date().toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' });
    const updated = { ...selected, messages: [...selected.messages, { from: 'support', text: reply, time }], status: 'in_progress' };
    setTickets(prev => prev.map(t => t.id === selected.id ? updated : t));
    setSelected(updated);
    setReply('');
  };

  const resolve = () => {
    const updated = { ...selected, status: 'resolved' };
    setTickets(prev => prev.map(t => t.id === selected.id ? updated : t));
    setSelected(updated);
  };

  return (
    <AdminLayout title="Tickets support">
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Stat icon={MessageSquare} v={tickets.length} l="Tickets totaux" />
        <Stat icon={AlertCircle} v={tickets.filter(t => t.priority === 'high' && t.status !== 'resolved').length} l="Priorité haute" critical />
        <Stat icon={Clock} v="8 min" l="Temps de réponse moy." />
        <Stat icon={CheckCircle2} v="94%" l="Résolution 24h" />
      </div>

      <div className="grid grid-cols-12 gap-4 h-[calc(100vh-340px)]">
        {/* Tickets list */}
        <div className="col-span-5 bg-card border border-border rounded-3xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-border flex gap-2">
            {['all', 'open', 'in_progress', 'resolved'].map(f => (
              <button key={f} data-testid={`ticket-filter-${f}`} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${filter === f ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'}`}>{f}</button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-border">
            {filtered.map(t => (
              <button
                key={t.id}
                data-testid={`ticket-${t.id}`}
                onClick={() => setSelected(t)}
                className={`w-full p-4 text-left hover:bg-muted/50 transition ${selected?.id === t.id ? 'bg-muted/40' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-semibold text-sm truncate">{t.user}</span>
                      <span className="text-[10px] text-muted-foreground font-mono ml-auto">{t.id}</span>
                    </div>
                    <div className="text-sm text-foreground truncate">{t.subject}</div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${PRIORITY[t.priority]}`}>{t.priority}</span>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${STATUS[t.status]}`}>{t.status}</span>
                      <span className="text-[10px] text-muted-foreground ml-auto">{t.time}</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat */}
        <div className="col-span-7 bg-card border border-border rounded-3xl flex flex-col overflow-hidden">
          {selected ? (
            <>
              <div className="p-4 border-b border-border flex items-center gap-3">
                <img src={selected.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                <div className="flex-1">
                  <div className="font-display font-bold">{selected.user}</div>
                  <div className="text-xs text-muted-foreground">{selected.subject} · {selected.id}</div>
                </div>
                <button data-testid="resolve-ticket" onClick={resolve} disabled={selected.status === 'resolved'} className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-semibold disabled:opacity-50">
                  ✓ Résoudre
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {selected.messages.length === 0 && (
                  <div className="text-center text-muted-foreground text-sm py-12">Pas encore de messages.</div>
                )}
                {selected.messages.map((m, i) => (
                  <div key={i} className={`flex ${m.from === 'support' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl ${m.from === 'support' ? 'bg-primary text-primary-foreground rounded-br-md' : 'bg-muted text-foreground rounded-bl-md'}`}>
                      <div className="text-sm">{m.text}</div>
                      <div className={`text-[10px] mt-1 ${m.from === 'support' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{m.time}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 border-t border-border flex items-center gap-2">
                <input
                  data-testid="ticket-reply"
                  value={reply}
                  onChange={e => setReply(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendReply()}
                  placeholder="Tapez votre réponse…"
                  className="flex-1 px-4 py-2.5 rounded-full bg-muted text-sm focus:ring-2 focus:ring-primary transition"
                />
                <button data-testid="ticket-send" onClick={sendReply} className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-50" disabled={!reply.trim()}>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">Sélectionnez un ticket</div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

const Stat = ({ icon: Icon, v, l, critical }) => (
  <div className="bg-card border border-border rounded-2xl p-4">
    <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${critical ? 'bg-destructive/15 text-destructive' : 'bg-muted'}`}>
      <Icon className="w-4 h-4" />
    </div>
    <div className="font-display font-bold text-2xl">{v}</div>
    <div className="text-xs text-muted-foreground uppercase tracking-wider">{l}</div>
  </div>
);
