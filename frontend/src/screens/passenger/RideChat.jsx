import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Send, MapPin, Phone, Check, CheckCheck, Camera, Volume2, VolumeX, Shield } from 'lucide-react';
import { playIncoming, playOutgoing } from '../../utils/sound';

const QUICK_REPLIES_PASSENGER = [
  'Je suis prêt, à tout de suite!',
  'Je descends dans 1 min',
  'Je suis devant l\'entrée principale',
  'Pouvez-vous m\'attendre 2 min ?',
  'Quelle est votre voiture ?',
  'Merci!',
];

const QUICK_REPLIES_DRIVER = [
  'J\'arrive dans 2 minutes',
  'Je suis arrivé, je vous attends',
  'Où êtes-vous exactement ?',
  'Difficulté à trouver l\'adresse',
  'Tesla blanche · plaque ABC 123',
  'Bonne journée!',
];

const DRIVER_AUTO_REPLIES = [
  'Bien reçu, merci!',
  'OK, à tout de suite!',
  'D\'accord, je suis presque là.',
  'Parfait, je vous vois dans 1 min.',
];
const PASSENGER_AUTO_REPLIES = [
  'Super, merci pour l\'info!',
  'OK, je descends!',
  'Parfait, je vous attends.',
  'D\'accord, prenez votre temps.',
];

