import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, Download, FileText, MapPin, Star, Home } from 'lucide-react';
import { jsPDF } from 'jspdf';

export default function RideDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { rideHistory, user } = useApp();
  const ride = rideHistory.find(r => r.id === id) || rideHistory[0];

  const downloadPDF = () => {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const total = ride.price + 2;

    // Header
    doc.setFillColor(16, 185, 129);
    doc.rect(0, 0, 210, 30, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('DRAVO', 20, 18);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('Reçu officiel · DRAVO Mobility Inc.', 20, 24);

    // Ride info
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    doc.text(`Reçu n°: ${ride.id}`, 20, 45);
    doc.text(`Date: ${ride.date}`, 20, 52);
    doc.text(`Passager: ${user.firstName || 'Alex'} ${user.lastName || 'Lavoie'}`, 20, 59);
    doc.text(`Chauffeur: ${ride.driver}`, 20, 66);

    // Trip
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('Trajet', 20, 80);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text(`Départ: ${ride.from}`, 20, 88);
    doc.text(`Arrivée: ${ride.to}`, 20, 95);
    doc.text(`Catégorie: ${ride.vehicle}`, 20, 102);
    doc.text(`Distance: 11.4 km · Durée: 28 min`, 20, 109);

    // Pricing
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('Détails du paiement', 20, 125);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text(`Sous-total:`, 20, 134);
    doc.text(`$${(ride.price - 1.5).toFixed(2)} CAD`, 170, 134, { align: 'right' });
    doc.text(`Taxes (TPS+TVQ):`, 20, 141);
    doc.text(`$1.50 CAD`, 170, 141, { align: 'right' });
    doc.text(`Pourboire:`, 20, 148);
    doc.text(`$2.00 CAD`, 170, 148, { align: 'right' });

    doc.setLineWidth(0.3);
    doc.line(20, 154, 190, 154);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(`Total payé:`, 20, 163);
    doc.text(`$${total.toFixed(2)} CAD`, 170, 163, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text('Carte Visa ···· 4242', 20, 172);

    // Footer
    doc.setFontSize(8);
    doc.text('DRAVO Mobility Inc. · 1234 Rue Saint-Denis, Montréal, QC H2J 2K9', 20, 280);
    doc.text('TVQ: 1234567890 · TPS: 9876543210 · Conforme PIPEDA / Loi 25', 20, 285);

    doc.save(`DRAVO-Recu-${ride.id}.pdf`);
  };

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="ride-detail-screen">
      <div className="px-5 pt-3 pb-2 flex items-center gap-3">
        <button data-testid="detail-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-display font-bold text-xl flex-1">Reçu · {ride.id}</h2>
        <button data-testid="detail-home" onClick={() => navigate('/p/home')} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <Home className="w-4 h-4" />
        </button>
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

        <button data-testid="download-receipt-btn" onClick={downloadPDF} className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 rounded-full bg-secondary text-secondary-foreground font-semibold active:scale-95 transition">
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
