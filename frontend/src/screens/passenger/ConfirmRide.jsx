import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { MapView } from '../../components/MapView';
import { ChevronLeft, CreditCard, Tag, ChevronRight, Shield } from 'lucide-react';

export default function ConfirmRide() {
  const navigate = useNavigate();
  const { ride, t, paymentMethods, updateRide } = useApp();
  const defaultCard = paymentMethods.find(p => p.isDefault) || paymentMethods[0];
  const [promo, setPromo] = useState('');

  const center = [(ride.pickup.lat + ride.destination.lat) / 2, (ride.pickup.lng + ride.destination.lng) / 2];

  const submit = () => {
    updateRide({ status: 'searching' });
    navigate('/p/searching');
  };

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="confirm-ride-screen">
      <div className="h-[35%] relative">
        <MapView center={center} zoom={12} pickup={ride.pickup} destination={ride.destination} showRoute />
        <button data-testid="confirm-back" onClick={() => navigate(-1)} className="absolute top-3 left-3 w-10 h-10 rounded-full bg-card border border-border shadow flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 bg-background rounded-t-3xl -mt-6 relative px-5 pt-5 overflow-y-auto no-scrollbar">
        <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{t('confirm_ride')}</div>

        {/* Trip summary */}
        <div className="mt-3 bg-card border border-border rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-primary/20" />
            <div className="text-sm font-medium truncate flex-1">{ride.pickup.label || 'Position actuelle'}</div>
          </div>
          <div className="ml-1 border-l-2 border-dashed border-border h-3" />
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-secondary" />
            <div className="text-sm font-medium truncate flex-1">{ride.destination.label}</div>
          </div>
        </div>

        {/* Vehicle card */}
        {ride.vehicle && (
          <div className="mt-3 flex items-center gap-3 bg-card border border-border rounded-2xl p-3">
            <img src={ride.vehicle.img} alt="" className="w-16 h-12 rounded-xl object-cover" />
            <div className="flex-1">
              <div className="font-display font-bold">{ride.vehicle.name}</div>
              <div className="text-xs text-muted-foreground">{t('arriving_in')} ~{ride.vehicle.eta} {t('min_away')}</div>
            </div>
            <div className="font-display font-bold">${ride.price.toFixed(2)}</div>
          </div>
        )}

        {/* Payment */}
        <button data-testid="payment-row" onClick={() => navigate('/p/payments')} className="mt-3 w-full flex items-center gap-3 bg-card border border-border rounded-2xl p-4 active:scale-[0.98] transition">
          <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
            <CreditCard className="w-5 h-5" />
          </div>
          <div className="flex-1 text-left">
            <div className="text-xs text-muted-foreground">{t('payment_method')}</div>
            <div className="font-semibold capitalize">{defaultCard?.type} ···· {defaultCard?.last4}</div>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>

        {/* Promo */}
        <div className="mt-3 flex items-center gap-3 bg-card border border-border rounded-2xl p-3">
          <Tag className="w-5 h-5 text-primary ml-1" />
          <input
            data-testid="promo-input"
            value={promo}
            onChange={e => setPromo(e.target.value.toUpperCase())}
            placeholder="Code promo (essayez DRAVO10)"
            className="flex-1 bg-transparent text-sm font-medium focus:outline-none"
          />
          <button className="text-xs font-semibold text-secondary px-2" data-testid="apply-promo">Appliquer</button>
        </div>

        {/* Insurance note */}
        <div className="mt-3 flex items-start gap-2 px-1 text-xs text-muted-foreground">
          <Shield className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
          <span>Course assurée jusqu'à 1M$ CAD. Chauffeur vérifié et noté.</span>
        </div>

        {/* Total */}
        <div className="mt-4 flex items-center justify-between py-3 border-t border-border">
          <span className="text-sm font-semibold">{t('estimated_price')}</span>
          <span className="font-display font-bold text-2xl">${ride.price.toFixed(2)} <span className="text-xs text-muted-foreground">CAD</span></span>
        </div>
      </div>

      <div className="px-5 py-3 border-t border-border bg-background">
        <button
          data-testid="request-ride-btn"
          onClick={submit}
          className="w-full py-4 rounded-full bg-primary text-primary-foreground font-semibold active:scale-95 transition"
        >
          {t('request_ride')}
        </button>
      </div>
    </div>
  );
}
