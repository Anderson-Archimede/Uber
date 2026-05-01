import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, Download, FileText, MapPin, Star } from 'lucide-react';

export default function RideDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { rideHistory } = useApp();
  const ride = rideHistory.find(r => r.id === id) || rideHistory[0];

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="ride-detail-screen">
      <div className="px-5 pt-3 pb-2 flex items-center gap-3">
        <button data-testid="detail-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-display font-bold text-xl">Reçu · {ride.id}</h2>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-4">
        <div className="bg-card border border-border rounded-2xl p-5 mt-2">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{ride.date}</div>
          <div className="font-display font-bold text-3xl mt-1">${ride.price.toFixed(2)} <span className="text-xs text-muted-foreground">CAD</span></div>

          <div className="mt-5 flex items-start gap-3">
            <div className="flex flex-col items-center pt-1">
              <span className="w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-primary/20" />
              <span className="w-px h-10 bg-border my-1" />
              <span className="w-2.5 h-2.5 bg-secondary" />
            </div>
            <div className="flex-1 min-w-0 space-y-3">
              <div>
                <div className="text-xs text-muted-foreground">Départ · 14:23</div>
                <div className="font-semibold text-sm">{ride.from}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Arrivée · 14:51</div>
                <div className="font-semibold text-sm">{ride.to}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-4 mt-3 space-y-2 text-sm">
          <Row label="Catégorie" value={ride.vehicle} />
          <Row label="Distance" value="11.4 km" />
          <Row label="Durée" value="28 min" />
          <Row label="Chauffeur" value={ride.driver} />
          <Row label="Note du chauffeur" value={<><Star className="w-3 h-3 fill-primary text-primary inline mr-1" />5.0</>} />
        </div>

        <div className="bg-card border border-border rounded-2xl p-4 mt-3 space-y-2 text-sm">
          <Row label="Sous-total" value={`$${(ride.price - 1.5).toFixed(2)}`} />
          <Row label="Taxes" value="$1.50" />
          <Row label="Pourboire" value="$2.00" />
          <div className="border-t border-border pt-2 flex justify-between font-bold">
            <span>Total payé</span>
            <span className="font-display text-lg">${(ride.price + 2).toFixed(2)}</span>
          </div>
          <div className="text-xs text-muted-foreground">Carte Visa ···· 4242</div>
        </div>

        <button data-testid="download-receipt-btn" className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 rounded-full bg-secondary text-secondary-foreground font-semibold active:scale-95 transition">
          <Download className="w-4 h-4" /> Télécharger le reçu PDF
        </button>

        <button data-testid="report-issue-btn" className="w-full mt-2 flex items-center justify-center gap-2 py-3.5 rounded-full border border-border font-semibold active:scale-95 transition">
          <FileText className="w-4 h-4" /> Signaler un problème
        </button>
      </div>
    </div>
  );
}

const Row = ({ label, value }) => (
  <div className="flex justify-between">
    <span className="text-muted-foreground">{label}</span>
    <span className="font-semibold">{value}</span>
  </div>
);
