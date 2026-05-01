import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, Upload, CheckCircle2, FileText, IdCard, ShieldCheck, Camera, Car } from 'lucide-react';

export default function DriverDocs() {
  const navigate = useNavigate();
  const { t } = useApp();

  const [docs, setDocs] = useState([
    { id: 'license', name: t('license'), icon: IdCard, status: 'pending' },
    { id: 'insurance', name: t('insurance'), icon: ShieldCheck, status: 'pending' },
    { id: 'registration', name: t('registration'), icon: FileText, status: 'pending' },
    { id: 'background', name: t('background'), icon: ShieldCheck, status: 'pending' },
    { id: 'photo', name: t('photo'), icon: Camera, status: 'pending' },
  ]);

  const upload = (id) => {
    setDocs(prev => prev.map(d => d.id === id ? { ...d, status: 'uploaded' } : d));
  };

  const allUploaded = docs.every(d => d.status === 'uploaded');

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="driver-docs-screen">
      <div className="px-5 pt-3 pb-2 flex items-center gap-3">
        <button data-testid="docs-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-display font-bold text-xl">{t('upload_docs')}</h2>
      </div>

      <div className="px-5 py-2">
        <div className="text-xs text-muted-foreground">Étape 2 / 3</div>
        <div className="mt-1.5 h-1.5 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-primary transition-all" style={{ width: `${(docs.filter(d => d.status === 'uploaded').length / docs.length) * 100}%` }} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-3 space-y-2.5">
        {docs.map(d => (
          <div key={d.id} className="flex items-center gap-3 p-4 rounded-2xl bg-card border border-border">
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${d.status === 'uploaded' ? 'bg-primary/15 text-primary' : 'bg-muted text-foreground'}`}>
              {d.status === 'uploaded' ? <CheckCircle2 className="w-5 h-5" /> : <d.icon className="w-5 h-5" />}
            </div>
            <div className="flex-1">
              <div className="font-semibold text-sm">{d.name}</div>
              <div className={`text-xs ${d.status === 'uploaded' ? 'text-primary' : 'text-muted-foreground'}`}>
                {d.status === 'uploaded' ? '✓ Téléversé' : 'Requis'}
              </div>
            </div>
            <button
              data-testid={`upload-${d.id}`}
              onClick={() => upload(d.id)}
              disabled={d.status === 'uploaded'}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition ${d.status === 'uploaded' ? 'bg-muted text-muted-foreground' : 'bg-foreground text-background active:scale-95'}`}
            >
              {d.status === 'uploaded' ? 'Modifier' : <><Upload className="w-3.5 h-3.5" /> Téléverser</>}
            </button>
          </div>
        ))}
      </div>

      <div className="px-5 py-3 border-t border-border bg-background">
        <button
          data-testid="docs-submit-btn"
          onClick={() => navigate('/d/pending')}
          disabled={!allUploaded}
          className="w-full py-4 rounded-full bg-primary text-primary-foreground font-semibold active:scale-95 disabled:opacity-40 transition"
        >
          {t('submit_for_review')} ({docs.filter(d => d.status === 'uploaded').length}/{docs.length})
        </button>
      </div>
    </div>
  );
}
