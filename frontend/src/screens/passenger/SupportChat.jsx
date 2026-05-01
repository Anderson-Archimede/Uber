import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, Send, Headphones, Home as HomeIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const initialMsgs = [
  { id: 1, from: 'support', text: 'Bonjour Alex! 👋 Je suis Sophie de l\'équipe DRAVO. Comment puis-je vous aider aujourd\'hui?', time: '14:32' },
];

const responses = [
  'Je comprends votre demande. Laissez-moi vérifier cela tout de suite.',
  'Pas de souci! Je m\'en occupe immédiatement.',
  'Merci pour ces précisions. Un agent va prendre le relais sous peu.',
  'C\'est noté. Vous recevrez un courriel de confirmation dans quelques minutes.',
];

export default function SupportChat() {
  const navigate = useNavigate();
  const { t } = useApp();
  const [msgs, setMsgs] = useState(initialMsgs);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, typing]);

  const send = () => {
    if (!input.trim()) return;
    const time = new Date().toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' });
    setMsgs(m => [...m, { id: Date.now(), from: 'me', text: input, time }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs(m => [...m, { id: Date.now() + 1, from: 'support', text: responses[Math.floor(Math.random() * responses.length)], time }]);
    }, 1800);
  };

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="support-screen">
      <div className="px-5 pt-3 pb-2 flex items-center gap-3">
        <button data-testid="support-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center">
          <Headphones className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <div className="font-display font-bold text-base">Support DRAVO</div>
          <div className="text-xs text-primary flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> En ligne
          </div>
        </div>
        <button data-testid="support-home" onClick={() => navigate('/p/home')} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <HomeIcon className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-3">
        {msgs.map(m => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[78%] px-4 py-2.5 rounded-2xl ${m.from === 'me' ? 'bg-primary text-primary-foreground rounded-br-md' : 'bg-muted text-foreground rounded-bl-md'}`}>
              <div className="text-sm leading-relaxed">{m.text}</div>
              <div className={`text-[10px] mt-1 ${m.from === 'me' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{m.time}</div>
            </div>
          </motion.div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-md flex gap-1">
              {[0, 1, 2].map(i => (
                <motion.span
                  key={i}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }}
                  className="w-1.5 h-1.5 rounded-full bg-muted-foreground"
                />
              ))}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="px-3 py-3 border-t border-border bg-background flex items-center gap-2">
        <input
          data-testid="support-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder={t('type_message')}
          className="flex-1 bg-muted rounded-full px-4 py-3 text-sm focus:ring-2 focus:ring-primary transition"
        />
        <button data-testid="support-send" onClick={send} className="w-11 h-11 rounded-full bg-primary text-primary-foreground flex items-center justify-center active:scale-95 disabled:opacity-50" disabled={!input.trim()}>
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
