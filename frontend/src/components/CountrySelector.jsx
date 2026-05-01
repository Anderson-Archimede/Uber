import React, { useState, useRef, useEffect } from 'react';
import { Search, Check, ChevronDown, X } from 'lucide-react';
import { COUNTRIES } from '../utils/countries';
import { motion, AnimatePresence } from 'framer-motion';

export const CountrySelector = ({ value, onChange, testid = 'country-selector' }) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const ref = useRef(null);

  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const filtered = COUNTRIES.filter(c =>
    !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.dial.includes(search) || c.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative" ref={ref}>
      <button
        data-testid={testid}
        type="button"
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 px-2 py-3 border-r border-border hover:bg-muted/50 transition rounded-l-2xl"
      >
        <span className="text-2xl">{value.flag}</span>
        <span className="font-semibold text-sm">{value.dial}</span>
        <ChevronDown className={`w-4 h-4 text-muted-foreground transition ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2 w-[300px] bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
            style={{ zIndex: 1500 }}
            data-testid="country-dropdown"
          >
            <div className="p-2 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <input
                  data-testid="country-search"
                  autoFocus
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Rechercher un pays…"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-muted text-sm focus:ring-2 focus:ring-primary transition"
                />
              </div>
            </div>
            <div className="max-h-72 overflow-y-auto no-scrollbar">
              {filtered.map(c => (
                <button
                  key={c.code}
                  data-testid={`country-${c.code}`}
                  onClick={() => { onChange(c); setOpen(false); setSearch(''); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-muted transition text-left"
                >
                  <span className="text-xl">{c.flag}</span>
                  <span className="flex-1 text-sm font-medium truncate">{c.name}</span>
                  <span className="text-xs text-muted-foreground font-mono">{c.dial}</span>
                  {c.code === value.code && <Check className="w-3.5 h-3.5 text-primary" />}
                </button>
              ))}
              {filtered.length === 0 && (
                <div className="px-3 py-6 text-center text-muted-foreground text-sm">Aucun pays trouvé</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
