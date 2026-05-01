# DRAVO — Product Requirements Document

**Version**: 1.3 · Prototype interactif enrichi
**Dernière MAJ**: 15 Jan 2026
**URL**: https://dravo-proto.preview.emergentagent.com

---

## 1. Vision produit
DRAVO — application canadienne de mobilité urbaine (Uber/Lyft-class). Prototype React 100% interactif pour démo client LIVE.

## 2. Personas
- Internaute · Passager · Chauffeur · Admin

## 3. Stack
React 19, Tailwind, shadcn/ui, framer-motion, Leaflet + OSM, jsPDF, lucide-react · Frontend-only · Aucun backend · Données mockées via Context API + localStorage.

## 4. Fonctionnalités livrées

### Itération 1 · MVP (29 écrans)
- Landing + Splash + Onboarding (3) + Auth Phone/OTP + Profile Creation
- Home/Map (Leaflet) + Drawer + Search + Select Vehicle + Confirm + Searching + Driver Found + Ride In Progress + SOS + Complete (rating + tip)
- History + Receipt + Profile + Payments + Add Card + Settings + Support Chat
- Driver : Splash + Auth + Docs + Pending + Home (online toggle) + New Ride + To Pickup + Revenues
- Admin : Dashboard + Driver Validation + Audit Logs
- Dark mode instantané + Toggle FR/EN
- Bottom sheet draggable 3 états, radar animé, SOS glow

### Itération 2 · PDF + Docs
- Téléchargement PDF du reçu (jsPDF) avec taxes TPS+TVQ, mention PIPEDA
- Doc technique 8 pages : Design System, flows, Conformité (PIPEDA + Loi 25 + MTQ + PCI-DSS + rétention), Architecture + 5 diagrammes Mermaid, 4 algorithmes principaux (Driver Matching, ETA, Payment Processing, Audit Logging hash-chain)

### Itération 3 · 4 écrans admin
- `/admin/map` — Carte temps réel (10 chauffeurs bougent live)
- `/admin/security` — Logs sécurité (KPIs dynamiques, MFA, IPs)
- `/admin/payments` — Audit paiements (8 tx avec 3DS/fraude)
- `/admin/tickets` — Support avec chat en temps réel

### Itération 4 · UX modernisée
- 🎨 **Navbar landing repensée** : logo DRAVO vert + icône éclair, pilule de nav centrée, menu mobile hamburger, boutons FR/dark intégrés
- 🎨 **Admin console modernisée** : sidebar avec sections "Opérations" / "Finances & Sécurité", badges Live/4/3, status système (API/DB/WS), search avec hint ⌘K, profile dropdown complet, notif bell
- 🌍 **Auth internationale** : tabs Téléphone/Courriel avec 20 pays (🇨🇦 🇺🇸 🇫🇷 🇬🇧 🇩🇪 🇪🇸 🇮🇹 🇧🇪 🇨🇭 🇳🇱 🇵🇹 🇮🇪 🇲🇽 🇧🇷 🇦🇺 🇯🇵 🇮🇳 🇲🇦 🇹🇳 🇸🇳), recherche de pays, formatage auto adapté
- 📧 **Email/Gmail login** : tab Courriel + 3 OAuth (Gmail, Outlook, Apple)
- 🔐 **Code OTP visible** : panneau "Mode démo" affiche le code 6 chiffres généré avec bouton "Remplir" (auto-fill) et bouton copier
- 🏙️ **Section Villes** : 12 villes canadiennes (Montréal, Toronto, Vancouver, Québec, Ottawa, Calgary, Edmonton, Winnipeg, Halifax, Gatineau + 2 "bientôt") avec photos, nombre de chauffeurs, badge Live/Bientôt
- 🏠 **Boutons Accueil** partout : settings-home, payments-home, support-home, detail-home, addcard-home, onboard-home-btn, profile-create-home, otp-home, auth-home-btn

## 5. Tests
- Testing agent v3 : iteration_1 100% · iteration_2 94% · iteration_3 **98%**
- Tous les data-testid présents · Dark mode + langue + PDF + navigation OK

## 6. Backlog
### P0 (prod)
- Backend FastAPI + MongoDB + Stripe + Twilio SMS + SendGrid
- WebSockets réels pour tracking + live admin map
### P1
- Programme de fidélité + Parrainage
- Multi-stop + Réservation à l'avance
### P2
- DRAVO Eats · Apple/Google Pay natifs

## 7. Docs
- `/app/DRAVO_TECH_DOCS.md` — doc technique complète 8 pages
- `/app/memory/PRD.md` — ce document

---
*Maintenu par équipe DRAVO · Montréal 🇨🇦*
