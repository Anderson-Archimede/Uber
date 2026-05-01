import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, CreditCard, Home } from 'lucide-react';

export default function AddCard() {
  const navigate = useNavigate();
  const { addPaymentMethod, t } = useApp();
  const [num, setNum] = useState('');
  const [exp, setExp] = useState('');
  const [cvc, setCvc] = useState('');
  const [name, setName] = useState('');

  const formatNum = (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
  const formatExp = (v) => v.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(?=\d)/, '$1/');

  const submit = () => {
    if (num.replace(/\s/g, '').length < 16 || !exp || cvc.length < 3 || !name) return;
    const last4 = num.replace(/\s/g, '').slice(-4);
    const type = num.startsWith('4') ? 'visa' : 'mastercard';
    addPaymentMethod({ type, last4, name: name || `${type} ${last4}` });
    navigate(-1);
  };

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="add-card-screen">
      <div className="px-5 pt-3 pb-2 flex items-center gap-3">
        <button data-testid="addcard-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-display font-bold text-xl flex-1">{t('add_card')}</h2>
        <button data-testid="addcard-home" onClick={() => navigate('/p/home')} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <Home className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-3">
        {/* Card preview */}
        <div className="bg-gradient-to-br from-foreground to-zinc-700 dark:from-zinc-900 dark:to-zinc-800 text-white rounded-3xl p-5 aspect-[1.6/1] flex flex-col justify-between shadow-xl">
          <div className="flex justify-between items-start">
            <span className="text-xs uppercase tracking-[0.2em] opacity-70">DRAVO Pay</span>
            <CreditCard className="w-7 h-7 opacity-80" />
          </div>
          <div className="font-mono text-lg tracking-wider">{num || '•••• •••• •••• ••••'}</div>
          <div className="flex justify-between text-[10px] uppercase tracking-wider opacity-80">
            <div>
              <div className="opacity-60">{t('cardholder')}</div>
              <div className="text-sm normal-case tracking-normal mt-0.5 opacity-100 font-semibold">{name || 'Votre nom'}</div>
            </div>
            <div>
              <div className="opacity-60">{t('expiry')}</div>
              <div className="text-sm normal-case mt-0.5 font-semibold">{exp || 'MM/AA'}</div>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          <Field testid="card-num" label={t('card_number')} value={num} onChange={(v) => setNum(formatNum(v))} placeholder="4242 4242 4242 4242" inputMode="numeric" />
          <div className="grid grid-cols-2 gap-3">
            <Field testid="card-exp" label={t('expiry')} value={exp} onChange={(v) => setExp(formatExp(v))} placeholder="MM/AA" inputMode="numeric" />
            <Field testid="card-cvc" label={t('cvc')} value={cvc} onChange={(v) => setCvc(v.replace(/\D/g, '').slice(0, 4))} placeholder="123" inputMode="numeric" />
          </div>
          <Field testid="card-name" label={t('cardholder')} value={name} onChange={setName} placeholder="ALEX LAVOIE" />
        </div>
      </div>

      <div className="px-5 py-3 border-t border-border bg-background">
        <button data-testid="card-save-btn" onClick={submit} className="w-full py-4 rounded-full bg-primary text-primary-foreground font-semibold active:scale-95 transition">
          {t('save')}
        </button>
      </div>
    </div>
  );
}

const Field = ({ testid, label, value, onChange, placeholder, inputMode }) => (
  <div>
    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
    <input
      data-testid={testid}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      inputMode={inputMode}
      className="mt-1.5 w-full rounded-2xl border border-border bg-card px-4 py-3.5 text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition"
    />
  </div>
);
