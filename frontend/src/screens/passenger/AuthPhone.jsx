import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, Mail, Phone, Home, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CountrySelector } from '../../components/CountrySelector';
import { COUNTRIES, findCountry } from '../../utils/countries';

export default function AuthPhone() {
  const navigate = useNavigate();
  const { t, updateUser, setOtpCode } = useApp();
  const [tab, setTab] = useState('phone'); // phone | email
  const [country, setCountry] = useState(findCountry('CA'));
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const phoneDigits = phone.replace(/\D/g, '').slice(0, country.maxLen);
  const formattedPhone = country.format(phoneDigits);
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const submit = () => {
    setError('');
    if (tab === 'phone') {
      if (phoneDigits.length < Math.max(7, country.maxLen - 2)) {
        setError(`Numéro invalide pour ${country.name}.`);
        return;
      }
      const code = String(Math.floor(100000 + Math.random() * 900000));
      setOtpCode(code);
      updateUser({ phone: `${country.dial} ${formattedPhone}`, email: '' });
      navigate('/auth/otp');
    } else {
      if (!emailValid) {
        setError('Adresse courriel invalide.');
        return;
      }
      const code = String(Math.floor(100000 + Math.random() * 900000));
      setOtpCode(code);
      updateUser({ email, phone: '' });
      navigate('/auth/otp');
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-background" data-testid="auth-phone-screen">
      <div className="px-5 pt-2 pb-3 flex items-center justify-between">
        <button data-testid="auth-phone-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center active:scale-95 transition">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button data-testid="auth-home-btn" onClick={() => navigate('/')} className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-muted text-xs font-semibold active:scale-95 transition">
          <Home className="w-3.5 h-3.5" /> Accueil
        </button>
      </div>

      <div className="flex-1 px-7 pt-2">
        <div className="text-3xl font-display font-bold tracking-tighter text-primary mb-1">DRAVO</div>
        <h1 className="font-display font-bold text-3xl text-foreground leading-tight mt-3">
          {tab === 'phone' ? 'Votre numéro' : 'Votre courriel'}
        </h1>
        <p className="text-muted-foreground text-[15px] mt-2 leading-relaxed">
          {tab === 'phone'
            ? 'Nous vous enverrons un code à 6 chiffres par SMS.'
            : 'Nous vous enverrons un lien magique à votre adresse Gmail / courriel.'}
        </p>

        {/* Tabs */}
        <div className="mt-5 grid grid-cols-2 bg-muted rounded-full p-1 relative">
          <motion.div
            layout
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-card rounded-full shadow-sm"
            style={{ left: tab === 'phone' ? 4 : '50%' }}
          />
          <button
            data-testid="tab-phone"
            onClick={() => { setTab('phone'); setError(''); }}
            className={`relative z-10 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-semibold transition ${tab === 'phone' ? 'text-foreground' : 'text-muted-foreground'}`}
          >
            <Phone className="w-3.5 h-3.5" /> Téléphone
          </button>
          <button
            data-testid="tab-email"
            onClick={() => { setTab('email'); setError(''); }}
            className={`relative z-10 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-semibold transition ${tab === 'email' ? 'text-foreground' : 'text-muted-foreground'}`}
          >
            <Mail className="w-3.5 h-3.5" /> Courriel
          </button>
        </div>

        {/* Inputs */}
        <AnimatePresence mode="wait">
          {tab === 'phone' ? (
            <motion.div
              key="phone"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.2 }}
              className="mt-5"
            >
              <div className="flex items-center border border-border rounded-2xl bg-card focus-within:ring-2 focus-within:ring-primary transition">
                <CountrySelector value={country} onChange={setCountry} />
                <input
                  data-testid="phone-input"
                  type="tel"
                  inputMode="numeric"
                  value={formattedPhone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={country.format('5'.repeat(country.maxLen))}
                  className="flex-1 bg-transparent py-4 px-3 text-lg font-semibold tracking-wide focus:outline-none text-foreground placeholder:text-muted-foreground/40"
                />
              </div>
              <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1.5">
                <span className="font-semibold text-foreground">{country.name}</span>
                · {country.maxLen} chiffres attendus
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="email"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="mt-5"
            >
              <div className="flex items-center border border-border rounded-2xl bg-card focus-within:ring-2 focus-within:ring-primary transition px-4">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <input
                  data-testid="email-input-auth"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@gmail.com"
                  className="flex-1 bg-transparent py-4 px-3 text-base font-medium focus:outline-none text-foreground placeholder:text-muted-foreground/40"
                />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { label: 'Gmail', icon: 'G', bg: 'bg-red-500' },
                  { label: 'Outlook', icon: 'O', bg: 'bg-blue-600' },
                  { label: 'Apple', icon: '', bg: 'bg-foreground text-background' },
                ].map((p, i) => (
                  <button key={i} data-testid={`oauth-${p.label.toLowerCase()}`} className={`flex items-center justify-center gap-1.5 py-2.5 rounded-2xl border border-border bg-card hover:border-primary transition active:scale-95 text-xs font-semibold`}>
                    <span className={`w-5 h-5 rounded-full ${p.bg} text-white flex items-center justify-center text-[10px] font-bold`}>{p.icon}</span>
                    {p.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            data-testid="auth-error"
            className="mt-3 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-destructive/10 text-destructive text-xs font-semibold"
          >
            <AlertCircle className="w-3.5 h-3.5" /> {error}
          </motion.div>
        )}

        <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
          En continuant, vous acceptez nos <span className="text-secondary font-semibold">Conditions</span> et notre <span className="text-secondary font-semibold">Politique de confidentialité</span>.
        </p>
      </div>

      <div className="px-7 pb-8">
        <button
          data-testid="phone-continue-btn"
          onClick={submit}
          disabled={tab === 'phone' ? phoneDigits.length < 6 : !emailValid}
          className="w-full py-4 rounded-full bg-primary text-primary-foreground font-semibold active:scale-95 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {t('continue')}
        </button>

        <button
          data-testid="auth-home-bottom"
          onClick={() => navigate('/')}
          className="w-full mt-2 py-3 text-sm text-muted-foreground hover:text-foreground transition"
        >
          ← Retour à l'accueil
        </button>
      </div>
    </div>
  );
}
