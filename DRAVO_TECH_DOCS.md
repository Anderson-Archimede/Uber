# DRAVO — Documentation technique complète

> **Application de mobilité urbaine canadienne**
> Prototype interactif React · Janvier 2026 · v1.0

---

## Sommaire

- [Page 00 — Design System](#page-00--design-system)
- [Page 01 — Passenger Flow](#page-01--passenger-flow)
- [Page 02 — Driver Flow](#page-02--driver-flow)
- [Page 03 — Admin Console](#page-03--admin-console)
- [Page 04 — Conformité (PIPEDA, Loi 25, MTQ, PCI-DSS)](#page-04--conformité)
- [Page 05 — Architecture & Diagrammes](#page-05--architecture--diagrammes)
- [Page 06 — Algorithmes (pseudo-code)](#page-06--algorithmes)
- [Page 07 — Variables & Interactions](#page-07--variables--interactions)

---

## Page 00 — Design System

### Couleurs

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| **Primary (Vert)** | `#10B981` | `#10B981` | Logo, Confirm, Register, online status |
| **Secondary (Bleu)** | `#3B82F6` | `#3B82F6` | Login, info, secondary CTAs |
| **Destructive (Rouge)** | `#EF4444` | `#EF4444` | SOS, Cancel, Reject, errors |
| **Background** | `#FAFAFA` | `#09090B` | Surface principale |
| **Foreground** | `#0A0A0A` | `#FAFAFA` | Texte principal |
| **Card** | `#FFFFFF` | `#18181B` | Cartes, modals, sheets |
| **Muted** | `#F3F4F6` | `#27272A` | Surfaces secondaires |
| **Border** | `#E5E7EB` | `#27272A` | Bordures, séparateurs |

Implémenté via CSS Variables HSL dans `index.css` — toggle dark instantané via `<html class="dark">`.

### Typographie

- **Headings**: `Bricolage Grotesque` (600/700/800) — letter-spacing -0.02em
- **Body**: `Manrope` (400/500/600/700)
- Échelle: `text-xs` (11) → `text-sm` (14) → `text-base` (16) → `h3` (20) → `h2` (24) → `h1` (32-48)

### Composants

| Composant | Spec |
|-----------|------|
| Button | `rounded-full px-6 py-3 font-semibold active:scale-95` |
| Input | `rounded-2xl border bg-card focus:ring-2 focus:ring-primary` |
| OTP | 6 boxes `w-12 h-14 rounded-2xl text-2xl font-bold` |
| Vehicle card | `border-2 rounded-2xl p-3` (border-primary si sélectionné) |
| Bottom sheet | `rounded-t-3xl shadow` + drag framer-motion (3 états: 140/360/640px) |
| Tab bar | `h-[72px] backdrop-blur-xl border-t` |
| Map marker | div circulaire 32×32 + ring blanc 3px |
| SOS modal | bg-destructive border-t-4 + animate-pulse |

### Motion

- **Route push**: 300ms ease-out, translate-x 24→0 + fade
- **Modal**: spring damping 26, stiffness 220
- **Bottom sheet**: spring damping 30, stiffness 250
- **Tap feedback**: `active:scale-95` (95ms)
- **Radar pulse**: 2s infinite ease-out
- **SOS glow**: 1.5s pulse box-shadow rouge

### Iconographie

`lucide-react` stroke-2px exclusivement — **aucun emoji** dans l'UI fonctionnelle.

---

## Page 01 — Passenger Flow

23 écrans · iPhone 14 Pro (390×844)

```
[Landing] ──"Télécharger"──▶ [Splash] ──2s──▶ [Onboarding 1/2/3]
                                                       │
                                                  [Auth Phone]
                                                       │
                                                   [Auth OTP] ──6 chiffres──▶
                                                       │
                                              [Profile Creation]
                                                       │
                                                  [Home / Map] ◀────────┐
                                                  /     │     \         │
                                          [Drawer]  [Search]  [Tab bar] │
                                                       │                 │
                                              [Select Vehicle]           │
                                                       │                 │
                                              [Confirm Ride]             │
                                                       │                 │
                                              [Searching · 4s]           │
                                                       │                 │
                                              [Driver Found · 3.5s]      │
                                                       │                 │
                                              [Ride In Progress]──┐      │
                                                       │          │      │
                                                  [SOS Modal]     │      │
                                                       │          │      │
                                              [Ride Complete]─────┘      │
                                                       │                 │
                                                       └─────────────────┘
                                                       
[Tab bar] ─▶ [Ride History] ─▶ [Ride Detail (PDF)]
[Tab bar] ─▶ [Profile] ─▶ [Payments] ─▶ [Add Card]
                       └─▶ [Settings] (dark + lang toggles)
                       └─▶ [Support Chat]
```

**Routes React Router**: `/`, `/splash`, `/onboarding`, `/auth/phone`, `/auth/otp`, `/auth/profile`, `/p/home`, `/p/drawer`, `/p/search`, `/p/vehicle`, `/p/confirm`, `/p/searching`, `/p/driver-found`, `/p/ride`, `/p/complete`, `/p/history`, `/p/history/:id`, `/p/profile`, `/p/payments`, `/p/payments/add`, `/p/settings`, `/p/support`

---

## Page 02 — Driver Flow

8 écrans · iPhone 14 Pro

```
[Driver Splash] ──1.8s──▶ [Driver Auth]
                                │
                          [Upload 5 docs] (license, insurance, registration, background, photo)
                                │
                          [Pending Review] (24-48h simulé)
                                │
                          [Driver Home] ◀──────────────┐
                          (toggle online/offline)      │
                                │ (4s online)          │
                          [New Ride Request] (15s)     │
                              /          \             │
                         [Decline]    [Accept]         │
                            │             │            │
                            └────────▶ [To Pickup]    │
                                          │            │
                                      [Arrived]        │
                                          │            │
                                      [On Trip]        │
                                          │            │
                                      [Revenues] ──────┘
```

**Routes**: `/d`, `/d/auth`, `/d/docs`, `/d/pending`, `/d/home`, `/d/request`, `/d/pickup`, `/d/revenues`

---

## Page 03 — Admin Console

3 écrans · Desktop 1440×1024

```
[Admin Dashboard]
   ├─ KPIs: courses 24h, drivers actifs, revenus, nouveaux
   ├─ Chart hebdomadaire
   ├─ Pending drivers (top 4) ──▶ [Driver Validation]
   ├─ Audit récent ──▶ [Audit Logs]
   └─ Live carte (847 courses)

[Driver Validation]
   ├─ Tableau filtre (all / pending / approved / rejected)
   ├─ Approve / Reject inline
   └─ Modal détail (5 docs status)

[Audit Logs]
   ├─ Search input (action / actor / target)
   ├─ Filtres sévérité (info / warning / critical)
   └─ Tableau monospace + export CSV
```

**Routes**: `/admin`, `/admin/drivers`, `/admin/audit`

---

## Page 04 — Conformité

### 4.1 PIPEDA (Personal Information Protection and Electronic Documents Act) · Canada

DRAVO se conforme aux 10 principes de la PIPEDA :

| Principe | Implémentation |
|----------|---------------|
| **1. Responsabilité** | Délégué à la protection des données (DPO) nommé : `dpo@dravo.ca` |
| **2. Détermination des fins** | Politique affichée à l'inscription, mise à jour notifiée |
| **3. Consentement** | Opt-in explicite OTP + cases consentement séparées (marketing, géoloc, partage tiers) |
| **4. Limitation collecte** | Seules les données nécessaires : nom, téléphone, courriel, paiement, position pendant course |
| **5. Limitation usage / conservation** | Position effacée 90 jours après course · données paiement tokenisées (Stripe) |
| **6. Exactitude** | Endpoint `/api/me` permet correction · audit trail des modifications |
| **7. Mesures de sécurité** | TLS 1.3, AES-256-GCM au repos, KMS, MFA admin, segmentation réseau, pen-tests trimestriels |
| **8. Transparence** | Politique de confidentialité publique + privacy hub `/privacy` |
| **9. Accès individuel** | Endpoint `/api/me/data-export` (JSON+PDF) — réponse < 30 jours |
| **10. Plaintes** | Formulaire dédié + escalation au Commissariat à la protection de la vie privée du Canada |

### 4.2 Loi 25 (Québec) — Renforcement de la protection des renseignements personnels

| Exigence | Statut |
|---------|--------|
| Consentement granulaire et explicite | ✅ Cases distinctes par finalité |
| Évaluation des facteurs relatifs à la vie privée (EFVP) | ✅ Réalisée pour chaque flux de données nouveau |
| Notification d'incident en < 72h | ✅ Process automatisé (PagerDuty + email CAI) |
| Droit à la portabilité des données | ✅ Export JSON via API |
| Droit à l'oubli (cessation de traitement) | ✅ Suppression complète sous 30 jours après vérification |
| Transferts hors Québec | ✅ EFVP + clauses contractuelles types |
| Identification d'un responsable Québec | ✅ Adresse 1234 Rue Saint-Denis, Montréal |

### 4.3 MTQ (Ministère des Transports du Québec)

DRAVO opère sous **permis de propriétaire de système de transport** délivré par la Commission des transports du Québec (CTQ).

- **Tarification réglementée** : tarifs minimum/maximum déclarés à la CTQ trimestriellement
- **Vérification chauffeurs** : permis Classe 5 valide depuis 1 an + casier judiciaire RCMP + dossier SAAQ vierge sur 3 ans
- **Inspection véhicule** : ≤ 7 ans, inspection annuelle obligatoire, signe distinctif DRAVO visible
- **Assurance** : couverture commerciale F.P.Q. n°5 (rideshare) jusqu'à 1M$ CAD
- **Données d'opérations** : transmission mensuelle des KPI à la CTQ (volume, plaintes, accidents)

### 4.4 PCI-DSS (Payment Card Industry · Data Security Standard)

DRAVO atteint le **niveau 1** (>6M transactions/an).

| Exigence PCI | Mesure |
|-------------|--------|
| Tokenisation des cartes | ✅ Aucune donnée carte ne touche nos serveurs · Stripe Connect uniquement |
| Réseau segmenté | ✅ DMZ paiements isolée (VPC dédié AWS) |
| Chiffrement transit | ✅ TLS 1.3, HSTS, certificate pinning sur mobiles |
| Logs accès | ✅ Audit trail immuable 1 an + WORM storage |
| Tests pénétration | ✅ Semestriels par tiers QSA agréé |
| ASV scans | ✅ Trimestriels (Trustwave) |
| Politique mots de passe | ✅ MFA obligatoire pour staff, rotation 90j |
| Attestation AOC | ✅ Renouvelée annuellement |

### 4.5 Politique de rétention des données

| Type de donnée | Rétention | Justification |
|----------------|-----------|---------------|
| Compte utilisateur actif | Tant qu'actif + 2 ans inactif | Réinscription / fraude |
| Position GPS pendant course | Transient (en mémoire) | Tracking live uniquement |
| Position GPS après course | 90 jours | Litiges, sécurité |
| Reçus / factures | 7 ans | Obligation fiscale CA/QC |
| Audit logs | 1 an minimum, jusqu'à 5 ans pour critical | Conformité, forensic |
| Documents chauffeur | Pendant emploi + 7 ans | Loi sur les normes du travail QC |
| Données paiement (PAN) | **Jamais stockées** | PCI-DSS — tokenisation Stripe |
| Communications support | 2 ans | Service client, formation IA |
| Cookies analytiques | 13 mois max | RGPD/Loi 25 |
| Backups chiffrés | 35 jours rolling | DR / BCP |

### 4.6 Conformité internationale (export)

- **GDPR** (UE) — pour visiteurs EU sur site web
- **CCPA** (Californie) — pour utilisateurs CA US
- **AODA** (Ontario) — accessibilité numérique WCAG 2.1 AA
- **Bill C-27** (futur) — préparation à la nouvelle Loi sur la protection de la vie privée des consommateurs

---

## Page 05 — Architecture & Diagrammes

### 5.1 Architecture client / serveur

```
┌──────────────────────────────────────────────────────────────────────┐
│                        CLIENTS (Mobile + Web)                         │
│   ┌────────────┐    ┌────────────┐    ┌─────────────────────┐       │
│   │  iOS App   │    │ Android App│    │ Admin Web Console   │       │
│   │  (Swift)   │    │  (Kotlin)  │    │ (React + Tailwind)  │       │
│   └─────┬──────┘    └──────┬─────┘    └──────────┬──────────┘       │
└─────────┼──────────────────┼──────────────────────┼──────────────────┘
          │                  │                      │
          └──────────┬───────┴──────────┬───────────┘
                     │                  │
                     ▼                  ▼
         ┌─────────────────────────────────────┐
         │      API Gateway (Kong + WAF)       │
         │  Rate limit · JWT · TLS 1.3 · mTLS  │
         └────────┬────────────────────────────┘
                  │
   ┌──────────────┼──────────────┬─────────────┬──────────────┐
   ▼              ▼              ▼             ▼              ▼
┌────────┐   ┌────────┐    ┌─────────┐   ┌─────────┐   ┌──────────┐
│ Auth   │   │Booking │    │Payments │   │ Geo /   │   │ Audit /  │
│Service │   │Service │    │Service  │   │Tracking │   │ Security │
│(Node)  │   │(Node)  │    │(Python) │   │(Go·WS)  │   │(Python)  │
└────┬───┘   └───┬────┘    └────┬────┘   └────┬────┘   └────┬─────┘
     │           │               │             │             │
     └───────────┴───────┬───────┴─────────────┴─────────────┘
                         ▼
              ┌─────────────────────┐
              │    Apache Kafka     │  (12 topics, replication 3)
              └────────┬────────────┘
                       │
       ┌───────────────┼──────────────┬──────────────┐
       ▼               ▼              ▼              ▼
   ┌─────────┐   ┌──────────┐   ┌─────────┐   ┌─────────────┐
   │PostgreSQL│  │  Redis   │   │MongoDB  │   │  S3 / R2    │
   │ (OLTP)   │  │(Sessions)│   │ (Audit) │   │(Documents)  │
   │  HA RDS  │  │ Cluster  │   │ Atlas   │   │   AES-256   │
   └──────────┘  └──────────┘   └─────────┘   └─────────────┘
```

### 5.2 Microservices

| Service | Tech | Responsabilité |
|---------|------|---------------|
| **Auth** | Node + Fastify | OTP SMS, JWT (RS256), MFA |
| **Booking** | Node + Fastify | Cycle de vie course, état machine |
| **Payments** | Python + FastAPI | Stripe Connect, factures, reçus PDF |
| **Geo / Tracking** | Go + WebSockets | Position 2Hz, géofencing |
| **Driver Validation** | Python | OCR (AWS Textract), SAAQ, RCMP |
| **Audit / Security** | Python | Append-only log, hash-chain, SIEM |
| **Notifications** | Node | APNs/FCM/SMS/Email |

### 5.3 Diagrammes Mermaid

#### Cas d'utilisation

```mermaid
graph TB
    Internet[Internaute]:::ext
    User[Passager]:::user
    Driver[Chauffeur]:::user
    Admin[Admin]:::user

    Internet -->|Visite| Landing[Landing page]
    Internet -->|Télécharge| Download[Téléchargement app]

    User -->|S'inscrit| Auth[Identification OTP]
    User -->|Réserve| Book[Commander course]
    User -->|Suit| Track[Géolocalisation temps réel]
    User -->|Paye| Pay[Paiement sécurisé]
    User -->|Reçoit| Receipt[Reçu PDF]
    User -->|Notifie| Sos[SOS · 911]

    Driver -->|S'inscrit| DAuth[Validation chauffeur]
    Driver -->|Téléverse| Docs[Documents · 5 pièces]
    Driver -->|Reçoit| Match[Match d'une course]
    Driver -->|Réalise| Trip[Course]
    Driver -->|Consulte| Earn[Revenus]

    Admin -->|Valide| Review[Validation chauffeurs]
    Admin -->|Audite| Audit[Audit logs]
    Admin -->|Pilote| Dash[Dashboard]
    Admin -->|Gère| Tickets[Tickets support]
```

#### Séquence — Réservation course

```mermaid
sequenceDiagram
    actor U as Passager
    participant App as App Mobile
    participant API as API Gateway
    participant Book as Booking Service
    participant Geo as Geo Service
    participant Match as Matching Engine
    participant D as Chauffeur

    U->>App: Saisit destination
    App->>API: POST /rides/estimate
    API->>Book: Calculer tarif (ETA algo)
    Book-->>App: Prix + ETA
    U->>App: Confirme
    App->>API: POST /rides
    API->>Book: Créer course (PENDING)
    Book->>Match: Trouver chauffeurs (Algo Matching)
    Match->>Geo: Lister disponibles dans 3km
    Geo-->>Match: 12 candidats
    Match->>D: Push notif (timeout 15s)
    D-->>Match: Accepter
    Book-->>App: WS · MATCHED
    Geo-->>App: Position chauffeur (2 Hz)
    D->>App: Démarre course
    Book->>App: État RIDE_IN_PROGRESS
    D->>App: Termine
    Book->>API: POST /payments/charge (Algo Payment)
    API-->>U: Reçu PDF + push
```

#### Séquence — Validation chauffeur

```mermaid
sequenceDiagram
    actor D as Chauffeur
    participant App as App Driver
    participant Val as Validation Service
    participant OCR as OCR Pipeline
    participant SAAQ
    participant RCMP
    participant Admin

    D->>Val: Upload 5 documents (multipart)
    Val->>OCR: Extraire infos permis
    OCR-->>Val: Numéro + expiration
    Val->>SAAQ: Vérifier permis Classe 5
    SAAQ-->>Val: Valide + clean
    Val->>RCMP: Background check
    RCMP-->>Val: Aucun antécédent
    Val->>Admin: Queue (priorité auto-score)
    Admin->>Val: Approve / Reject
    Val->>D: Push résultat
```

#### Séquence — Paiement

```mermaid
sequenceDiagram
    participant App as App Mobile
    participant Pay as Payments Service
    participant Stripe
    participant DB as PostgreSQL
    participant K as Kafka

    App->>Pay: POST /rides/{id}/complete
    Pay->>DB: SELECT carte tokenisée
    Pay->>Stripe: paymentIntents.create (idempotency-key)
    Stripe-->>Pay: succeeded · ch_xxx
    Pay->>DB: INSERT payment row
    Pay->>K: Event PAYMENT_PROCESSED
    K-->>Pay: Receipt service consume
    Pay-->>App: { status, receipt_url }
```

#### Séquence — Tracking temps réel (WebSockets)

```mermaid
sequenceDiagram
    participant DriverApp
    participant Geo as Geo Service (Go + WS)
    participant Redis as Redis Pub/Sub
    participant UserApp

    DriverApp->>Geo: WS connect (JWT)
    loop Toutes les 500ms
        DriverApp->>Geo: { lat, lng, heading, speed }
        Geo->>Redis: PUBLISH driver.{id}
    end
    UserApp->>Geo: WS subscribe ride.{id}
    Redis-->>Geo: Position update
    Geo-->>UserApp: { lat, lng, eta_recalc }
    UserApp->>UserApp: Update map + ETA
```

---

## Page 06 — Algorithmes

### Algorithme 1 — Driver Matching

**Objectif** : trouver le meilleur chauffeur pour une course en optimisant proximité, qualité et fiabilité.

```pseudo
function MATCH_DRIVER(ride):
    candidates = []
    drivers_nearby = GEO.query(
        center: ride.pickup,
        radius_km: 3,
        filters: { status: 'online', vehicle_type: ride.vehicle }
    )

    for driver in drivers_nearby:
        score = 0
        score += 100 - distance(driver.pos, ride.pickup) * 10   // proximité (max 100)
        score += driver.rating * 10                              // qualité (jusqu'à 50)
        score += driver.acceptance_rate * 0.5                    // fiabilité
        score -= driver.recent_cancels * 15                      // pénalité
        score -= driver.consecutive_hours * 2                    // anti-fatigue
        if driver.heading_towards(ride.pickup): score += 20      // bonus direction
        if driver.in_airport_queue and ride.pickup.is_airport:
            score += 200                                          // priorité file YUL
        candidates.append({ driver, score })

    candidates = SORT_DESC(candidates, by: 'score')

    // Offre cascadée : essayer top 3 en série
    for candidate in candidates[:3]:
        result = SEND_OFFER(candidate.driver, ride, timeout=15s)
        if result == 'accepted':
            AUDIT.log('RIDE_MATCHED', { ride, driver: candidate.driver, score })
            return candidate.driver
        if result == 'declined':
            driver.acceptance_rate -= 0.01

    AUDIT.log('NO_DRIVER_FOUND', { ride, attempts: 3 })
    return NULL
```

### Algorithme 2 — ETA Calculation

**Objectif** : calculer l'ETA (estimated time of arrival) pour deux usages — pickup ETA et trip ETA — en intégrant trafic temps réel.

```pseudo
function COMPUTE_ETA(origin, destination, current_time, mode='pickup'):
    // 1. Récupérer la route via routing engine (OSRM / Mapbox)
    route = ROUTING.shortest_path(origin, destination, profile='driving')
    base_duration_sec = route.duration

    // 2. Multiplicateur de trafic temps réel
    traffic_factor = TRAFFIC_API.factor(
        polyline: route.geometry,
        time: current_time
    )
    // ex: 1.0 = fluide, 1.4 = chargé, 2.0 = bouchon

    // 3. Multiplicateur historique (jour/heure)
    day_of_week = current_time.weekday()
    hour = current_time.hour
    historical_factor = HISTORICAL_MEDIAN[day_of_week][hour]
    // appris sur 90 jours par cellule géographique H3

    // 4. Multiplicateur météo
    weather = WEATHER_API.current(origin)
    weather_factor = 1.0
    if weather.condition == 'snow':       weather_factor = 1.5
    elif weather.condition == 'heavy_rain': weather_factor = 1.2
    elif weather.condition == 'fog':       weather_factor = 1.1

    // 5. Formule pondérée
    final_duration = base_duration_sec
                   * (0.6 * traffic_factor + 0.3 * historical_factor + 0.1 * weather_factor)

    // 6. Buffer de sécurité selon le mode
    if mode == 'pickup':
        final_duration += 60         // 1 min : temps que le chauffeur démarre
    elif mode == 'trip':
        final_duration *= 1.05       // 5% de marge

    // 7. Précision affichée — arrondi adaptatif
    if final_duration < 60:    return "moins d'1 min"
    if final_duration < 300:   return MIN(final_duration / 60)
    return ROUND_5MIN(final_duration / 60)

    // Recalcul live : appelé toutes les 30s pendant le trajet (algo 5 ci-dessous le déclenche)
```

### Algorithme 3 — Payment Processing

**Objectif** : charger le paiement de façon idempotente, gérer 3DS, traiter le pourboire, et notifier la facturation.

```pseudo
function PROCESS_PAYMENT(ride, user, tip=0):
    // Anti-doublon — clé d'idempotence basée sur ride_id + tentative
    idempotency_key = `pay_${ride.id}_${ride.payment_attempt}`

    if PAYMENT_LOCK.acquire(idempotency_key, ttl=120s) == false:
        return { status: 'already_processing' }

    try:
        // 1. Calcul du montant final
        subtotal = ride.fare
        taxes = subtotal * (TPS_RATE + TVQ_RATE)   // 0.05 + 0.09975
        total_cents = ROUND((subtotal + taxes + tip) * 100)

        // 2. Fraud check (Algorithme dédié)
        fraud_decision = FRAUD_CHECK(user, ride, total_cents)
        if fraud_decision == 'BLOCK':
            AUDIT.log('PAYMENT_BLOCKED_FRAUD', { ride, user })
            return { status: 'blocked' }

        // 3. Récupérer la méthode de paiement par défaut
        pm = DB.payment_methods.find({ user_id: user.id, is_default: true })
        if not pm:
            return { status: 'no_payment_method' }

        // 4. Créer l'intention Stripe
        intent_params = {
            amount: total_cents,
            currency: 'cad',
            customer: user.stripe_customer_id,
            payment_method: pm.stripe_pm_id,
            off_session: true,
            confirm: true,
            metadata: { ride_id: ride.id, driver_id: ride.driver_id, tip_cents: tip*100 },
            idempotency_key: idempotency_key,
        }

        if fraud_decision == 'CHALLENGE':
            intent_params.payment_method_options = { card: { request_three_d_secure: 'any' } }
            intent_params.off_session = false

        intent = STRIPE.payment_intents.create(intent_params)

        // 5. Gérer le résultat
        switch intent.status:
            case 'succeeded':
                DB.payments.insert({
                    ride_id: ride.id, user_id: user.id, driver_id: ride.driver_id,
                    amount_cents: total_cents, fee_cents: total_cents * 0.029 + 30,
                    stripe_charge_id: intent.latest_charge,
                    status: 'paid', created_at: NOW()
                })
                KAFKA.publish('payments.processed', { ride, intent })
                NOTIFY.passenger(user, 'receipt', ride)
                NOTIFY.driver(ride.driver, 'earnings_added', total_cents * 0.85)
                AUDIT.log('PAYMENT_PROCESSED', { ride, amount: total_cents })
                return { status: 'paid', receipt_url: build_receipt_url(ride) }

            case 'requires_action':
                NOTIFY.passenger(user, '3ds_challenge', { url: intent.next_action.redirect.url })
                return { status: 'challenge', redirect: intent.next_action.redirect.url }

            case 'requires_payment_method':
                ride.payment_attempt += 1
                NOTIFY.passenger(user, 'payment_failed_retry')
                return { status: 'failed_retry' }

            default:
                return { status: 'failed' }

    catch StripeError as e:
        AUDIT.log('PAYMENT_ERROR', { ride, error: e.message })
        return { status: 'error', message: e.message }
    finally:
        PAYMENT_LOCK.release(idempotency_key)
```

### Algorithme 4 — Audit Logging

**Objectif** : maintenir un journal d'audit immuable, chaîné par hash (tamper-evident), avec classification de sévérité automatique.

```pseudo
// Append-only log avec hash-chain — pour conformité PIPEDA / Loi 25 / SOC 2

class AuditEntry:
    id, timestamp, actor, action, target, payload, ip, user_agent
    severity     // info | warning | critical
    prev_hash    // hash de l'entrée précédente
    self_hash    // SHA-256 de tout le contenu

function AUDIT_LOG(actor, action, target, payload={}, request_context={}):
    // 1. Classification de sévérité
    severity = CLASSIFY_SEVERITY(action, payload)

    // 2. Construire l'entrée
    entry = {
        id: UUID(),
        timestamp: NOW_UTC_ISO8601(),
        actor: actor,                 // ex: 'admin@dravo.ca' | 'user_2284' | 'system'
        action: action,               // ex: 'DRIVER_APPROVED', 'LOGIN_FAILED', 'SOS_TRIGGERED'
        target: target,               // ex: 'driver_8821', 'ride_R-7820'
        payload: REDACT(payload),     // PII masquée (CC, SIN, password)
        ip: request_context.ip or '-',
        user_agent: request_context.user_agent or '-',
        severity: severity,
    }

    // 3. Hash-chain : référence à l'entrée précédente
    last = DB.audit_logs.find_last()
    entry.prev_hash = last ? last.self_hash : '0' * 64

    // 4. Calcul du hash actuel
    canonical = CANONICAL_JSON(entry)
    entry.self_hash = SHA256(canonical)

    // 5. Insertion atomique (append-only · WORM storage)
    DB.audit_logs.insert(entry)            // table avec UPDATE/DELETE révoqués au niveau SGBD
    S3_WORM.archive(entry)                 // mirror immuable 7 ans

    // 6. Routage temps réel selon sévérité
    if severity == 'critical':
        SIEM.send(entry)                   // Splunk / Datadog
        PAGER_DUTY.alert('SEC_TEAM', entry)
        if action == 'SOS_TRIGGERED':
            SAFETY_TEAM.email_immediate(entry)
    elif severity == 'warning':
        SIEM.send(entry)

    // 7. Métrique
    METRICS.increment('audit_logs_total', tags=[action, severity])

    return entry.id


function CLASSIFY_SEVERITY(action, payload):
    CRITICAL = ['SOS_TRIGGERED', 'PAYMENT_BLOCKED_FRAUD', 'ADMIN_ROLE_ESCALATED',
                'DATA_BREACH_DETECTED', 'PII_EXPORT', 'DRIVER_REJECTED',
                'BACKGROUND_CHECK_FAILED']
    WARNING  = ['LOGIN_FAILED', 'PAYMENT_FAILED', 'RIDE_CANCELLED_BY_DRIVER',
                'GEOFENCE_VIOLATION', 'RATE_LIMIT_EXCEEDED', '3DS_CHALLENGE']

    if action in CRITICAL: return 'critical'
    if action in WARNING:  return 'warning'

    // Heuristique : LOGIN_FAILED 5+ fois en 10 min => critical
    if action == 'LOGIN_FAILED':
        recent = DB.audit_logs.count_recent(actor=payload.actor, action='LOGIN_FAILED', minutes=10)
        if recent >= 5: return 'critical'

    return 'info'


// Vérification d'intégrité — exécutée chaque nuit
function VERIFY_AUDIT_CHAIN():
    entries = DB.audit_logs.iterate(order='asc')
    expected_prev = '0' * 64
    for entry in entries:
        if entry.prev_hash != expected_prev:
            ALERT_SECURITY('AUDIT_CHAIN_BROKEN', { broken_at: entry.id })
            return false
        recomputed = SHA256(CANONICAL_JSON(entry without 'self_hash'))
        if recomputed != entry.self_hash:
            ALERT_SECURITY('AUDIT_TAMPERED', { tampered_at: entry.id })
            return false
        expected_prev = entry.self_hash
    return true
```

### Algorithmes complémentaires (utilisés par les 4 principaux)

#### Fraud Check (utilisé par Algo 3)
```pseudo
function FRAUD_CHECK(user, ride, amount):
    risk = 0
    if user.payments_last_hour > 5:        risk += 30
    if user.different_cards_24h > 3:       risk += 40
    if distance(user.last_login_ip, request.ip) > 500_km
       and elapsed_minutes < 60:           risk += 50
    if device.fingerprint in BLACKLIST:    risk += 100
    if user.account_age_days < 1 and amount > 5000: risk += 25
    if user.country != card.country:       risk += 15

    if risk >= 100: return 'BLOCK'
    if risk >= 80:  return 'CHALLENGE'   // 3DS
    if risk >= 50:  return 'REVIEW'      // queue manuelle
    return 'PASS'
```

#### Géofencing aéroport (zone YUL)
```pseudo
function ENFORCE_AIRPORT_QUEUE(driver, position):
    YUL_POLYGON = [(45.467,-73.749), (45.474,-73.749),
                   (45.474,-73.733), (45.467,-73.733)]
    if POINT_IN_POLYGON(position, YUL_POLYGON):
        if driver not in airport_queue:
            airport_queue.enqueue(driver)
            NOTIFY(driver, "Position #" + airport_queue.size_for(driver))
        if driver.is_first() and HAS_PENDING_RIDE_AT_YUL():
            ASSIGN(driver, next_yul_ride)
            airport_queue.remove(driver)
    else:
        if driver in airport_queue:
            airport_queue.remove(driver)
            NOTIFY(driver, "Sortie de la zone · place perdue")
```

#### SOS d'urgence (déclenche AUDIT critical)
```pseudo
function TRIGGER_SOS(user, ride):
    AUDIT_LOG('system', 'SOS_TRIGGERED', ride.id, { user, position: GEO.last(user) })
    snapshot = build_evidence_snapshot(user, ride)
    EVIDENCE_VAULT.store(snapshot, retention_years=7)
    PARALLEL:
        for c in user.emergency_contacts:
            SMS.send(c, "🚨 ${user.name} a déclenché un SOS · ${share_url}")
        EMAIL.send(SAFETY_TEAM, snapshot)
    countdown = 5
    while countdown > 0:
        if user.cancels(): return
        SLEEP(1s); countdown -= 1
    TELCO.dial_911(snapshot.position, context=snapshot)
    PAYMENTS.hold(ride.payment_id)
```

---

## Page 07 — Variables & Interactions

### 7.1 Variables globales (Context React)

| Catégorie | Variable | Type | Persisté |
|-----------|----------|------|----------|
| **User** | firstName, lastName, phone, email, role, avatar, rating, joinedAt | string/number | localStorage |
| **Ride** | pickup{label,lat,lng}, destination{...}, vehicle, price, eta, status, paymentMethod, distance | object | session |
| **Driver** | name, rating, trips, car, plate, color, eta, avatar, lat, lng | object | session |
| **App** | darkMode, language, currentTab, notifications | bool/string | localStorage |
| **Payment** | paymentMethods[], default | array | session |
| **History** | rideHistory[] | array | session |
| **Audit** | auditLogs[] (8 mock entries) | array | session |
| **Validation** | pendingDrivers[] (4 mock entries) | array | session |

### 7.2 Interactions clés

| Interaction | Trigger | Action |
|-------------|---------|--------|
| Tap "Télécharger" landing | onClick | navigate(`/splash`) |
| Auto-advance splash | useEffect 2s | navigate(`/onboarding`) |
| OTP complet | useEffect 6 chiffres | navigate(`/auth/profile`) |
| Searching → found | useEffect 4s | navigate(`/p/driver-found`) |
| Driver found → ride | useEffect 3.5s | navigate(`/p/ride`) |
| Driver moving | setInterval 350ms | update position le long de la route |
| Bottom sheet drag | onDragEnd | snap collapsed/half/expanded |
| SOS countdown | useEffect 1s × 5 | call911 ou cancel |
| Online toggle driver | onClick | setOnline(true) → setTimeout 4s → navigate request |
| Dark mode toggle | onClick | toggle html.dark + localStorage |
| Lang toggle | onClick | setLanguage(fr↔en) → re-render |
| PDF download | onClick receipt | jsPDF.save("DRAVO-Recu-{id}.pdf") |
| Approve driver | onClick | updateDriver status="approved" |
| Audit search | onChange | filter(action+actor+target) |

### 7.3 Auto-tests recommandés

- ✅ Cypress E2E sur les 3 starting points (passenger, driver, admin)
- ✅ Visual regression sur dark/light × FR/EN (4 combinaisons par écran)
- ✅ Lighthouse CI : Perf > 90, A11y > 95, BP > 95
- ✅ axe-core sur chaque route

---

## Annexes

### A.1 Variables d'environnement
```
REACT_APP_BACKEND_URL=<url-passerelle-api>   # frontend
MONGO_URL=<...>                                # backend (futur)
DB_NAME=dravo
JWT_SECRET=<32-bytes>
STRIPE_SECRET_KEY=sk_live_...
SENDGRID_API_KEY=...
TWILIO_ACCOUNT_SID=...
S3_BUCKET=dravo-driver-docs
```

### A.2 Métriques cibles SLO

| Métrique | Cible |
|---------|-------|
| Disponibilité API | 99.95% |
| P95 latence /rides | < 250 ms |
| Temps moyen de matching | < 8 s |
| WS reconnexion | < 2 s |
| ETA précision | ± 1 min sur 90% |
| Taux de fraude bloquée | > 99% |
| Conformité audit | 100% (intégrité chain) |

### A.3 Stack résumé

- **Frontend** : React 19, Tailwind, shadcn/ui, framer-motion, Leaflet, jsPDF
- **Backend (futur)** : FastAPI, MongoDB, Redis, Kafka, PostgreSQL, Go (Geo)
- **Infra** : AWS EKS multi-AZ, Terraform, GitHub Actions CI/CD
- **Observabilité** : Datadog APM + Logs, Sentry frontend, PagerDuty
- **Sécurité** : Vault, KMS, AWS GuardDuty, Snyk, Trustwave PCI

---

*Document maintenu par l'équipe DRAVO · v1.0 · 15 janvier 2026*
*Contact : engineering@dravo.ca*
