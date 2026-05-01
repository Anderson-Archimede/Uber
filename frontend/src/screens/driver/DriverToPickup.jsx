import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { MapView } from '../../components/MapView';
import { Phone, MessageSquare, Navigation, X, AlertTriangle, Check, ArrowLeft, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CANCEL_REASONS = [
  { id: 'no_show', label: 'Client introuvable', desc: '5 min écoulées sans contact', penalty: 'Aucune si attente > 5 min' },
  { id: 'vehicle_issue', label: 'Problème véhicule', desc: 'Panne, pneu, alerte moteur', penalty: 'Aucune avec preuve photo' },
  { id: 'better_driver', label: 'Autre chauffeur mieux placé', desc: 'Recommandation système', penalty: 'Faible · -2 pts acceptation' },
  { id: 'schedule', label: 'Changement emploi du temps', desc: 'Urgence personnelle', penalty: 'Modérée · -5 pts acceptation' },
  { id: 'safety', label: 'Sécurité — incident', desc: 'Comportement préoccupant', penalty: 'Aucune · enquête déclenchée' },
  { id: 'other', label: 'Autre raison', desc: 'Précisez', penalty: 'Évalué cas par cas' },
];

// Mock driver penalty state
const getCurrentPenaltyLevel = (cancelsThisWeek) => {
  if (cancelsThisWeek === 0) return { level: 0, label: 'Aucune pénalité', color: 'primary', desc: 'Vous êtes en règle.' };
  if (cancelsThisWeek === 1) return { level: 1, label: 'Avertissement', color: 'secondary', desc: 'Note diminue de 0.05 pour 7 jours.' };
  if (cancelsThisWeek === 2) return { level: 2, label: 'Pénalité modérée', color: 'yellow', desc: 'Visibilité réduite 24h · -10$ bonus hebdo.' };
  if (cancelsThisWeek === 3) return { level: 3, label: 'Pénalité élevée', color: 'destructive', desc: 'Suspension 24h · pas de courses YUL.' };
  return { level: 4, label: 'Suspension 7 jours', color: 'destructive', desc: 'Compte gelé · contact RH obligatoire.' };
};

export default function DriverToPickup() {
  const navigate = useNavigate();
  const { t, driver, ride } = useApp();
  const [phase, setPhase] = useState('to_pickup'); // to_pickup -> arrived -> on_trip
  const [cancelOpen, setCancelOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState(null);
  const [confirmStep, setConfirmStep] = useState(0); // 0 = idle, 1 = first click "Êtes-vous sûr?", 2 = confirmed
  const [customReason, setCustomReason] = useState('');
  const [cancelDone, setCancelDone] = useState(false);
  const [thisWeekCancels] = useState(1); // mock: déjà 1 annulation cette semaine

  const next = () => {
    if (phase === 'to_pickup') setPhase('arrived');
    else if (phase === 'arrived') setPhase('on_trip');
    else navigate('/d/revenues');
  };

  const labels = {
    to_pickup: { title: 'En route vers le passager', cta: t('arrived') },
    arrived: { title: 'Arrivé · attente du passager', cta: t('start_trip') },
    on_trip: { title: 'Course en cours', cta: t('end_trip') },
  };

  // Cancel only available before trip starts (per Uber/Bolt UX)
  const canCancel = phase !== 'on_trip' && !cancelDone;
  const futurePenalty = getCurrentPenaltyLevel(thisWeekCancels + 1);
  const currentPenalty = getCurrentPenaltyLevel(thisWeekCancels);

  const proceedCancel = () => {
    if (confirmStep === 0) {
      setConfirmStep(1);
      // Auto-reset après 5s si pas confirmé
      setTimeout(() => setConfirmStep(s => s === 1 ? 0 : s), 5000);
      return;
    }
    // Confirmé
    setConfirmStep(2);
    setCancelDone(true);
    setTimeout(() => {
      setCancelOpen(false);
      navigate('/d/home');
    }, 2200);
  };

  const closeCancel = () => {
    setCancelOpen(false);
    setCancelReason(null);
    setConfirmStep(0);
    setCustomReason('');
  };

  return (
    <div className="w-full h-full bg-background flex flex-col relative" data-testid="driver-pickup-screen">
      <div className="absolute inset-0">
        <MapView center={[driver.lat, driver.lng]} zoom={14} pickup={ride.pickup} destination={phase === 'on_trip' ? ride.destination : undefined} driver={driver} showRoute />
      </div>

      <div className="absolute top-3 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-foreground text-background text-sm font-semibold shadow-lg" style={{ zIndex: 900 }}>
        {labels[phase].title}
      </div>

      {/* Cancel button — visible top-right after acceptance, before trip start */}
      {canCancel && (
        <button
          data-testid="driver-cancel-btn"
          onClick={() => setCancelOpen(true)}
          style={{ zIndex: 900 }}
          className="absolute top-3 right-3 w-11 h-11 rounded-full bg-card border border-destructive/30 text-destructive hover:bg-destructive hover:text-destructive-foreground transition flex items-center justify-center shadow-md active:scale-95"
          title="Annuler la course"
        >
          <X className="w-5 h-5" strokeWidth={2.5} />
        </button>
      )}

      <div className="mt-auto bg-card rounded-t-3xl border-t border-border p-5" style={{ zIndex: 1000 }}>
        <div className="flex items-center gap-3">
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80" alt="" className="w-12 h-12 rounded-full object-cover" />
          <div className="flex-1">
            <div className="font-display font-bold">Alex Lavoie</div>
            <div className="text-xs text-muted-foreground">Plateau-Mont-Royal · 4 min</div>
          </div>
          <button data-testid="driver-call-passenger" className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center"><Phone className="w-4 h-4" /></button>
          <button data-testid="driver-msg-passenger" onClick={() => navigate('/d/chat')} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center active:scale-95"><MessageSquare className="w-4 h-4" /></button>
        </div>

        <button data-testid="navigate-btn" className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-full border border-border font-semibold active:scale-95">
          <Navigation className="w-4 h-4" /> Naviguer
        </button>

        <button data-testid="phase-cta-btn" onClick={next} className="mt-2 w-full py-4 rounded-full bg-primary text-primary-foreground font-semibold active:scale-95">
          {labels[phase].cta}
        </button>
      </div>

      {/* Cancel modal — bottom sheet style */}
      <AnimatePresence>
        {cancelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-testid="driver-cancel-modal"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-end"
            style={{ zIndex: 1500 }}
            onClick={closeCancel}
          >
            <motion.div
              initial={{ y: 600 }}
              animate={{ y: 0 }}
              exit={{ y: 600 }}
              transition={{ type: 'spring', damping: 28, stiffness: 240 }}
              onClick={e => e.stopPropagation()}
              className="w-full bg-card rounded-t-3xl max-h-[88%] overflow-hidden flex flex-col"
            >
              {/* Step: Done */}
              {cancelDone ? (
                <div className="p-8 flex flex-col items-center text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 14 }}
                    className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mb-4"
                  >
                    <Check className="w-8 h-8" strokeWidth={3} />
                  </motion.div>
                  <div className="font-display font-bold text-2xl">Course annulée</div>
                  <div className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    Le passager a été notifié. {futurePenalty.level > 0 ? `Pénalité appliquée : ${futurePenalty.label}` : 'Aucune pénalité.'}
                  </div>
                </div>
              ) : (
                <>
                  {/* Header */}
                  <div className="p-5 border-b border-border flex items-center gap-3">
                    {cancelReason && (
                      <button data-testid="cancel-back" onClick={() => { setCancelReason(null); setConfirmStep(0); }} className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                    )}
                    <div className="flex-1">
                      <div className="text-xs uppercase tracking-wider text-destructive font-bold">Annuler la course</div>
                      <div className="font-display font-bold text-lg">{cancelReason ? 'Confirmer l\'annulation' : 'Choisir un motif'}</div>
                    </div>
                    <button data-testid="cancel-close" onClick={closeCancel} className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-5">
                    {/* Step 1: Choose reason */}
                    {!cancelReason && (
                      <>
                        {/* Current penalty status */}
                        <div className={`mb-4 p-3 rounded-2xl border ${currentPenalty.level === 0 ? 'border-primary/30 bg-primary/5' : 'border-yellow-500/30 bg-yellow-500/5'}`}>
                          <div className="flex items-center gap-2 text-xs font-semibold">
                            <Shield className={`w-3.5 h-3.5 ${currentPenalty.level === 0 ? 'text-primary' : 'text-yellow-700 dark:text-yellow-400'}`} />
                            Statut actuel : <span className={currentPenalty.level === 0 ? 'text-primary' : 'text-yellow-700 dark:text-yellow-400'}>{currentPenalty.label}</span>
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {thisWeekCancels} annulation{thisWeekCancels > 1 ? 's' : ''} cette semaine · {currentPenalty.desc}
                          </div>
                        </div>

                        <div className="space-y-2">
                          {CANCEL_REASONS.map(r => (
                            <button
                              key={r.id}
                              data-testid={`reason-${r.id}`}
                              onClick={() => setCancelReason(r)}
                              className="w-full flex items-start gap-3 p-3 rounded-2xl border border-border hover:border-destructive transition text-left active:scale-[0.99]"
                            >
                              <div className="flex-1">
                                <div className="font-semibold text-sm">{r.label}</div>
                                <div className="text-xs text-muted-foreground mt-0.5">{r.desc}</div>
                                <div className="text-[10px] uppercase tracking-wider text-destructive mt-1.5 font-semibold">{r.penalty}</div>
                              </div>
                              <ArrowLeft className="w-4 h-4 text-muted-foreground rotate-180 mt-1" />
                            </button>
                          ))}
                        </div>
                      </>
                    )}

                    {/* Step 2: Confirm with double-click */}
                    {cancelReason && (
                      <>
                        <div className="bg-muted rounded-2xl p-4 mb-4">
                          <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Motif sélectionné</div>
                          <div className="font-display font-bold text-base mt-1">{cancelReason.label}</div>
                          <div className="text-xs text-muted-foreground mt-1">{cancelReason.desc}</div>
                        </div>

                        {cancelReason.id === 'other' && (
                          <textarea
                            data-testid="cancel-custom-reason"
                            value={customReason}
                            onChange={e => setCustomReason(e.target.value)}
                            placeholder="Précisez la raison…"
                            rows={3}
                            className="w-full mb-4 px-4 py-3 rounded-2xl border border-border bg-background text-sm focus:ring-2 focus:ring-primary resize-none"
                          />
                        )}

                        {/* Future penalty preview */}
                        <div className={`p-4 rounded-2xl border-2 mb-4 ${
                          futurePenalty.color === 'primary' ? 'border-primary/40 bg-primary/5' :
                          futurePenalty.color === 'destructive' ? 'border-destructive/40 bg-destructive/5' :
                          futurePenalty.color === 'yellow' ? 'border-yellow-500/40 bg-yellow-500/5' :
                          'border-secondary/40 bg-secondary/5'
                        }`}>
                          <div className="flex items-center gap-2 mb-2">
                            <AlertTriangle className={`w-4 h-4 ${
                              futurePenalty.color === 'primary' ? 'text-primary' :
                              futurePenalty.color === 'destructive' ? 'text-destructive' :
                              futurePenalty.color === 'yellow' ? 'text-yellow-700 dark:text-yellow-400' :
                              'text-secondary'
                            }`} />
                            <span className="text-xs uppercase tracking-wider font-bold">Conséquence après annulation</span>
                          </div>
                          <div className="font-display font-bold text-base">{futurePenalty.label}</div>
                          <div className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{futurePenalty.desc}</div>
                          <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-2 font-mono">
                            Annulations cette semaine : {thisWeekCancels} → {thisWeekCancels + 1}
                          </div>
                        </div>

                        <div className="text-xs text-muted-foreground leading-relaxed">
                          Les annulations sont enregistrées dans votre dossier conformément à la politique DRAVO. Le passager sera notifié immédiatement et un nouveau chauffeur lui sera proposé.
                        </div>
                      </>
                    )}
                  </div>

                  {/* Footer actions */}
                  {cancelReason && (
                    <div className="p-5 border-t border-border space-y-2 bg-card">
                      <button
                        data-testid="confirm-cancel-btn"
                        onClick={proceedCancel}
                        disabled={cancelReason.id === 'other' && !customReason.trim()}
                        className={`w-full py-4 rounded-full font-bold transition active:scale-95 disabled:opacity-50 ${
                          confirmStep === 1
                            ? 'bg-destructive text-destructive-foreground sos-glow'
                            : 'bg-destructive/15 text-destructive border-2 border-destructive/40 hover:bg-destructive hover:text-destructive-foreground'
                        }`}
                      >
                        {confirmStep === 0 && 'Annuler la course'}
                        {confirmStep === 1 && '⚠️ Confirmer définitivement l\'annulation'}
                      </button>
                      {confirmStep === 1 && (
                        <div className="text-center text-xs text-destructive font-semibold">
                          Tapez à nouveau pour confirmer · auto-réinitialisation dans 5s
                        </div>
                      )}
                      <button
                        data-testid="abort-cancel-btn"
                        onClick={closeCancel}
                        className="w-full py-3 rounded-full bg-muted font-semibold text-foreground"
                      >
                        Garder la course
                      </button>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
