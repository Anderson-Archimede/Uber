import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, Send, Bot, Headphones, Shield, Home as HomeIcon, ArrowUpRight, Volume2, VolumeX, Sparkles, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { playIncoming, playOutgoing, playEscalate } from '../../utils/sound';

// L1 — IA scripted FAQ. Keywords → response template.
const FAQ_PATTERNS = [
  {
    keys: ['remboursement', 'remboursée', 'rembourser', 'refund', 'argent'],
    answer: 'Je peux traiter une demande de remboursement. La plupart sont remboursés sous 3-5 jours ouvrables. Pouvez-vous me donner le numéro de course (R-####) et la raison ?',
    suggestEscalate: true,
  },
  {
    keys: ['paiement', 'carte', 'facture', 'reçu', 'facturée', 'facturé', 'charge'],
    answer: 'Pour toute question de facturation, je peux retrouver le reçu PDF. Vous le trouverez aussi dans Profil → Historique → Détail. Si un montant vous semble incorrect, je transfère à un agent humain.',
    suggestEscalate: true,
  },
  {
    keys: ['chauffeur', 'driver', 'retard', 'lent', 'tarde', 'arrive pas'],
    answer: 'Je vois votre course en cours. Le chauffeur est suivi en temps réel — si l\'attente dépasse 2 min vs ETA, l\'app vous propose de réassigner gratuitement. Voulez-vous réassigner maintenant ?',
  },
  {
    keys: ['annuler', 'annulation', 'frais', 'pénalité'],
    answer: 'Vous pouvez annuler gratuitement dans les 2 minutes suivant la confirmation. Au-delà, des frais de 3 $ s\'appliquent (politique DRAVO § 4.2). Souhaitez-vous procéder ?',
  },
  {
    keys: ['perdu', 'oublié', 'objet', 'sac', 'téléphone', 'lost'],
    answer: 'Je vais vous aider à retrouver votre objet. Pouvez-vous m\'indiquer la course concernée et une description ? Je notifie le chauffeur immédiatement.',
  },
  {
    keys: ['agression', 'insulte', 'harcèlement', 'incident', 'sécurité', 'plainte', 'harassed', 'unsafe'],
    answer: '⚠️ Je suis désolée de lire cela. Votre sécurité est notre priorité. J\'escalade immédiatement à notre équipe Sécurité (Niveau 3 · Admin) pour traitement prioritaire.',
    forceL3: true,
  },
  {
    keys: ['chauffeur impoli', 'note', 'évaluation', 'rude', 'mal poli'],
    answer: 'Merci de nous le signaler. Toute plainte est documentée dans le dossier du chauffeur. Voulez-vous laisser un commentaire détaillé pour notre équipe Qualité ?',
    suggestEscalate: true,
  },
  {
    keys: ['otp', 'code', 'connexion', 'login', 'mot de passe'],
    answer: 'Pour les soucis de connexion : vérifiez la réception SMS, le délai d\'expiration est de 60s. Si l\'OTP n\'arrive pas, je peux déclencher l\'envoi par email à la place.',
  },
  {
    keys: ['merci', 'thanks', 'thank'],
    answer: 'Avec plaisir 🙌 N\'hésitez pas si vous avez d\'autres questions.',
  },
];

const FALLBACK_ANSWERS = [
  'Je n\'ai pas trouvé de réponse exacte. Pouvez-vous reformuler ou choisir un sujet ci-dessous ? Je peux aussi vous mettre en relation avec un agent humain.',
  'Je ne suis pas certaine de bien comprendre. Pouvez-vous donner plus de détails (numéro de course, date) ? Sinon, je transfère à un humain immédiatement.',
];

const TOPIC_SHORTCUTS = [
  { id: 'refund', label: 'Demander un remboursement', q: 'Je voudrais demander un remboursement' },
  { id: 'driver', label: 'Problème avec un chauffeur', q: 'J\'ai eu un problème avec mon chauffeur' },
  { id: 'lost', label: 'Objet oublié', q: 'J\'ai oublié un objet dans la voiture' },
  { id: 'payment', label: 'Question paiement', q: 'J\'ai une question sur ma facturation' },
  { id: 'cancel', label: 'Annulation / frais', q: 'Comment annuler une course ?' },
];

