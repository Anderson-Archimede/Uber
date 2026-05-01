import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { translations } from '../i18n/translations';

const AppContext = createContext(null);

const initialUser = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  role: 'passenger',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
  rating: 4.92,
  joinedAt: '2024',
};

const initialRide = {
  pickup: { label: '', lat: 45.5017, lng: -73.5673 },
  destination: { label: '', lat: 45.5088, lng: -73.5878 },
  vehicle: null,
  price: 0,
  eta: 0,
  status: 'idle',
  paymentMethod: 'card',
  distance: 0,
};

const initialDriver = {
  name: 'Marc Tremblay',
  rating: 4.96,
  trips: 2847,
  car: 'Tesla Model 3',
  plate: 'ABC 123',
  color: 'Blanc',
  eta: 4,
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
  lat: 45.5040,
  lng: -73.5700,
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('dravo_user');
    return saved ? JSON.parse(saved) : initialUser;
  });
  const [ride, setRide] = useState(initialRide);
  const [driver, setDriver] = useState(initialDriver);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('dravo_dark') === '1');
  const [language, setLanguage] = useState(() => localStorage.getItem('dravo_lang') || 'fr');
  const [currentTab, setCurrentTab] = useState('home');
  const [notifications, setNotifications] = useState(true);
  const [paymentMethods, setPaymentMethods] = useState([
    { id: 1, type: 'visa', last4: '4242', name: 'Visa principale', isDefault: true },
    { id: 2, type: 'mastercard', last4: '8810', name: 'Mastercard', isDefault: false },
  ]);
  const [otpCode, setOtpCode] = useState('');
  const [rideHistory, setRideHistory] = useState([
    { id: 'R-7821', date: '12 Jan 2026', from: 'Plateau-Mont-Royal', to: 'Aéroport YUL', price: 42.50, vehicle: 'Confort', status: 'completed', driver: 'Marc T.' },
    { id: 'R-7754', date: '08 Jan 2026', from: 'Vieux-Montréal', to: 'Mile End', price: 14.80, vehicle: 'Eco', status: 'completed', driver: 'Sophie L.' },
    { id: 'R-7702', date: '03 Jan 2026', from: 'Westmount', to: 'Centre-Ville', price: 11.20, vehicle: 'Eco', status: 'completed', driver: 'David K.' },
    { id: 'R-7645', date: '28 Déc 2025', from: 'Outremont', to: 'Jean-Talon', price: 19.90, vehicle: 'Confort', status: 'cancelled', driver: 'Annie M.' },
  ]);
  const [auditLogs] = useState([
    { id: 1, time: '14:32:18', actor: 'admin@dravo.ca', action: 'DRIVER_APPROVED', target: 'driver_8821', ip: '142.115.22.10', severity: 'info' },
    { id: 2, time: '14:28:04', actor: 'system', action: 'PAYMENT_PROCESSED', target: 'ride_R-7821', ip: '-', severity: 'info' },
    { id: 3, time: '14:15:42', actor: 'support@dravo.ca', action: 'TICKET_RESOLVED', target: 'ticket_4421', ip: '142.115.22.5', severity: 'info' },
    { id: 4, time: '13:58:11', actor: 'user_2284', action: 'LOGIN_FAILED', target: 'auth_endpoint', ip: '24.225.111.40', severity: 'warning' },
    { id: 5, time: '13:42:33', actor: 'admin@dravo.ca', action: 'DRIVER_REJECTED', target: 'driver_8819', ip: '142.115.22.10', severity: 'warning' },
    { id: 6, time: '13:21:09', actor: 'system', action: 'SOS_TRIGGERED', target: 'ride_R-7820', ip: '-', severity: 'critical' },
    { id: 7, time: '12:45:00', actor: 'admin@dravo.ca', action: 'CONFIG_UPDATED', target: 'pricing_zones', ip: '142.115.22.10', severity: 'info' },
    { id: 8, time: '12:12:51', actor: 'driver_8800', action: 'DOCS_UPLOADED', target: 'verification_queue', ip: '64.112.20.5', severity: 'info' },
  ]);
  const [pendingDrivers, setPendingDrivers] = useState([
    { id: 'D-8821', name: 'Lucas Mercier', city: 'Montréal', submitted: '15 Jan 2026', docs: 5, status: 'pending', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face' },
    { id: 'D-8819', name: 'Émilie Roy', city: 'Toronto', submitted: '14 Jan 2026', docs: 5, status: 'pending', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face' },
    { id: 'D-8815', name: 'Hassan Ali', city: 'Vancouver', submitted: '14 Jan 2026', docs: 4, status: 'pending', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face' },
    { id: 'D-8810', name: 'Sarah Chen', city: 'Montréal', submitted: '13 Jan 2026', docs: 5, status: 'pending', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face' },
  ]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('dravo_dark', darkMode ? '1' : '0');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('dravo_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('dravo_user', JSON.stringify(user));
  }, [user]);

  const t = useCallback((key) => {
    const lang = translations[language] || translations.fr;
    return lang[key] || translations.fr[key] || key;
  }, [language]);

  const updateRide = (patch) => setRide(prev => ({ ...prev, ...patch }));
  const updateUser = (patch) => setUser(prev => ({ ...prev, ...patch }));
  const updateDriver = (patch) => setDriver(prev => ({ ...prev, ...patch }));
  const toggleDark = () => setDarkMode(d => !d);
  const toggleLanguage = () => setLanguage(l => l === 'fr' ? 'en' : 'fr');

  const completeCurrentRide = () => {
    const newRide = {
      id: `R-${Math.floor(Math.random() * 9000) + 1000}`,
      date: new Date().toLocaleDateString(language === 'fr' ? 'fr-CA' : 'en-CA', { day: '2-digit', month: 'short', year: 'numeric' }),
      from: ride.pickup.label || 'Position actuelle',
      to: ride.destination.label || 'Destination',
      price: ride.price,
      vehicle: ride.vehicle?.name || 'Eco',
      status: 'completed',
      driver: driver.name.split(' ')[0],
    };
    setRideHistory(prev => [newRide, ...prev]);
  };

  const approveDriver = (id) => setPendingDrivers(prev => prev.map(d => d.id === id ? { ...d, status: 'approved' } : d));
  const rejectDriver = (id) => setPendingDrivers(prev => prev.map(d => d.id === id ? { ...d, status: 'rejected' } : d));

  const addPaymentMethod = (card) => {
    setPaymentMethods(prev => [...prev, { ...card, id: Date.now(), isDefault: false }]);
  };

  return (
    <AppContext.Provider value={{
      user, setUser, updateUser,
      ride, setRide, updateRide, completeCurrentRide,
      driver, setDriver, updateDriver,
      darkMode, toggleDark, setDarkMode,
      language, toggleLanguage, setLanguage, t,
      currentTab, setCurrentTab,
      notifications, setNotifications,
      paymentMethods, setPaymentMethods, addPaymentMethod,
      otpCode, setOtpCode,
      rideHistory, setRideHistory,
      auditLogs,
      pendingDrivers, approveDriver, rejectDriver,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
};
