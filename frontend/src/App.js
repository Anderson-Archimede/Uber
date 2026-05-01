import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { AppShell } from './components/AppShell';

// Passenger screens
import Landing from './screens/passenger/Landing';
import Splash from './screens/passenger/Splash';
import Onboarding from './screens/passenger/Onboarding';
import AuthPhone from './screens/passenger/AuthPhone';
import AuthOTP from './screens/passenger/AuthOTP';
import ProfileCreation from './screens/passenger/ProfileCreation';
import Home from './screens/passenger/Home';
import Drawer from './screens/passenger/Drawer';
import SearchDestination from './screens/passenger/SearchDestination';
import SelectVehicle from './screens/passenger/SelectVehicle';
import ConfirmRide from './screens/passenger/ConfirmRide';
import SearchingDriver from './screens/passenger/SearchingDriver';
import DriverFound from './screens/passenger/DriverFound';
import RideInProgress from './screens/passenger/RideInProgress';
import RideComplete from './screens/passenger/RideComplete';
import RideHistory from './screens/passenger/RideHistory';
import RideDetail from './screens/passenger/RideDetail';
import Profile from './screens/passenger/Profile';
import Payments from './screens/passenger/Payments';
import AddCard from './screens/passenger/AddCard';
import Settings from './screens/passenger/Settings';
import SupportChat from './screens/passenger/SupportChat';
import RideChat from './screens/passenger/RideChat';

// Driver screens
import DriverSplash from './screens/driver/DriverSplash';
import DriverAuth from './screens/driver/DriverAuth';
import DriverDocs from './screens/driver/DriverDocs';
import DriverPending from './screens/driver/DriverPending';
import DriverHome from './screens/driver/DriverHome';
import NewRideRequest from './screens/driver/NewRideRequest';
import DriverToPickup from './screens/driver/DriverToPickup';
import DriverRevenues from './screens/driver/DriverRevenues';
import DriverDrawer from './screens/driver/DriverDrawer';
import DriverProfile from './screens/driver/DriverProfile';

// Admin screens
import AdminDashboard from './screens/admin/AdminDashboard';
import DriverValidation from './screens/admin/DriverValidation';
import AuditLogs from './screens/admin/AuditLogs';
import RealTimeMap from './screens/admin/RealTimeMap';
import SecurityLogs from './screens/admin/SecurityLogs';
import PaymentAudit from './screens/admin/PaymentAudit';
import SupportTickets from './screens/admin/SupportTickets';
import UserManagement from './screens/admin/UserManagement';
import RideManagement from './screens/admin/RideManagement';

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, x: 24 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -16 }}
    transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
    className="w-full h-full"
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route path="/splash" element={<PageWrapper><Splash /></PageWrapper>} />
        <Route path="/onboarding" element={<PageWrapper><Onboarding /></PageWrapper>} />
        <Route path="/auth/phone" element={<PageWrapper><AuthPhone /></PageWrapper>} />
        <Route path="/auth/otp" element={<PageWrapper><AuthOTP /></PageWrapper>} />
        <Route path="/auth/profile" element={<PageWrapper><ProfileCreation /></PageWrapper>} />
        <Route path="/p/home" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/p/drawer" element={<PageWrapper><Drawer /></PageWrapper>} />
        <Route path="/p/search" element={<PageWrapper><SearchDestination /></PageWrapper>} />
        <Route path="/p/vehicle" element={<PageWrapper><SelectVehicle /></PageWrapper>} />
        <Route path="/p/confirm" element={<PageWrapper><ConfirmRide /></PageWrapper>} />
        <Route path="/p/searching" element={<PageWrapper><SearchingDriver /></PageWrapper>} />
        <Route path="/p/driver-found" element={<PageWrapper><DriverFound /></PageWrapper>} />
        <Route path="/p/ride" element={<PageWrapper><RideInProgress /></PageWrapper>} />
        <Route path="/p/complete" element={<PageWrapper><RideComplete /></PageWrapper>} />
        <Route path="/p/history" element={<PageWrapper><RideHistory /></PageWrapper>} />
        <Route path="/p/history/:id" element={<PageWrapper><RideDetail /></PageWrapper>} />
        <Route path="/p/profile" element={<PageWrapper><Profile /></PageWrapper>} />
        <Route path="/p/payments" element={<PageWrapper><Payments /></PageWrapper>} />
        <Route path="/p/payments/add" element={<PageWrapper><AddCard /></PageWrapper>} />
        <Route path="/p/settings" element={<PageWrapper><Settings /></PageWrapper>} />
        <Route path="/p/support" element={<PageWrapper><SupportChat /></PageWrapper>} />
        <Route path="/p/chat" element={<PageWrapper><RideChat /></PageWrapper>} />

        {/* Driver */}
        <Route path="/d" element={<PageWrapper><DriverSplash /></PageWrapper>} />
        <Route path="/d/auth" element={<PageWrapper><DriverAuth /></PageWrapper>} />
        <Route path="/d/docs" element={<PageWrapper><DriverDocs /></PageWrapper>} />
        <Route path="/d/pending" element={<PageWrapper><DriverPending /></PageWrapper>} />
        <Route path="/d/home" element={<PageWrapper><DriverHome /></PageWrapper>} />
        <Route path="/d/request" element={<PageWrapper><NewRideRequest /></PageWrapper>} />
        <Route path="/d/pickup" element={<PageWrapper><DriverToPickup /></PageWrapper>} />
        <Route path="/d/revenues" element={<PageWrapper><DriverRevenues /></PageWrapper>} />
        <Route path="/d/profile" element={<PageWrapper><DriverProfile /></PageWrapper>} />
        <Route path="/d/drawer" element={<PageWrapper><DriverDrawer /></PageWrapper>} />
        <Route path="/d/chat" element={<PageWrapper><RideChat /></PageWrapper>} />

        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/drivers" element={<DriverValidation />} />
        <Route path="/admin/audit" element={<AuditLogs />} />
        <Route path="/admin/map" element={<RealTimeMap />} />
        <Route path="/admin/users" element={<UserManagement />} />
        <Route path="/admin/rides" element={<RideManagement />} />
        <Route path="/admin/security" element={<SecurityLogs />} />
        <Route path="/admin/payments" element={<PaymentAudit />} />
        <Route path="/admin/tickets" element={<SupportTickets />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppShell>
          <AnimatedRoutes />
        </AppShell>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
