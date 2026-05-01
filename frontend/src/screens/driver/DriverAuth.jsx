import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, Car } from 'lucide-react';

export default function DriverAuth() {
  const navigate = useNavigate();
  const { t } = useApp();
  const [phone, setPhone] = useState('');

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="driver-auth-screen">
      <div className="px-5 pt-3 pb-2 flex items-center">
        <button data-testid="driver-auth-back" onClick={() => navigate('/')} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 px-7 pt-4">
        <div className="w-12 h-12 rounded-2xl bg-primary/15 flex items-center justify-center mb-5">
          <Car className="w-6 h-6 text-primary" />
        </div>
        <h1 className="font-display font-bold text-3xl leading-tight">Bienvenue chauffeur</h1>
        <p className="text-muted-foreground mt-2">Entrez votre numéro pour démarrer la vérification.</p>

        <div className="mt-8 border border-border rounded-2xl px-4 py-1 bg-card focus-within:ring-2 focus-within:ring-primary transition flex items-center gap-2">
          <span className="text-sm font-semibold pr-2 border-r border-border py-3">🇨🇦 +1</span>
          <input
            data-testid="driver-phone-input"
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
            placeholder="514 555 0123"
            className="flex-1 bg-transparent py-4 px-2 text-lg font-semibold focus:outline-none"
          />
        </div>

        <div className="mt-6 p-4 rounded-2xl bg-secondary/10 text-secondary text-xs font-semibold flex items-start gap-2">
          <span>ℹ</span>
          <span>Vous devez avoir un permis valide depuis 1 an minimum, et un véhicule de moins de 10 ans.</span>
        </div>
      </div>

      <div className="px-7 pb-8">
        <button data-testid="driver-auth-continue" onClick={() => navigate('/d/docs')} className="w-full py-4 rounded-full bg-primary text-primary-foreground font-semibold active:scale-95 transition">
          {t('continue')}
        </button>
      </div>
    </div>
  );
}
