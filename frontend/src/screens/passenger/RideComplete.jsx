import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Star, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const TIPS = [0, 2, 5, 10];

export default function RideComplete() {
  const navigate = useNavigate();
  const { driver, ride, t, completeCurrentRide } = useApp();
  const [stars, setStars] = useState(5);
  const [tip, setTip] = useState(2);
  const [comment, setComment] = useState('');

  const total = ride.price + tip;

  const submit = () => {
    completeCurrentRide();
    navigate('/p/home');
  };

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="ride-complete-screen">
      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pt-6 pb-2">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 18 }} className="mx-auto w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
          <Check className="w-8 h-8" strokeWidth={3} />
        </motion.div>

        <h1 className="font-display font-bold text-3xl text-center mt-4 leading-tight">Course terminée</h1>
        <p className="text-sm text-muted-foreground text-center mt-1">Merci d'avoir voyagé avec DRAVO.</p>

        {/* Receipt */}
        <div className="mt-6 bg-card border border-border rounded-2xl p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Course</span>
            <span className="font-semibold">${ride.price.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-1">
            <span className="text-muted-foreground">Pourboire</span>
            <span className="font-semibold">${tip.toFixed(2)}</span>
          </div>
          <div className="border-t border-border mt-3 pt-3 flex items-center justify-between">
            <span className="font-display font-bold">Total</span>
            <span className="font-display font-bold text-2xl">${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Driver */}
        <div className="mt-5 flex items-center gap-3">
          <img src={driver.avatar} alt="" className="w-12 h-12 rounded-full object-cover" />
          <div>
            <div className="font-bold">{driver.name}</div>
            <div className="text-xs text-muted-foreground">{driver.car} · {driver.plate}</div>
          </div>
        </div>

        {/* Rating */}
        <div className="mt-5">
          <div className="text-sm font-semibold text-center">{t('rate_trip')}</div>
          <div className="flex items-center justify-center gap-2 mt-2">
            {[1,2,3,4,5].map(s => (
              <button key={s} data-testid={`star-${s}`} onClick={() => setStars(s)} className="transition active:scale-90">
                <Star className={`w-9 h-9 ${s <= stars ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Tip */}
        <div className="mt-5">
          <div className="text-sm font-semibold mb-2">{t('add_tip')}</div>
          <div className="grid grid-cols-4 gap-2">
            {TIPS.map(v => (
              <button
                key={v}
                data-testid={`tip-${v}`}
                onClick={() => setTip(v)}
                className={`py-2.5 rounded-2xl border-2 font-semibold text-sm transition ${tip === v ? 'border-primary bg-primary/5 text-primary' : 'border-border bg-card text-foreground'}`}
              >
                {v === 0 ? t('no_tip') : `$${v}`}
              </button>
            ))}
          </div>
        </div>

        {/* Comment */}
        <div className="mt-5">
          <textarea
            data-testid="rating-comment"
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder={t('leave_comment')}
            rows={2}
            className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-transparent transition resize-none"
          />
        </div>
      </div>

      <div className="px-5 py-3 border-t border-border bg-background">
        <button data-testid="rating-submit-btn" onClick={submit} className="w-full py-4 rounded-full bg-primary text-primary-foreground font-semibold active:scale-95 transition">
          {t('submit_rating')}
        </button>
      </div>
    </div>
  );
}