const HUMAN_REPLIES = [
  'Bonjour, je suis Sophie de l\'équipe DRAVO. Je prends le relais sur votre demande.',
  'J\'ai bien lu l\'historique avec l\'assistant. Je vérifie immédiatement votre dossier.',
  'Voici la procédure habituelle : je traite votre demande sous 24h. Vous recevrez une confirmation par courriel.',
  'Si vous le souhaitez, je peux escalader à notre superviseur.',
];

const ADMIN_REPLIES = [
  'Bonjour, je suis Marc-André, superviseur DRAVO. Je prends en charge personnellement votre dossier.',
  'Votre demande a été marquée prioritaire. Notre équipe Sécurité a été notifiée.',
  'Une compensation a été créditée sur votre compte. Vous verrez le remboursement sous 3 jours ouvrables.',
];

const matchFAQ = (text) => {
  const t = text.toLowerCase();
  for (const f of FAQ_PATTERNS) {
    if (f.keys.some(k => t.includes(k))) return f;
  }
  return null;
};

export default function SupportChat() {
  const navigate = useNavigate();
  const { t } = useApp();
  const [level, setLevel] = useState(1); // 1 = AI, 2 = Human SAV, 3 = Admin
  const [msgs, setMsgs] = useState([
    { id: 1, from: 'system', kind: 'l1', text: 'Niveau 1 · Assistant IA · Réponses instantanées 24/7', time: '14:30' },
    { id: 2, from: 'ai', text: 'Bonjour ! 👋 Je suis l\'assistant IA DRAVO. Je peux résoudre 80% des demandes immédiatement. Que puis-je faire pour vous ?', time: '14:31' },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [showShortcuts, setShowShortcuts] = useState(true);
  const [escalating, setEscalating] = useState(false);
  const endRef = useRef(null);
  const soundRef = useRef(true);
  useEffect(() => { soundRef.current = soundOn; }, [soundOn]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, typing]);

  const now = () => new Date().toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' });

  const pushAI = (text, opts = {}) => {
    setMsgs(m => [...m, { id: Date.now() + Math.random(), from: 'ai', text, time: now(), ...opts }]);
    if (soundRef.current) playIncoming();
  };

  const pushHuman = (text, role) => {
    setMsgs(m => [...m, { id: Date.now() + Math.random(), from: role, text, time: now() }]);
    if (soundRef.current) playIncoming();
  };

  const escalateTo = (newLevel, reason) => {
    if (newLevel === level) return;
    setEscalating(true);
    if (soundRef.current) playEscalate();
    setLevel(newLevel);
    const labels = { 2: 'Niveau 2 · Agent humain SAV', 3: 'Niveau 3 · Superviseur Admin · Priorité haute' };
    setMsgs(m => [...m, {
      id: Date.now(),
      from: 'system',
      kind: `l${newLevel}`,
      text: `Escalade vers ${labels[newLevel]}${reason ? ` · ${reason}` : ''}`,
      time: now(),
    }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setEscalating(false);
      if (newLevel === 2) {
        pushHuman(HUMAN_REPLIES[0], 'human');
      } else if (newLevel === 3) {
        pushHuman(ADMIN_REPLIES[0], 'admin');
      }
    }, 1800);
  };

  const send = (text) => {
    const t = (text ?? input).trim();
    if (!t) return;
    setMsgs(m => [...m, { id: Date.now(), from: 'me', text: t, time: now() }]);
    setInput('');
    setShowShortcuts(false);
    if (soundRef.current) playOutgoing();

    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      if (level === 1) {
        const match = matchFAQ(t);
        if (match) {
          pushAI(match.answer, { suggestEscalate: match.suggestEscalate, forceL3: match.forceL3 });
          if (match.forceL3) {
            setTimeout(() => escalateTo(3, 'Incident sécurité détecté'), 1400);
          }
        } else {
          pushAI(FALLBACK_ANSWERS[Math.floor(Math.random() * FALLBACK_ANSWERS.length)], { suggestEscalate: true });
        }
      } else if (level === 2) {
        pushHuman(HUMAN_REPLIES[Math.floor(Math.random() * (HUMAN_REPLIES.length - 1)) + 1], 'human');
      } else {
        pushHuman(ADMIN_REPLIES[Math.floor(Math.random() * (ADMIN_REPLIES.length - 1)) + 1], 'admin');
      }
    }, 1400);
  };

  const meta = LEVEL_META[level];

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="support-screen">
      {/* Header */}
      <div className="px-4 pt-3 pb-3 border-b border-border flex items-center gap-3">
        <button data-testid="support-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className={`w-11 h-11 rounded-full flex items-center justify-center ${meta.bg}`}>
          <meta.icon className={`w-5 h-5 ${meta.fg}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-display font-bold text-base">{meta.title}</div>
          <div className={`text-xs flex items-center gap-1.5 ${meta.fg}`}>
            <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${meta.dot}`} />
            {meta.subtitle}
          </div>
        </div>
        <button data-testid="support-sound" onClick={() => setSoundOn(s => !s)} className="w-9 h-9 rounded-full bg-muted flex items-center justify-center active:scale-95">
          {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-muted-foreground" />}
        </button>
        <button data-testid="support-home" onClick={() => navigate('/p/home')} className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <HomeIcon className="w-4 h-4" />
        </button>
      </div>

      {/* Level steps indicator */}
      <div className="px-4 py-3 bg-muted/40 border-b border-border">
        <div className="flex items-center justify-between gap-1">
          {[1, 2, 3].map((l, idx) => {
            const m = LEVEL_META[l];
            const reached = level >= l;
            return (
              <React.Fragment key={l}>
                <div className="flex flex-col items-center gap-1 flex-1">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold border-2 transition-all ${
                    reached ? `${m.bg} ${m.fg} ${m.border}` : 'bg-card border-border text-muted-foreground'
                  } ${level === l ? 'ring-2 ring-offset-2 ring-offset-background ' + m.ring : ''}`}>
                    L{l}
                  </div>
                  <div className={`text-[9px] uppercase tracking-wider font-bold text-center leading-tight ${reached ? m.fg : 'text-muted-foreground'}`}>{m.short}</div>
                </div>
                {idx < 2 && <div className={`flex-1 h-0.5 -mt-4 ${level > l ? 'bg-foreground' : 'bg-border'}`} />}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-3 space-y-2.5">
        {msgs.map(m => {
          if (m.from === 'system') {
            const sysMeta = m.kind ? LEVEL_META[parseInt(m.kind.replace('l', ''))] : null;
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center my-3"
              >
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  sysMeta ? `${sysMeta.bg} ${sysMeta.fg}` : 'bg-muted text-muted-foreground'
                }`}>
                  {sysMeta && <sysMeta.icon className="w-3 h-3" />}
                  {m.text}
                </span>
              </motion.div>
            );
          }
          const isMe = m.from === 'me';
          const fromMeta = ROLE_META[m.from] || ROLE_META.ai;
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${isMe ? 'justify-end' : 'justify-start'} gap-2`}
            >
              {!isMe && (
                <div className={`w-8 h-8 rounded-full ${fromMeta.bg} ${fromMeta.fg} flex items-center justify-center shrink-0 mt-0.5`}>
                  <fromMeta.icon className="w-3.5 h-3.5" />
                </div>
              )}
              <div className={`max-w-[75%] flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                {!isMe && <div className={`text-[10px] font-bold uppercase tracking-wider mb-0.5 ${fromMeta.fg}`}>{fromMeta.label}</div>}
                <div className={`px-4 py-2.5 rounded-2xl ${isMe ? 'bg-primary text-primary-foreground rounded-br-md' : `${fromMeta.bubble} rounded-bl-md`}`}>
                  <div className="text-sm leading-relaxed whitespace-pre-line">{m.text}</div>
                </div>
                {m.suggestEscalate && level === 1 && (
                  <button
                    data-testid="ai-escalate-l2"
                    onClick={() => escalateTo(2, 'Demande client')}
                    className="mt-1.5 text-[11px] font-semibold text-secondary hover:underline flex items-center gap-1"
                  >
                    <ArrowUpRight className="w-3 h-3" /> Parler à un agent humain
                  </button>
                )}
                <div className="text-[10px] mt-1 text-muted-foreground px-1">{m.time}</div>
              </div>
            </motion.div>
          );
        })}
        {typing && (
          <div className="flex justify-start gap-2">
            <div className={`w-8 h-8 rounded-full ${meta.bg} ${meta.fg} flex items-center justify-center shrink-0`}>
              <meta.icon className="w-3.5 h-3.5" />
            </div>
            <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-md flex gap-1">
              {[0, 1, 2].map(i => (
                <motion.span key={i} animate={{ y: [0, -4, 0] }} transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }} className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
              ))}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Topic shortcuts (L1) */}
      <AnimatePresence>
        {showShortcuts && level === 1 && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="px-3 pb-2">
            <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mb-1.5 px-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Sujets fréquents
            </div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {TOPIC_SHORTCUTS.map(s => (
                <button
                  key={s.id}
                  data-testid={`topic-${s.id}`}
                  onClick={() => send(s.q)}
                  className="shrink-0 px-3 py-1.5 rounded-full bg-card border border-border text-xs font-medium hover:border-primary transition active:scale-95"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Escalation actions */}
      <AnimatePresence>
        {!escalating && level < 3 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-4 pb-2 flex gap-2">
            {level === 1 && (
              <button
                data-testid="escalate-l2"
                onClick={() => escalateTo(2, 'Demande client')}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-secondary/10 text-secondary border border-secondary/30 text-xs font-bold uppercase tracking-wider hover:bg-secondary hover:text-secondary-foreground transition active:scale-95"
              >
                <Headphones className="w-3.5 h-3.5" /> Agent humain (L2)
              </button>
            )}
            {level <= 2 && (
              <button
                data-testid="escalate-l3"
                onClick={() => escalateTo(3, 'Cas critique')}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-destructive/10 text-destructive border border-destructive/30 text-xs font-bold uppercase tracking-wider hover:bg-destructive hover:text-destructive-foreground transition active:scale-95"
              >
                <AlertTriangle className="w-3.5 h-3.5" /> Superviseur (L3)
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input */}
      <div className="px-3 py-3 border-t border-border bg-background flex items-center gap-2">
        <input
          data-testid="support-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder={t('type_message')}
          className="flex-1 bg-muted rounded-full px-4 py-3 text-sm focus:ring-2 focus:ring-primary transition"
        />
        <button data-testid="support-send" onClick={() => send()} disabled={!input.trim()} className="w-11 h-11 rounded-full bg-primary text-primary-foreground flex items-center justify-center active:scale-95 disabled:opacity-50">
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

const LEVEL_META = {
  1: { title: 'Assistant IA DRAVO', subtitle: 'En ligne · Réponses instantanées', short: 'IA', icon: Bot, bg: 'bg-primary/15', fg: 'text-primary', border: 'border-primary/40', ring: 'ring-primary', dot: 'bg-primary' },
  2: { title: 'Sophie · Agent SAV', subtitle: 'Niveau 2 · Humain · Priorité moy.', short: 'Humain', icon: Headphones, bg: 'bg-secondary/15', fg: 'text-secondary', border: 'border-secondary/40', ring: 'ring-secondary', dot: 'bg-secondary' },
  3: { title: 'Marc-André · Superviseur', subtitle: 'Niveau 3 · Admin · Prioritaire', short: 'Admin', icon: Shield, bg: 'bg-destructive/15', fg: 'text-destructive', border: 'border-destructive/40', ring: 'ring-destructive', dot: 'bg-destructive' },
};

const ROLE_META = {
  ai: { label: 'IA · L1', icon: Bot, bg: 'bg-primary/15', fg: 'text-primary', bubble: 'bg-muted text-foreground' },
  human: { label: 'Sophie · L2', icon: Headphones, bg: 'bg-secondary/15', fg: 'text-secondary', bubble: 'bg-secondary/10 text-foreground border border-secondary/20' },
  admin: { label: 'Superviseur · L3', icon: Shield, bg: 'bg-destructive/15', fg: 'text-destructive', bubble: 'bg-destructive/5 text-foreground border border-destructive/20' },
};
