# DRAVO — Product Requirements Document

**Version**: 1.0 · MVP Prototype
**Date**: 15 Jan 2026
**Status**: ✅ Prototype interactif livré

---

## 1. Vision produit

DRAVO est une application de mobilité urbaine canadienne (Uber/Lyft-class) destinée aux marchés de Montréal, Toronto, Vancouver, et 9 autres villes canadiennes. L'objectif du prototype est de présenter LIVE à un client une expérience 100% interactive simulant les flows iOS, Android et la console admin web, avec vraies transitions, dark mode global, et carte temps réel.

## 2. Personas

- **Internaute** — Visite la landing page, télécharge l'app
- **Passager** — Réserve courses, suit en temps réel, paye, note
- **Chauffeur** — Téléverse documents, conduit, consulte revenus
- **Admin** — Valide chauffeurs, audite logs, supervise opérations

## 3. Architecture (prototype actuel)

- **Stack**: React 19 + Vite/CRA, Tailwind CSS, shadcn/ui, Framer Motion, React Router 7, Leaflet + OpenStreetMap (gratuit), Lucide-react icons
- **State**: Context API + localStorage (user, dark mode, langue, paiements, historique courses, drivers en attente)
- **i18n**: Translations FR/EN dans `/app/frontend/src/i18n/translations.js`
- **Pas de backend** — tout est mocké pour la démo (cf. `AppContext.js`)
- **URL preview**: https://dravo-proto.preview.emergentagent.com

## 4. Fonctionnalités livrées (Jan 2026)

### Passenger (18 écrans) ✅
- Landing desktop, Splash, Onboarding 3 slides
- Auth phone → OTP 6 boxes → Création profil
- Home avec carte Leaflet + bottom sheet draggable + tab bar
- Search destination avec suggestions
- Select vehicle (4 catégories: Eco, Confort, Premium, XL)
- Confirm ride avec promo, paiement, assurance
- Searching driver (radar animé, 4s) → Driver found (3.5s) → Ride in progress
- SOS modal avec compte à rebours 5s
- Ride complete (rating 5 étoiles + tip $0/$2/$5/$10)
- Ride history avec filtres + Receipt detail
- Profile, Payments, Add card (preview carte live), Settings, Support chat (bot)

### Driver (8 écrans) ✅
- Splash, Auth, Upload 5 documents
- Pending review animé
- Home avec online/offline toggle géant
- New ride request (auto-décline 15s)
- To pickup → Arrived → On trip phases
- Revenues avec chart hebdo

### Admin Web Console (3 écrans) ✅
- Dashboard avec KPIs, chart 7 jours, pending drivers, audit récent, live carte
- Driver validation (table avec approve/reject + modal détail)
- Audit logs (search + filtres sévérité)

### Système ✅
- 🌓 Dark mode instantané sur TOUS les écrans (CSS variables)
- 🌐 Toggle FR/EN (toutes les chaînes traduites)
- 🎬 Transitions 300ms ease-out (push routes), spring (modals/sheets)
- 📱 iPhone 14 Pro frame (390×844) avec notch + home indicator
- 🖥️ Admin desktop responsive (1440+)
- 🗺️ Vraie carte Leaflet + OSM tiles (filtre dark mode appliqué)
- ✋ Bottom sheet draggable (3 variants: collapsed/half/expanded)
- 📄 **Téléchargement PDF du reçu** (jsPDF) avec entête vert DRAVO, taxes TPS+TVQ, mention PIPEDA/Loi 25

## 5. Documents techniques
- `/app/DRAVO_TECH_DOCS.md` — **8 sections** :
  - Page 00 — Design System (couleurs, typo, composants, motion)
  - Page 01 — Passenger Flow (23 écrans + diagramme)
  - Page 02 — Driver Flow (8 écrans + diagramme)
  - Page 03 — Admin Console (3 écrans)
  - **Page 04 — Conformité** : PIPEDA, Loi 25 (QC), MTQ/CTQ, PCI-DSS niveau 1, politique de rétention détaillée, GDPR/CCPA/AODA/Bill C-27
  - Page 05 — Architecture & Diagrammes (client/serveur ASCII + 5 séquences Mermaid)
  - Page 06 — **4 Algorithmes principaux** : Driver Matching, ETA Calculation, Payment Processing, Audit Logging (avec hash-chain) + 3 algos complémentaires (Fraud Check, Géofencing YUL, SOS)
  - Page 07 — Variables & Interactions (state, événements, auto-tests)

## 6. Tests
- ✅ Testing agent: 100% success rate (28+ écrans)
- ✅ Tous les data-testid présents
- ✅ Aucune erreur console
- ✅ Dark mode + langue toggles confirmés

## 7. Backlog (next iterations)

### P0 — Avant production
- Backend FastAPI + MongoDB (auth JWT, courses, paiements)
- Intégration Stripe pour paiements réels
- WebSockets pour live tracking chauffeur

### P1 — Améliorations UX
- Onboarding driver avec vrais scans de documents (OCR)
- Push notifications (APNs/FCM)
- Apple Pay / Google Pay réels
- Géofencing aéroport (queue YUL)

### P2 — Croissance
- Programme de fidélité (récompenses)
- Parrainage utilisateurs
- Mode multi-stop (3+ destinations)
- Réservation à l'avance
- DRAVO Eats (livraison)

## 8. Métriques clés
- Disponibilité API cible: 99.95%
- ETA moyen: < 4 min
- Acceptation chauffeur: > 95%
- NPS cible: > 60

---

*Maintenu par l'équipe produit DRAVO · Montréal*
