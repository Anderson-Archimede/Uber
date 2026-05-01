import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DriverTabBar } from '../../components/DriverTabBar';
import { ChevronLeft, TrendingUp, DollarSign, Clock } from 'lucide-react';

const days = [
  { d: 'L', v: 60 }, { d: 'M', v: 80 }, { d: 'M', v: 50 }, { d: 'J', v: 110 }, { d: 'V', v: 145 }, { d: 'S', v: 180 }, { d: 'D', v: 95 },
];

export default function DriverRevenues() {
  const navigate = useNavigate();
  const max = Math.max(...days.map(d => d.v));

  return (
    <div className="w-full h-full bg-background flex flex-col relative" data-testid="driver-revenues-screen">
      <div className="px-5 pt-3 pb-2 flex items-center gap-3">
        <button data-testid="revenues-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-display font-bold text-xl">Revenus</h2>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-3">
        <div className="bg-foreground text-background rounded-3xl p-5">
          <div className="text-xs uppercase tracking-wider text-background/60">Cette semaine</div>
          <div className="font-display font-bold text-4xl mt-1">$720<span className="text-xl text-background/60">.40</span></div>
          <div className="flex items-center gap-1 text-xs text-primary mt-2 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" /> +18% vs semaine dernière
          </div>

          {/* Bars */}
          <div className="mt-5 flex items-end gap-2 h-32">
            {days.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <div className="w-full bg-primary rounded-t-lg transition-all" style={{ height: `${(d.v / max) * 100}%`, minHeight: 4 }} />
                <span className="text-[10px] text-background/60">{d.d}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-3">
          <Card icon={DollarSign} label="Aujourd'hui" value="$184.50" />
          <Card icon={Clock} label="Heures" value="6h 22" />
          <Card icon={TrendingUp} label="Courses" value="11" />
          <Card icon={DollarSign} label="Pourboires" value="$24.00" />
        </div>

        <div className="mt-4">
          <div className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-2">Courses récentes</div>
          {[
            { time: '15:42', from: 'Plateau', to: 'Mont-Royal', amt: 19.50 },
            { time: '14:08', from: 'Mile End', to: 'Centre-Ville', amt: 14.20 },
            { time: '12:31', from: 'Outremont', to: 'YUL', amt: 42.80 },
          ].map((r, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <div className="text-sm font-semibold">{r.from} → {r.to}</div>
                <div className="text-xs text-muted-foreground">{r.time}</div>
              </div>
              <div className="font-display font-bold">${r.amt}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 py-3 border-t border-border bg-background mb-[72px]">
        <button data-testid="cashout-btn" className="w-full py-4 rounded-full bg-primary text-primary-foreground font-semibold active:scale-95">
          Retirer $720.40 vers ma banque
        </button>
      </div>

      <DriverTabBar />
    </div>
  );
}

const Card = ({ icon: Icon, label, value }) => (
  <div className="bg-card border border-border rounded-2xl p-3">
    <Icon className="w-4 h-4 text-primary mb-2" />
    <div className="text-xs text-muted-foreground">{label}</div>
    <div className="font-display font-bold text-lg">{value}</div>
  </div>
);
