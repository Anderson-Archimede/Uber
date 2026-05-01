import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Car } from 'lucide-react';

export default function DriverSplash() {
  const navigate = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => navigate('/d/auth'), 1800);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="w-full h-full bg-foreground text-background flex flex-col items-center justify-center" data-testid="driver-splash">
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7 }} className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center">
          <Car className="w-8 h-8 text-primary-foreground" />
        </div>
        <div className="text-5xl font-display font-bold tracking-tighter">DRAVO</div>
        <div className="text-xs uppercase tracking-[0.4em] text-primary">Driver</div>
      </motion.div>
    </div>
  );
}
