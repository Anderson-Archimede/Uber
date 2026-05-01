# DRAVO — Product Requirements Document

**Version**: 1.5 · Prototype présentation client
**Date présentation**: 16 janvier 2026
**URL**: https://dravo-proto.preview.emergentagent.com

---

## Changelog v1.6 (Itération 7 — Navigation chauffeur + Logo cliquable)
- ✅ **DriverTabBar** : nouvelle barre de nav bottom (Accueil / Courses / Profil) sur DriverHome, DriverRevenues, DriverProfile
- ✅ **DriverDrawer** (hamburger ☰) : drawer dédié avec 7 entrées (Mon profil, Revenus, Mes courses, Mes documents, Paramètres, Support, Mode passager) + bouton déconnexion
- ✅ **DriverProfile** : nouvelle écran — hero gradient + stats jour, vehicle card, contact, badge vérification CTQ/MTQ
- ✅ **Logo DRAVO cliquable** → retour landing page (testid `brand-home-link`) depuis tous les écrans mobile

## Changelog v1.5 (Itération 6 — Système de chat intégré)
- ✅ **Chat Client ↔ Chauffeur** (`/p/chat` & `/d/chat`)
  - Composant unique `RideChat.jsx` détectant le rôle via l'URL
  - 6 réponses rapides côté passager · 6 côté chauffeur
  - Partage de position (mock GPS), envoi photo (image stock), accusés de réception (✓✓)
  - Réponse simulée auto ~1.6s · indicateur de saisie (typing)
  - Bandeau chiffrement E2E + auto-suppression 24h
  - Toggle son ON/OFF (Web Audio API) — bips outgoing/incoming
- ✅ **Chat SAV multi-niveaux** (`/p/support` & `/admin/tickets`)
  - **L1 IA** : 9 patterns FAQ avec mot-clés (remboursement, paiement, chauffeur, annulation, objet perdu, sécurité, OTP…) + 5 sujets-raccourcis
  - **L2 Humain SAV** : Sophie · escalade manuelle ou automatique
  - **L3 Admin Superviseur** : Marc-André · auto-escalade sur incidents sécurité
  - Stepper visuel L1→L2→L3 avec ring sur niveau actif
  - Côté Admin : KPI par niveau, file priorité (critique en haut + bordure rouge), filtres niveau, take-over, escalation, résolution, bulles couleur par rôle (vert/bleu/rouge)
  - Notifications sonores : nouveau ticket urgent · escalade · message reçu/envoyé

---

## Couverture des exigences de la présentation

### ✅ I — Objectif & contexte
- Contexte marché canadien (doc §I.1)
- Problématique existante — 8 points (doc §I.2)
- Solution DRAVO (doc §I.3)
- **Étude comparative** Uber/Lyft/Bolt/DRAVO — 12 critères (doc §I.4)

### ✅ II — Personas (4)
- Internaute (Sophie, 32 ans) · Passager (Alex, 28 ans) · Chauffeur (Marc, 45 ans) · Admin (Catherine, 38 ans)
- Chaque persona : contexte, objectifs, pain points, écrans DRAVO

### ✅ III — Besoins fonctionnels (10/10 implémentés)
1. Identification (phone 20 pays / email / Gmail OAuth + OTP)
2. Validation chauffeurs (5 docs + approve/reject + détail modal)
3. Géolocalisation temps réel (Leaflet + simulation + live map admin)
4. Journalisation (audit logs + security logs + hash-chain SHA-256)
5. Paiement électronique (Stripe UI + 3DS + fraud check)
6. Facturation / reçus (**PDF jsPDF conforme TPS/TVQ**)
7. Conservation données auditables (hash-chain + rétention par type)
8. Sécurité (chiffrement AES-256 + SOS + MFA + logs)
9. **Gestion utilisateurs** (suspendre/réactiver, profil, historique, stats, export CSV) — Itération 5
10. **Gestion courses + annulation manuelle SAV** (motif obligatoire, remboursement partiel/total, push 2 parties, audit log) — Itération 5
11. **Annulation course chauffeur** (4 motifs Uber-style + sécurité, pénalités progressives 5 niveaux, double-clic confirmation) — Itération 6
12. **Chat Client↔Chauffeur intégré** (`/p/chat`, `/d/chat`) — Itération 6
13. **Support multi-niveaux L1 IA → L2 Humain → L3 Admin** avec escalade manuelle & auto + sons — Itération 6

### ✅ IV — Besoins non fonctionnels
- **Performance** : latence < 200ms P95, 50k req/s, matching < 8s, offline, économiseur d'énergie
- **UI/UX** : Vert primaire + Bleu secondaire + Rouge tertiaire, dark/light instantané, Mobile First, FR/EN toggle
- **Résilience** : 5 scénarios de crise documentés (Cloudflare nov 2025, API géoloc, Stripe, AWS région, DDoS)
- **Administratif** : Conformité CTQ/MTQ native + PIPEDA + Loi 25 + PCI-DSS niveau 1 + RGPD + AODA + Bill C-27

