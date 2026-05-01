import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, ChevronDown } from 'lucide-react';

export default function AuthPhone() {
  const navigate = useNavigate();
  const { t, updateUser } = useApp();
  const [phone, setPhone] = useState('');

  const formatted = phone.replace(/\D/g, '').slice(0, 10).replace(/(\d{3})(\d{0,3})(\d{0,4})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' '));

  const submit = () => {
    if (formatted.replace(/\s/g, '').length < 10) return;
    updateUser({ phone: '+1 ' + formatted });
    navigate('/auth/otp');
  };

  return (
    <div className="w-full h-full flex flex-col bg-background" data-testid="auth-phone-screen">
      <div className="px-5 pt-2 pb-4 flex items-center">
        <button data-testid="auth-phone-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center active:scale-95 transition">
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 px-7 pt-4">
        <h1 className="font-display font-bold text-3xl text-foreground leading-tight">{t('auth_phone_title')}</h1>
        <p className="text-muted-foreground text-[15px] mt-2 leading-relaxed">{t('auth_phone_desc')}</p>

        <div className="mt-10 flex items-center gap-2 border border-border rounded-2xl px-4 py-1 bg-card focus-within:ring-2 focus-within:ring-primary transition">
          <button className="flex items-center gap-1 px-2 py-3 border-r border-border" data-testid="country-selector">
            <span className="text-2xl">🇨🇦</span>
            <span className="font-semibold text-sm">+1</span>
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </button>
          <input
            data-testid="phone-input"
            type="tel"
            inputMode="numeric"
            value={formatted}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t('auth_phone_placeholder')}
            className="flex-1 bg-transparent py-4 px-2 text-lg font-semibold tracking-wide focus:outline-none text-foreground placeholder:text-muted-foreground/50"
          />
        </div>

        <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
          En continuant, vous acceptez nos <span className="text-secondary font-semibold">Conditions</span> et notre <span className="text-secondary font-semibold">Politique de confidentialité</span>.
        </p>
      </div>

      <div className="px-7 pb-8">
        <button
          data-testid="phone-continue-btn"
          onClick={submit}
          disabled={formatted.replace(/\s/g, '').length < 10}
          className="w-full py-4 rounded-full bg-primary text-primary-foreground font-semibold active:scale-95 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {t('continue')}
        </button>
      </div>
    </div>
  );
}
