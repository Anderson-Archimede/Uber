import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, Camera, Home } from 'lucide-react';

export default function ProfileCreation() {
  const navigate = useNavigate();
  const { t, updateUser, user } = useApp();
  const [first, setFirst] = useState(user.firstName || '');
  const [last, setLast] = useState(user.lastName || '');
  const [email, setEmail] = useState(user.email || '');

  const submit = () => {
    if (!first || !last || !email) return;
    updateUser({ firstName: first, lastName: last, email });
    navigate('/p/home');
  };

  return (
    <div className="w-full h-full flex flex-col bg-background" data-testid="profile-creation-screen">
      <div className="px-5 pt-2 pb-4 flex items-center justify-between">
        <button onClick={() => navigate(-1)} data-testid="profile-back" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center active:scale-95">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button data-testid="profile-create-home" onClick={() => navigate('/')} className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-muted text-xs font-semibold active:scale-95 transition">
          <Home className="w-3.5 h-3.5" /> Accueil
        </button>
      </div>

      <div className="flex-1 px-7 pt-2 overflow-y-auto no-scrollbar">
        <div className="text-2xl font-display font-bold tracking-tighter text-primary mb-3">DRAVO</div>
        <h1 className="font-display font-bold text-3xl leading-tight">{t('profile_create_title')}</h1>
        <p className="text-muted-foreground text-[15px] mt-2">{t('profile_create_desc')}</p>

        <div className="mt-8 flex justify-center">
          <button data-testid="profile-avatar-btn" className="relative">
            <div className="w-24 h-24 rounded-full bg-muted border-2 border-dashed border-border flex items-center justify-center overflow-hidden">
              <img src={user.avatar} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
              <Camera className="w-4 h-4" />
            </div>
          </button>
        </div>

        <div className="mt-8 space-y-4">
          <Field testid="firstname-input" label={t('first_name')} value={first} onChange={setFirst} placeholder="Alex" />
          <Field testid="lastname-input" label={t('last_name')} value={last} onChange={setLast} placeholder="Lavoie" />
          <Field testid="email-input" label={t('email')} value={email} onChange={setEmail} placeholder="alex@dravo.ca" type="email" />
        </div>
      </div>

      <div className="px-7 py-6">
        <button
          data-testid="profile-continue-btn"
          onClick={submit}
          disabled={!first || !last || !email}
          className="w-full py-4 rounded-full bg-primary text-primary-foreground font-semibold active:scale-95 disabled:opacity-40 transition"
        >
          {t('continue')}
        </button>
      </div>
    </div>
  );
}

const Field = ({ testid, label, value, onChange, placeholder, type = 'text' }) => (
  <div>
    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
    <input
      data-testid={testid}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="mt-1.5 w-full rounded-2xl border border-border bg-card px-4 py-3.5 text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition"
    />
  </div>
);