### ✅ V — Conception complète
- Diagramme cas d'utilisation (Mermaid, 4 acteurs, 24 UC)
- **4 diagrammes de séquence** (booking, validation chauffeur, paiement, géoloc WS)
- **Diagramme de classes** (14 classes avec héritage User→Passenger/Driver/Admin)
- Diagramme d'activité (state machine complet passager)
- **Architecture logique** avec schéma ASCII complet :
  - Client mobile/web
  - CDN edge (Cloudflare + CloudFront)
  - API Gateway (Kong)
  - 9 microservices
  - Kafka event bus
  - PostgreSQL + MongoDB + Redis + S3
  - Snowflake data warehouse + Power BI
  - Realtime layer (WS + Pub/Sub + SSE)

### ✅ Data & Analytics (section VIII)
- Data warehouse Snowflake + dbt
- 4 dashboards Power BI
- **10 cron jobs** listés avec fréquence et action
- Background tasks (Celery/BullMQ queues)
- Stockage par type (7 technologies)

### ✅ Mode hors ligne (section V.2)
- Auth JWT cache
- OSM tiles pré-cachées
- IndexedDB historique
- Buffer positions + retry
- SOS via SMS natif

---

## Livraison prototype

**33 écrans répartis** :
- 1 landing desktop (premium, 4 sections, 12 villes)
- 18 passenger mobile (iPhone 14 Pro frame, flow complet)
- 8 driver mobile (flow complet incluant 5 docs upload)
- **9 admin desktop** (dashboard avec alertes + map live + drivers + tickets + payments + security + audit + **users + rides**)

**UX premium** :
- Logo DRAVO vert avec icône éclair partout
- Navbar landing repensé (pilule centrée, menu mobile hamburger)
- Admin console modernisé (sidebar 2 sections + badges + status système + profile dropdown + FR/dark)
- 20 pays pour auth internationale avec recherche
- OTP mode démo visible (Copier + Remplir auto)
- PDF téléchargeable jsPDF avec en-tête vert DRAVO + taxes
- Bouton Accueil sur 8 écrans profonds
- Dark mode instantané + FR/EN toggle sur 33 écrans

**Testing** :
- Iteration 1: 100%
- Iteration 2: 94%  
- Iteration 3: 98% (overlay admin corrigé)
- **Iteration 4 (finale): 96% · 0 bloqueurs · prêt pour démo**

---

## Script de démo client (10 min)

1. **Landing** (30s) : logo vert, scroll navbar → Fonctionnalités / Villes (12 cartes) / Chauffeurs CTA
2. **Flow passager complet** (4 min) :
   - Clic "Télécharger" → Splash → Onboarding 3 slides
   - Auth : tab **Email** → `alex@gmail.com` + boutons Gmail/Outlook/Apple
   - OTP : voir **Mode démo** avec code + bouton Remplir → auto-advance
   - Profile → Home (carte Leaflet Montréal) → "Où allez-vous?"
   - Search : choisir "Aéroport YUL" → Vehicle Confort → Confirm → Request
   - Searching (radar) → Driver found → Ride in progress (driver bouge)
   - **SOS** (démo spectaculaire avec glow rouge + countdown 5s)
   - Complete : 5 étoiles + 2$ tip → Submit
3. **Reçu PDF** (30s) : History → Ride R-7821 → Download → **vrai PDF se télécharge**
4. **Settings** (30s) : Dark mode toggle → tout change instantanément, FR/EN toggle
5. **Flow chauffeur** (2 min) : Drawer → Mode chauffeur → Auth → 5 docs → Pending animé → Home → **Online toggle vert géant** → New request (15s) → Accept → Pickup phases → Revenues (chart)
6. **Admin Console** (3 min) :
   - Dashboard : KPIs + chart + pending drivers + audit
   - Live map (10 chauffeurs qui bougent)
   - Validation : Approve un chauffeur
   - Tickets : ouvrir T-4421 + envoyer réponse
   - Payment audit : filtre `fraud_blocked` → transaction 220$
   - Security logs : MFA + IP + sévérité

---

## Documents livrés

- `/app/DRAVO_TECH_DOCS.md` — **dossier technique 12 sections** (I-XII)
- `/app/memory/PRD.md` — ce document

---

## Next steps (phase 2 production)

### P0 (2-3 mois)
- Backend FastAPI + MongoDB déployé sur AWS ca-central-1
- Intégrations réelles : Stripe Connect, Twilio SMS, SendGrid email, AWS Textract OCR
- WebSockets réels (Go + Redis Pub/Sub)
- Apps natives iOS (Swift) + Android (Kotlin)

### P1 (6 mois)
- Snowflake + Power BI + dbt
- Partenariats SAAQ + RCMP pour validation auto
- Multi-stop + réservation à l'avance

### P2 (12 mois)
- DRAVO Eats (livraison)
- Programme de fidélité
- Expansion 12 → 30 villes canadiennes

---
*Prêt pour présentation client · 16 janvier 2026*
