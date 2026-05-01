import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, Home, MessageSquare, Mail, Copy, Check, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AuthOTP() {
  const navigate = useNavigate();
  const { t, user, otpCode } = useApp();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [count, setCount] = useState(45);
  const [copied, setCopied] = useState(false);
  const refs = useRef([]);

  const demoCode = otpCode || '847291';
  const sentTo = user.phone || user.email || '+1 514 555 0123';
  const channel = user.email && !user.phone ? 'email' : 'sms';

  useEffect(() => {
    refs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (count <= 0) return;
    const id = setTimeout(() => setCount(c => c - 1), 1000);
    return () => clearTimeout(id);
  }, [count]);

  useEffect(() => {
    if (code.every(c => c !== '')) {
      const tt = setTimeout(() => navigate('/auth/profile'), 500);
      return () => clearTimeout(tt);
    }
  }, [code, navigate]);

  const handleChange = (i, v) => {
    if (!/^\d?$/.test(v)) return;
    const next = [...code];
    next[i] = v;
    setCode(next);
    if (v && i < 5) refs.current[i + 1]?.focus();
  };

  const handleKey = (i, e) => {
    if (e.key === 'Backspace' && !code[i] && i > 0) refs.current[i - 1]?.focus();
  };

  const handlePaste = (e) => {
    const txt = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6).split('');
    if (txt.length) {
      const next = ['', '', '', '', '', ''];
      txt.forEach((c, i) => next[i] = c);
      setCode(next);
      refs.current[Math.min(txt.length - 1, 5)]?.focus();
    }
  };

  const autofill = () => {
    const chars = demoCode.split('');
    setCode(chars);
    refs.current[5]?.focus();
  };

  const copyCode = () => {
    navigator.clipboard?.writeText(demoCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="w-full h-full flex flex-col bg-background" data-testid="auth-otp-screen">
      <div className="px-5 pt-2 pb-3 flex items-center justify-between">
        <button data-testid="otp-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center active:scale-95">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button data-testid="otp-home" onClick={() => navigate('/')} className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-muted text-xs font-semibold active:scale-95 transition">
          <Home className="w-3.5 h-3.5" /> Accueil
        </button>
      </div>

      <div className="flex-1 px-7 pt-2 overflow-y-auto no-scrollbar">
        <div className="text-2xl font-display font-bold tracking-tighter text-primary mb-3">DRAVO</div>

        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
          {channel === 'email' ? <Mail className="w-5 h-5 text-primary" /> : <MessageSquare className="w-5 h-5 text-primary" />}
        </div>

        <h1 className="font-display font-bold text-3xl text-foreground leading-tight">{t('auth_otp_title')}</h1>
        <p className="text-muted-foreground text-[15px] mt-2">
          {channel === 'email' ? 'Envoyé à' : 'Envoyé au'} <span className="font-semibold text-foreground">{sentTo}</span>
        </p>

        {/* Demo banner — the CODE is visible here */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          data-testid="demo-otp-banner"
          className="mt-5 rounded-2xl border-2 border-dashed border-primary/40 bg-primary/5 p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-3.5 h-3.5 text-primary" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary">Mode démo</span>
          </div>
          <div className="text-xs text-muted-foreground mb-3 leading-relaxed">
            En production, ce code serait envoyé par {channel === 'email' ? 'courriel' : 'SMS'}. Ici, utilisez le code généré ci-dessous :
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-card rounded-xl px-3 py-2.5 border border-border flex items-center justify-center gap-1.5">
              {demoCode.split('').map((c, i) => (
                <span key={i} className="font-mono font-bold text-lg text-foreground">{c}</span>
              ))}
            </div>
            <button
              data-testid="otp-copy"
              onClick={copyCode}
              className="w-11 h-11 rounded-xl bg-muted hover:bg-foreground hover:text-background flex items-center justify-center transition active:scale-95"
              title="Copier"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
            <button
              data-testid="otp-autofill"
              onClick={autofill}
              className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold whitespace-nowrap active:scale-95 transition"
            >
              Remplir
            </button>
          </div>
        </motion.div>

        <div className="mt-6 flex justify-between gap-2" onPaste={handlePaste}>
          {code.map((c, i) => (
            <input
              key={i}
              ref={el => refs.current[i] = el}
              data-testid={`otp-input-${i}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={c}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKey(i, e)}
              className="w-12 h-14 rounded-2xl border-2 border-border bg-muted text-center text-2xl font-bold text-foreground focus:border-primary focus:bg-background transition"
            />
          ))}
        </div>

        <div className="flex items-center justify-between mt-6">
          <button
            data-testid="otp-resend-btn"
            disabled={count > 0}
            onClick={() => setCount(45)}
            className="text-sm font-semibold text-secondary disabled:text-muted-foreground"
          >
            {count > 0 ? `${t('auth_resend')} (${count}s)` : t('auth_resend')}
          </button>
          <button data-testid="otp-change-method" onClick={() => navigate(-1)} className="text-xs text-muted-foreground hover:text-foreground transition">
            Changer de méthode
          </button>
        </div>
      </div>
    </div>
  );
}
