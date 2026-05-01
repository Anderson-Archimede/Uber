import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Home } from 'lucide-react';

const slides = [
  {
    img: 'https://images.unsplash.com/photo-1581993192873-bf02f8ed5874?w=900&q=80',
    titleKey: 'onboard_1_title',
    descKey: 'onboard_1_desc',
    accent: '#10B981',
  },
  {
    img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80',
    titleKey: 'onboard_2_title',
    descKey: 'onboard_2_desc',
    accent: '#3B82F6',
  },
  {
    img: 'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=900&q=80',
    titleKey: 'onboard_3_title',
    descKey: 'onboard_3_desc',
    accent: '#10B981',
  },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const { t } = useApp();
  const [idx, setIdx] = useState(0);

  const next = () => {
    if (idx < slides.length - 1) setIdx(idx + 1);
    else navigate('/auth/phone');
  };

  const slide = slides[idx];

  return (
    <div className="w-full h-full flex flex-col bg-background relative" data-testid="onboarding-screen">
      <button
        data-testid="onboard-home-btn"
        onClick={() => navigate('/')}
        className="absolute top-3 right-3 w-10 h-10 rounded-full bg-card/90 backdrop-blur border border-border shadow-md flex items-center justify-center z-30 active:scale-95"
      >
        <Home className="w-4 h-4" />
      </button>
      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={idx}
            src={slide.img}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 w-full h-full object-cover"
            alt=""
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      <div className="px-7 pb-8 pt-2 bg-background flex flex-col gap-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="font-display font-bold text-3xl text-foreground leading-tight">{t(slide.titleKey)}</h1>
            <p className="text-muted-foreground mt-3 leading-relaxed text-[15px]">{t(slide.descKey)}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-center gap-2">
          {slides.map((_, i) => (
            <div
              key={i}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: i === idx ? 28 : 8,
                background: i === idx ? slide.accent : 'hsl(var(--border))',
              }}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-3">
          <button
            data-testid="onboard-skip-btn"
            onClick={() => navigate('/auth/phone')}
            className="text-sm font-semibold text-muted-foreground px-4 py-3"
          >
            {t('skip')}
          </button>
          <button
            data-testid="onboard-next-btn"
            onClick={next}
            className="flex items-center gap-2 px-7 py-4 rounded-full bg-primary text-primary-foreground font-semibold active:scale-95 transition"
          >
            {idx === slides.length - 1 ? t('continue') : t('next')}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