export default function RideChat() {
  const navigate = useNavigate();
  const location = useLocation();
  const { driver, user } = useApp();

  // Detect role from URL: /d/chat = chauffeur view ; otherwise passenger
  const isDriver = location.pathname.startsWith('/d');
  const myName = isDriver ? driver.name : (user.firstName ? `${user.firstName}` : 'Vous');
  const otherName = isDriver ? 'Alex Lavoie' : driver.name;
  const otherAvatar = isDriver
    ? 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80'
    : driver.avatar;
  const otherSubtitle = isDriver ? 'Passager · Plateau-Mont-Royal' : `En route · ETA ${driver.eta} min`;
  const quickReplies = isDriver ? QUICK_REPLIES_DRIVER : QUICK_REPLIES_PASSENGER;
  const autoReplies = isDriver ? PASSENGER_AUTO_REPLIES : DRIVER_AUTO_REPLIES;
  const otherFromKey = isDriver ? 'passenger' : 'driver';
  const myFromKey = 'me';

  const initialMessages = isDriver
    ? [
        { id: 1, from: 'system', text: 'Course acceptée · chat ouvert avec le passager.', time: '14:32' },
        { id: 2, from: 'passenger', text: 'Bonjour! Je suis devant le 1245 av. du Parc 🙏', time: '14:33', read: true },
      ]
    : [
        { id: 1, from: 'system', text: `Course acceptée par ${driver.name.split(' ')[0]} · chat ouvert pour la durée du trajet.`, time: '14:32' },
        { id: 2, from: 'driver', text: 'Bonjour! J\'arrive dans 4 minutes 🚗', time: '14:33', read: true },
      ];

  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [showQuick, setShowQuick] = useState(true);
  const [typing, setTyping] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const endRef = useRef(null);
  const soundRef = useRef(true);

  useEffect(() => { soundRef.current = soundOn; }, [soundOn]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = (text) => {
    if (!text?.trim()) return;
    const time = new Date().toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' });
    setMessages(m => [...m, { id: Date.now(), from: myFromKey, text, time, read: false }]);
    setInput('');
    setShowQuick(false);
    if (soundRef.current) playOutgoing();

    // Simulate other party response
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const replyText = autoReplies[Math.floor(Math.random() * autoReplies.length)];
      setMessages(m => [
        ...m.map(msg => msg.from === myFromKey ? { ...msg, read: true } : msg),
        { id: Date.now() + 1, from: otherFromKey, text: replyText, time, read: true },
      ]);
      if (soundRef.current) playIncoming();
    }, 1600);
  };

  const sendLocation = () => {
    const time = new Date().toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' });
    setMessages(m => [...m, {
      id: Date.now(),
      from: myFromKey,
      type: 'location',
      text: '📍 Position partagée · 45.5230, -73.5810',
      time,
      read: false,
    }]);
    setShowQuick(false);
    if (soundRef.current) playOutgoing();
  };

  const sendPhoto = () => {
    const time = new Date().toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' });
    setMessages(m => [...m, {
      id: Date.now(),
      from: myFromKey,
      type: 'photo',
      photo: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=300&q=70',
      text: 'Photo envoyée',
      time,
      read: false,
    }]);
    setShowQuick(false);
    if (soundRef.current) playOutgoing();
  };

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="ride-chat-screen">
      {/* Header */}
      <div className="px-4 pt-3 pb-3 border-b border-border flex items-center gap-3">
        <button data-testid="chat-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <img src={otherAvatar} alt="" className="w-11 h-11 rounded-full object-cover border-2 border-primary" />
        <div className="flex-1 min-w-0">
          <div className="font-display font-bold text-base truncate">{otherName}</div>
          <div className="text-xs text-muted-foreground flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            {otherSubtitle}
          </div>
        </div>
        <button
          data-testid="chat-sound-toggle"
          onClick={() => setSoundOn(s => !s)}
          className="w-9 h-9 rounded-full bg-muted flex items-center justify-center active:scale-95"
          title={soundOn ? 'Couper le son' : 'Activer le son'}
        >
          {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-muted-foreground" />}
        </button>
        <button data-testid="chat-call" className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center active:scale-95">
          <Phone className="w-4 h-4" />
        </button>
      </div>

      {/* Course banner */}
      <div className="mx-4 mt-3 bg-muted rounded-2xl p-3 flex items-center gap-3 text-xs">
        <div className="flex flex-col items-center pt-0.5">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="w-px h-4 bg-border" />
          <span className="w-2 h-2 bg-secondary" />
        </div>
        <div className="flex-1 min-w-0 space-y-0.5">
          <div className="font-semibold text-foreground truncate">Plateau-Mont-Royal</div>
          <div className="text-muted-foreground truncate">Aéroport Montréal-Trudeau</div>
        </div>
        <div className="text-right">
          <div className="font-display font-bold text-base text-foreground">$42.50</div>
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Confort</div>
        </div>
      </div>

      {/* E2E indicator */}
      <div className="mx-4 mt-2 flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-wider">
        <Shield className="w-3 h-3 text-primary" /> Chiffrement de bout en bout · messages auto-supprimés 24h après la course
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-3 space-y-2">
        {messages.map(m => {
          if (m.from === 'system') {
            return (
              <div key={m.id} className="text-center my-3">
                <span className="inline-block px-3 py-1.5 rounded-full bg-muted text-muted-foreground text-[11px] font-medium">{m.text}</span>
              </div>
            );
          }
          const isMe = m.from === myFromKey;
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[78%] ${isMe ? 'items-end' : 'items-start'} flex flex-col`}>
                {m.type === 'photo' ? (
                  <div className={`rounded-2xl overflow-hidden ${isMe ? 'rounded-br-md' : 'rounded-bl-md'}`}>
                    <img src={m.photo} alt="" className="w-48 h-32 object-cover" />
                  </div>
                ) : m.type === 'location' ? (
                  <div className={`px-4 py-3 rounded-2xl ${isMe ? 'bg-primary text-primary-foreground rounded-br-md' : 'bg-muted rounded-bl-md'}`}>
                    <div className="flex items-center gap-2 text-xs font-bold mb-1">
                      <MapPin className="w-3.5 h-3.5" /> Position partagée
                    </div>
                    <div className="text-xs opacity-80">45.5230, -73.5810 · Plateau-Mont-Royal</div>
                  </div>
                ) : (
                  <div className={`px-4 py-2.5 rounded-2xl ${isMe ? 'bg-primary text-primary-foreground rounded-br-md' : 'bg-muted text-foreground rounded-bl-md'}`}>
                    <div className="text-sm leading-relaxed">{m.text}</div>
                  </div>
                )}
                <div className="flex items-center gap-1 text-[10px] mt-1 px-1 text-muted-foreground">
                  <span>{m.time}</span>
                  {isMe && (m.read ? <CheckCheck className="w-3 h-3 text-secondary" /> : <Check className="w-3 h-3" />)}
                </div>
              </div>
            </motion.div>
          );
        })}
        {typing && (
          <div className="flex justify-start">
            <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-md flex gap-1">
              {[0, 1, 2].map(i => (
                <motion.span key={i} animate={{ y: [0, -4, 0] }} transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }} className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
              ))}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Quick replies */}
      <AnimatePresence>
        {showQuick && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="px-3 pb-2">
            <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mb-1.5 px-1">Réponses rapides</div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {quickReplies.map((q, i) => (
                <button
                  key={i}
                  data-testid={`quick-${i}`}
                  onClick={() => send(q)}
                  className="shrink-0 px-3 py-1.5 rounded-full bg-card border border-border text-xs font-medium hover:border-primary transition active:scale-95"
                >
                  {q}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input */}
      <div className="px-3 py-3 border-t border-border bg-background flex items-center gap-2">
        <button data-testid="chat-send-photo" onClick={sendPhoto} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0 active:scale-95" title="Photo">
          <Camera className="w-4 h-4" />
        </button>
        <button data-testid="chat-send-location" onClick={sendLocation} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0 active:scale-95" title="Position">
          <MapPin className="w-4 h-4" />
        </button>
        <input
          data-testid="chat-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send(input)}
          onFocus={() => setShowQuick(false)}
          placeholder="Message…"
          className="flex-1 bg-muted rounded-full px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary transition"
        />
        <button data-testid="chat-send" onClick={() => send(input)} disabled={!input.trim()} className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-50 active:scale-95">
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
