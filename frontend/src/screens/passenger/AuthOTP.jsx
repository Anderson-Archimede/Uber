import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronLeft } from 'lucide-react';

export default function AuthOTP() {
  const navigate = useNavigate();
  const { t, user } = useApp();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [count, setCount] = useState(45);
  const refs = useRef([]);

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
      const t = setTimeout(() => navigate('/auth/profile'), 600);
      return () => clearTimeout(t);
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

  return (
    <div className="w-full h-full flex flex-col bg-background" data-testid="auth-otp-screen">
      <div className="px-5 pt-2 pb-4 flex items-center">
        <button data-testid="otp-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center active:scale-95">
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 px-7 pt-4">
        <h1 className="font-display font-bold text-3xl text-foreground leading-tight">{t('auth_otp_title')}</h1>
        <p className="text-muted-foreground text-[15px] mt-2">
          {t('auth_otp_desc')} <span className="font-semibold text-foreground">{user.phone || '+1 514 555 0123'}</span>
        </p>

        <div className="mt-10 flex justify-between gap-2" onPaste={handlePaste}>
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

        <button
          data-testid="otp-resend-btn"
          disabled={count > 0}
          onClick={() => setCount(45)}
          className="mt-8 text-sm font-semibold text-secondary disabled:text-muted-foreground"
        >
          {count > 0 ? `${t('auth_resend')} (${count}s)` : t('auth_resend')}
        </button>

        <div className="mt-6 p-4 rounded-2xl bg-muted text-xs text-muted-foreground">
          💡 Astuce démo : entrez n'importe quels 6 chiffres pour continuer.
        </div>
      </div>
    </div>
  );
}
