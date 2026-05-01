import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, Plus, CreditCard, CheckCircle2, Home } from 'lucide-react';

export default function Payments() {
  const navigate = useNavigate();
  const { paymentMethods, setPaymentMethods, t } = useApp();

  const setDefault = (id) => {
    setPaymentMethods(prev => prev.map(p => ({ ...p, isDefault: p.id === id })));
  };

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="payments-screen">
      <div className="px-5 pt-3 pb-2 flex items-center gap-3">
        <button data-testid="payments-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-display font-bold text-xl flex-1">{t('payment_methods')}</h2>
        <button data-testid="payments-home" onClick={() => navigate('/p/home')} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <Home className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-3 space-y-2.5">
        {paymentMethods.map(p => (
          <button
            key={p.id}
            data-testid={`payment-${p.id}`}
            onClick={() => setDefault(p.id)}
            className={`w-full flex items-center gap-3 p-4 rounded-2xl border-2 transition text-left ${p.isDefault ? 'border-primary bg-primary/5' : 'border-border bg-card'}`}
          >
            <div className={`w-12 h-9 rounded-md flex items-center justify-center ${p.type === 'visa' ? 'bg-blue-600' : 'bg-orange-500'} text-white text-[10px] font-bold uppercase tracking-wider`}>
              {p.type}
            </div>
            <div className="flex-1">
              <div className="font-semibold">···· ···· ···· {p.last4}</div>
              <div className="text-xs text-muted-foreground">{p.name}</div>
            </div>
            {p.isDefault && <CheckCircle2 className="w-5 h-5 text-primary" />}
          </button>
        ))}

        <button
          data-testid="add-card-btn"
          onClick={() => navigate('/p/payments/add')}
          className="w-full flex items-center gap-3 p-4 rounded-2xl border-2 border-dashed border-border hover:border-primary text-muted-foreground hover:text-primary transition"
        >
          <div className="w-12 h-9 rounded-md bg-muted flex items-center justify-center">
            <Plus className="w-4 h-4" />
          </div>
          <span className="font-semibold">{t('add_card')}</span>
        </button>

        <div className="pt-4 mt-4 border-t border-border space-y-2">
          <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2">Autres méthodes</div>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-card border border-border">
            <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center"></div>
            <div className="flex-1 font-semibold text-sm">Apple Pay</div>
            <span className="text-xs text-muted-foreground">Configurer</span>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-card border border-border">
            <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">G</div>
            <div className="flex-1 font-semibold text-sm">Google Pay</div>
            <span className="text-xs text-muted-foreground">Configurer</span>
          </div>
        </div>
      </div>
    </div>
  );
}
