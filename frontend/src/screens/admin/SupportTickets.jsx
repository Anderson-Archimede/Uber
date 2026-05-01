import React, { useState, useEffect, useRef } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { MessageSquare, Clock, CheckCircle2, AlertCircle, Send, Bot, Headphones, Shield, ArrowUpRight, Volume2, VolumeX, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { playIncoming, playOutgoing, playEscalate, playUrgent } from '../../utils/sound';

const initialTickets = [
  {
    id: 'T-4421', user: 'Marie Lefebvre', subject: 'Paiement non reflété', priority: 'high', status: 'open', level: 2, assignee: 'Sophie L.',
    time: 'il y a 12 min', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    messages: [
      { from: 'ai', text: 'Bonjour Marie, je détecte un paiement de 42$ sur la course R-7821 mais marquée annulée. J\'escalade à un agent humain.', time: '14:08' },
      { from: 'user', text: 'Bonjour, j\'ai été chargée 42$ mais la course apparaît comme "annulée" dans mon historique.', time: '14:09' },
      { from: 'human', text: 'Bonjour Marie, je suis Sophie de l\'équipe DRAVO. Je vérifie tout de suite avec notre équipe paiements.', time: '14:11' },
    ],
  },
  {
    id: 'T-4423', user: 'Karim Belkacem', subject: 'Incident sécurité — chauffeur agressif', priority: 'critical', status: 'open', level: 3, assignee: '— en attente —',
    time: 'il y a 4 min', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80',
    messages: [
      { from: 'ai', text: 'Incident sécurité détecté → escalade automatique L3.', time: '14:30' },
      { from: 'user', text: 'Le chauffeur s\'est mis à crier après moi quand j\'ai demandé de baisser la musique.', time: '14:30' },
      { from: 'system', text: 'Escalade niveau 3 · Superviseur requis.', time: '14:31' },
    ],
  },
  {
    id: 'T-4420', user: 'Pierre Bélanger', subject: 'Chauffeur impoli', priority: 'medium', status: 'in_progress', level: 2, assignee: 'David K.',
    time: 'il y a 34 min', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    messages: [
      { from: 'user', text: 'Le chauffeur a fait des remarques désobligeantes pendant la course.', time: '13:45' },
      { from: 'human', text: 'Merci de nous avoir signalé cela Pierre. J\'ai consigné l\'incident dans le dossier du chauffeur.', time: '13:48' },
    ],
  },
  {
    id: 'T-4419', user: 'Lucas Mercier', subject: 'Documents chauffeur rejetés', priority: 'low', status: 'open', level: 1, assignee: 'IA',
    time: 'il y a 1h', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    messages: [
      { from: 'user', text: 'Pourquoi mes documents ont été rejetés ?', time: '13:15' },
      { from: 'ai', text: 'Bonjour Lucas, vos documents nécessitent une mise à jour : le permis doit être lisible (photo nette, recto-verso). Vous pouvez les re-soumettre depuis Profil → Documents.', time: '13:15' },
    ],
  },
  {
    id: 'T-4418', user: 'Sarah Chen', subject: 'Carte refusée à plusieurs reprises', priority: 'medium', status: 'resolved', level: 2, assignee: 'Sophie L.',
    time: 'il y a 2h', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
    messages: [],
  },
  {
    id: 'T-4417', user: 'Hassan Ali', subject: 'Demande de reçu manquant', priority: 'low', status: 'resolved', level: 1, assignee: 'IA',
    time: 'il y a 3h', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80',
    messages: [],
  },
  {
    id: 'T-4416', user: 'Émilie Roy', subject: 'Bug app · OTP non reçu', priority: 'high', status: 'open', level: 1, assignee: 'IA',
    time: 'il y a 4h', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    messages: [],
  },
];

const PRIORITY = {
  critical: 'bg-destructive text-destructive-foreground',
  high: 'bg-destructive/15 text-destructive',
  medium: 'bg-yellow-500/15 text-yellow-700 dark:text-yellow-400',
  low: 'bg-muted text-muted-foreground',
};
const STATUS = { open: 'bg-secondary/15 text-secondary', in_progress: 'bg-primary/15 text-primary', resolved: 'bg-muted text-muted-foreground' };

const LEVEL_META = {
  1: { label: 'L1', short: 'IA', icon: Bot, bg: 'bg-primary/15', fg: 'text-primary', border: 'border-primary/30' },
  2: { label: 'L2', short: 'Humain', icon: Headphones, bg: 'bg-secondary/15', fg: 'text-secondary', border: 'border-secondary/30' },
  3: { label: 'L3', short: 'Admin', icon: Shield, bg: 'bg-destructive/15', fg: 'text-destructive', border: 'border-destructive/30' },
};

export default function SupportTickets() {
  const [tickets, setTickets] = useState(initialTickets);
  const [selected, setSelected] = useState(initialTickets[0]);
  const [filter, setFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [reply, setReply] = useState('');
  const [soundOn, setSoundOn] = useState(true);
  const soundRef = useRef(true);
  useEffect(() => { soundRef.current = soundOn; }, [soundOn]);

  // Simulate a new urgent ticket arriving every 90s for demo
  useEffect(() => {
    const id = setTimeout(() => {
      const newTicket = {
        id: `T-${4424 + Math.floor(Math.random() * 50)}`,
        user: 'Anonymous · YUL',
        subject: 'Demande rapide · arrivée à l\'aéroport',
        priority: 'medium', status: 'open', level: 1, assignee: 'IA',
        time: 'à l\'instant',
        avatar: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=200&q=80',
        messages: [{ from: 'user', text: 'Mon chauffeur ne trouve pas le terminal 3.', time: 'à l\'instant' }],
      };
      setTickets(prev => [newTicket, ...prev]);
      if (soundRef.current) playUrgent();
    }, 90000);
    return () => clearTimeout(id);
  }, []);

  const filtered = tickets.filter(t =>
    (filter === 'all' || t.status === filter) &&
    (levelFilter === 'all' || t.level === parseInt(levelFilter))
  );

  // Sort: critical first, L3 first, then by status (open before resolved)
  const sorted = [...filtered].sort((a, b) => {
    const pri = { critical: 0, high: 1, medium: 2, low: 3 };
    if (pri[a.priority] !== pri[b.priority]) return pri[a.priority] - pri[b.priority];
    if (b.level !== a.level) return b.level - a.level;
    return 0;
  });

  const sendReply = () => {
    if (!reply.trim() || !selected) return;
    const time = new Date().toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' });
    const role = selected.level === 3 ? 'admin' : 'human';
    const updated = {
      ...selected,
      messages: [...selected.messages, { from: role, text: reply, time }],
      status: 'in_progress',
      assignee: selected.assignee === '— en attente —' ? 'Vous' : selected.assignee,
    };
    setTickets(prev => prev.map(t => t.id === selected.id ? updated : t));
    setSelected(updated);
    setReply('');
    if (soundRef.current) playOutgoing();
    // Simulate user reply
    setTimeout(() => {
      const userReplies = ['Merci beaucoup !', 'D\'accord, j\'attends.', 'Parfait, je vous donne plus de détails…'];
      const r = userReplies[Math.floor(Math.random() * userReplies.length)];
      const ut = new Date().toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' });
      setTickets(prev => prev.map(t => t.id === selected.id ? { ...t, messages: [...updated.messages, { from: 'user', text: r, time: ut }] } : t));
      setSelected(s => s && s.id === selected.id ? { ...s, messages: [...updated.messages, { from: 'user', text: r, time: ut }] } : s);
      if (soundRef.current) playIncoming();
    }, 2200);
  };

  const takeOver = () => {
    if (!selected) return;
    const updated = { ...selected, assignee: 'Vous (Admin)', status: 'in_progress' };
    setTickets(prev => prev.map(t => t.id === selected.id ? updated : t));
    setSelected(updated);
    if (soundRef.current) playEscalate();
  };

  const escalate = () => {
    if (!selected || selected.level >= 3) return;
    const newLevel = selected.level + 1;
    const time = new Date().toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' });
    const newPriority = newLevel === 3 ? 'critical' : selected.priority === 'low' ? 'medium' : selected.priority;
    const updated = {
      ...selected,
      level: newLevel,
      priority: newPriority,
      assignee: newLevel === 3 ? '— en attente —' : selected.assignee,
      messages: [...selected.messages, { from: 'system', text: `Escalade vers Niveau ${newLevel} · ${LEVEL_META[newLevel].short}`, time }],
    };
    setTickets(prev => prev.map(t => t.id === selected.id ? updated : t));
    setSelected(updated);
    if (soundRef.current) playEscalate();
  };

  const resolve = () => {
    if (!selected) return;
    const updated = { ...selected, status: 'resolved' };
    setTickets(prev => prev.map(t => t.id === selected.id ? updated : t));
    setSelected(updated);
  };

  const counts = {
    l1: tickets.filter(t => t.level === 1 && t.status !== 'resolved').length,
    l2: tickets.filter(t => t.level === 2 && t.status !== 'resolved').length,
    l3: tickets.filter(t => t.level === 3 && t.status !== 'resolved').length,
    critical: tickets.filter(t => t.priority === 'critical' && t.status !== 'resolved').length,
  };

  return (
    <AdminLayout title="Tickets support · Multi-niveaux">
      {/* KPIs */}
      <div className="grid grid-cols-6 gap-3 mb-5">
        <KPI icon={MessageSquare} v={tickets.length} l="Tickets totaux" />
        <KPI icon={Bot} v={counts.l1} l="L1 · IA actifs" tone="primary" />
        <KPI icon={Headphones} v={counts.l2} l="L2 · Humains" tone="secondary" />
        <KPI icon={Shield} v={counts.l3} l="L3 · Admin" tone="destructive" critical={counts.l3 > 0} />
        <KPI icon={Clock} v="8 min" l="Temps de réponse" />
        <KPI icon={CheckCircle2} v="94%" l="Résolution 24h" />
      </div>

      {/* Sound toggle */}
      <div className="flex items-center gap-2 mb-3 text-xs">
        <button data-testid="admin-sound-toggle" onClick={() => setSoundOn(s => !s)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card border border-border font-semibold hover:border-primary transition">
          {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5 text-muted-foreground" />}
          {soundOn ? 'Sons activés' : 'Sons coupés'}
        </button>
        <div className="text-muted-foreground">·</div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Zap className="w-3.5 h-3.5 text-secondary" /> Nouveaux tickets en temps réel
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 h-[calc(100vh-380px)]">
        {/* List */}
        <div className="col-span-5 bg-card border border-border rounded-3xl flex flex-col overflow-hidden">
          <div className="p-3 border-b border-border space-y-2">
            <div className="flex gap-1.5 flex-wrap">
              {['all', 'open', 'in_progress', 'resolved'].map(f => (
                <button key={f} data-testid={`ticket-filter-${f}`} onClick={() => setFilter(f)} className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition ${filter === f ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'}`}>{f.replace('_', ' ')}</button>
              ))}
            </div>
            <div className="flex gap-1.5">
              {['all', '1', '2', '3'].map(l => (
                <button key={l} data-testid={`level-filter-${l}`} onClick={() => setLevelFilter(l)} className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition flex items-center gap-1 ${
                  levelFilter === l ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'
                }`}>
                  {l !== 'all' && React.createElement(LEVEL_META[parseInt(l)].icon, { className: 'w-3 h-3' })}
                  {l === 'all' ? 'Tous niveaux' : `L${l}`}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-border">
            {sorted.map(t => {
              const lm = LEVEL_META[t.level];
              return (
                <button
                  key={t.id}
                  data-testid={`ticket-${t.id}`}
                  onClick={() => setSelected(t)}
                  className={`w-full p-3 text-left hover:bg-muted/50 transition ${selected?.id === t.id ? 'bg-muted/40' : ''} ${t.priority === 'critical' ? 'border-l-4 border-destructive' : ''}`}
                >
                  <div className="flex items-start gap-3">
                    <img src={t.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-semibold text-sm truncate">{t.user}</span>
                        <span className="text-[10px] text-muted-foreground font-mono ml-auto shrink-0">{t.id}</span>
                      </div>
                      <div className="text-sm text-foreground truncate">{t.subject}</div>
                      <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                        <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${PRIORITY[t.priority]}`}>{t.priority === 'critical' ? '🚨 critique' : t.priority}</span>
                        <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${STATUS[t.status]}`}>{t.status}</span>
                        <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded inline-flex items-center gap-1 ${lm.bg} ${lm.fg}`}>
                          <lm.icon className="w-2.5 h-2.5" /> {lm.label}
                        </span>
                        <span className="text-[10px] text-muted-foreground ml-auto">{t.time}</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
            {sorted.length === 0 && (
              <div className="text-center text-muted-foreground text-sm py-12">Aucun ticket pour ce filtre.</div>
            )}
          </div>
        </div>

        {/* Chat */}
        <div className="col-span-7 bg-card border border-border rounded-3xl flex flex-col overflow-hidden">
          {selected ? (
            <>
              <div className="p-4 border-b border-border flex items-center gap-3">
                <img src={selected.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold truncate">{selected.user}</span>
                    {React.createElement(LEVEL_META[selected.level].icon, { className: `w-3.5 h-3.5 ${LEVEL_META[selected.level].fg}` })}
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${LEVEL_META[selected.level].bg} ${LEVEL_META[selected.level].fg}`}>{LEVEL_META[selected.level].label}</span>
                  </div>
                  <div className="text-xs text-muted-foreground truncate">{selected.subject} · {selected.id} · Assigné: {selected.assignee}</div>
                </div>
                {selected.assignee === '— en attente —' && (
                  <button data-testid="takeover-ticket" onClick={takeOver} className="px-3 py-2 rounded-full bg-destructive text-destructive-foreground text-xs font-bold uppercase tracking-wider active:scale-95 sos-glow">
                    Prendre en charge
                  </button>
                )}
                {selected.level < 3 && (
                  <button data-testid="escalate-ticket" onClick={escalate} className="px-3 py-2 rounded-full bg-secondary/15 text-secondary border border-secondary/30 text-xs font-bold uppercase tracking-wider hover:bg-secondary hover:text-secondary-foreground transition active:scale-95 inline-flex items-center gap-1">
                    <ArrowUpRight className="w-3 h-3" /> Escalader L{selected.level + 1}
                  </button>
                )}
                <button data-testid="resolve-ticket" onClick={resolve} disabled={selected.status === 'resolved'} className="px-3 py-2 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider disabled:opacity-50 active:scale-95">
                  ✓ Résoudre
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {selected.messages.length === 0 && (
                  <div className="text-center text-muted-foreground text-sm py-12">Pas encore de messages.</div>
                )}
                <AnimatePresence initial={false}>
                  {selected.messages.map((m, i) => {
                    if (m.from === 'system') {
                      return (
                        <div key={i} className="text-center my-2">
                          <span className="inline-block px-3 py-1 rounded-full bg-muted text-muted-foreground text-[10px] font-bold uppercase tracking-wider">{m.text}</span>
                        </div>
                      );
                    }
                    const isStaff = m.from === 'human' || m.from === 'admin' || m.from === 'ai';
                    const meta = m.from === 'ai' ? LEVEL_META[1] : m.from === 'human' ? LEVEL_META[2] : m.from === 'admin' ? LEVEL_META[3] : null;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${isStaff ? 'justify-end' : 'justify-start'} gap-2`}
                      >
                        {!isStaff && <img src={selected.avatar} alt="" className="w-7 h-7 rounded-full object-cover shrink-0 mt-0.5" />}
                        <div className={`max-w-[70%] ${isStaff ? 'items-end' : 'items-start'} flex flex-col`}>
                          {isStaff && meta && <div className={`text-[9px] font-bold uppercase tracking-wider mb-0.5 ${meta.fg}`}>{meta.short}</div>}
                          <div className={`px-4 py-2.5 rounded-2xl ${
                            isStaff
                              ? (m.from === 'admin' ? 'bg-destructive text-destructive-foreground rounded-br-md'
                                : m.from === 'human' ? 'bg-secondary text-secondary-foreground rounded-br-md'
                                : 'bg-primary text-primary-foreground rounded-br-md')
                              : 'bg-muted text-foreground rounded-bl-md'
                          }`}>
                            <div className="text-sm leading-relaxed">{m.text}</div>
                          </div>
                          <div className="text-[10px] mt-1 text-muted-foreground px-1">{m.time}</div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              <div className="p-3 border-t border-border flex items-center gap-2">
                <input
                  data-testid="ticket-reply"
                  value={reply}
                  onChange={e => setReply(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendReply()}
                  placeholder={`Répondre en tant que ${selected.level === 3 ? 'Superviseur (L3)' : 'Agent SAV (L2)'}…`}
                  disabled={selected.status === 'resolved'}
                  className="flex-1 px-4 py-2.5 rounded-full bg-muted text-sm focus:ring-2 focus:ring-primary transition disabled:opacity-50"
                />
                <button data-testid="ticket-send" onClick={sendReply} className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-50 active:scale-95" disabled={!reply.trim() || selected.status === 'resolved'}>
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

const KPI = ({ icon: Icon, v, l, tone, critical }) => {
  const toneCls = tone === 'primary' ? 'bg-primary/15 text-primary'
    : tone === 'secondary' ? 'bg-secondary/15 text-secondary'
    : tone === 'destructive' ? 'bg-destructive/15 text-destructive'
    : 'bg-muted text-foreground';
  return (
    <div className={`bg-card border border-border rounded-2xl p-3 ${critical ? 'ring-2 ring-destructive/40' : ''}`}>
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-1.5 ${toneCls}`}>
        <Icon className="w-4 h-4" />
      </div>
      <div className="font-display font-bold text-xl">{v}</div>
      <div className="text-[10px] text-muted-foreground uppercase tracking-wider">{l}</div>
    </div>
  );
};
