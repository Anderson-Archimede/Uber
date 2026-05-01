import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => navigate('/onboarding'), 2000);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="w-full h-full bg-primary flex flex-col items-center justify-center" data-testid="splash-screen">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="flex flex-col items-center gap-3"
      >
        <div className="text-7xl font-display font-bold text-primary-foreground tracking-tighter">DRAVO</div>
        <div className="text-xs uppercase tracking-[0.4em] text-primary-foreground/70">Mobility · Canada</div>
      </motion.div>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 80 }}
        transition={{ delay: 0.8, duration: 1.2 }}
        className="h-0.5 bg-primary-foreground/40 mt-12"
      />
    </div>
  );
}
