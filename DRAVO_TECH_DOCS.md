# DRAVO — Documentation technique

> Application de mobilité urbaine canadienne · Prototype interactif (frontend React)

---

## Page 01 — Architecture

### Vue d'ensemble Client / Serveur

```
┌─────────────────────────────────────────────────────────────────────┐
│                        CLIENTS (Mobile + Web)                        │
│   ┌────────────┐    ┌────────────┐    ┌─────────────────────┐      │
│   │  iOS App   │    │ Android App│    │ Admin Web Console   │      │
│   │  (Swift)   │    │  (Kotlin)  │    │ (React + Tailwind)  │      │
│   └─────┬──────┘    └──────┬─────┘    └──────────┬──────────┘      │
└─────────┼──────────────────┼──────────────────────┼─────────────────┘
          │                  │                      │
          └──────────┬───────┴──────────┬───────────┘
                     │                  │
                     ▼                  ▼
         ┌─────────────────────────────────────┐
         │         API Gateway (Kong)          │
         │   Rate limit · Auth JWT · TLS 1.3   │
         └────────┬────────────────────────────┘
                  │
   ┌──────────────┼──────────────┬─────────────┬──────────────┐
   ▼              ▼              ▼             ▼              ▼
┌────────┐   ┌────────┐    ┌─────────┐   ┌─────────┐   ┌──────────┐
│ Auth   │   │Booking │    │Payments │   │ Geo /   │   │ Audit /  │
│Service │   │Service │    │Service  │   │Tracking │   │ Security │
│(Node)  │   │(Node)  │    │(Python) │   │(Go)     │   │(Python)  │
└────┬───┘   └───┬────┘    └────┬────┘   └────┬────┘   └────┬─────┘
     │           │               │             │             │
     └───────────┴───────┬───────┴─────────────┴─────────────┘
                         ▼
              ┌─────────────────────┐
              │    Apache Kafka     │  (Event bus · 12 topics)
              └────────┬────────────┘
                       │
       ┌───────────────┼──────────────┬──────────────┐
       ▼               ▼              ▼              ▼
   ┌─────────┐   ┌──────────┐   ┌─────────┐   ┌─────────────┐
   │PostgreSQL│  │  Redis   │   │MongoDB  │   │  S3 / R2    │
   │ (OLTP)   │  │(Sessions)│   │ (Audit) │   │(Documents)  │
   └──────────┘  └──────────┘   └─────────┘   └─────────────┘
```

### Microservices

| Service | Tech | Responsabilité |
|---------|------|---------------|
| **Auth Service** | Node.js + Fastify | Inscription, OTP SMS, JWT, RBAC |
| **Booking Service** | Node.js + Fastify | Création course, matching, cycle de vie |
| **Payments Service** | Python + FastAPI | Stripe, facturation, reçus PDF |
| **Geo / Tracking** | Go + WebSockets | Position GPS temps réel, géofencing |
| **Driver Validation** | Python + FastAPI | Upload docs, OCR, vérification d'antécédents |
| **Audit / Security** | Python + FastAPI | Logs immuables, alertes, conformité PIPEDA |
| **Notifications** | Node.js | Push (APNs/FCM), email (SendGrid), SMS (Twilio) |

### Stockage

- **PostgreSQL** : utilisateurs, courses, paiements (transactionnel)
- **MongoDB** : audit logs, événements analytiques (immuables)
- **Redis** : sessions, cache de matching, rate limiting
- **Apache Kafka** : bus d'événements inter-services
- **S3 / Cloudflare R2** : documents chauffeurs (chiffrés AES-256)

### Sécurité

- TLS 1.3 partout, HSTS strict
- JWT signés RS256, rotation toutes les 24h
- Chiffrement BD au repos (AES-256-GCM)
- Vault pour les secrets, KMS pour les clés
- Audit trail immuable (append-only) avec hash chaîné
- Conformité **PIPEDA** (Canada) et **GDPR**
- Pen-tests trimestriels, bug bounty

### Realtime

- **WebSockets** (Geo Service) pour la position du chauffeur
- **Server-Sent Events** pour notifications passager
- Heartbeat client toutes les 5s, reconnexion exponentielle

---

## Page 02 — Diagrammes

### Cas d'utilisation

```mermaid
graph TB
    Internet[Internaute]
    User[Passager]
    Driver[Chauffeur]
    Admin[Admin]

    Internet -->|Visite| Landing[Page d'accueil]
    Internet -->|Télécharge| Download[Téléchargement app]

    User -->|S'inscrit| Auth[Identification OTP]
    User -->|Réserve| Book[Commander une course]
    User -->|Suit| Track[Géolocalisation temps réel]
    User -->|Paye| Pay[Paiement sécurisé]
    User -->|Reçoit| Receipt[Facturation / reçu PDF]
    User -->|Notifie| Sos[SOS · 911]

    Driver -->|S'inscrit| DAuth[Identification chauffeur]
    Driver -->|Téléverse| Docs[Documents · 5 pièces]
    Driver -->|Reçoit| Match[Demandes de course]
    Driver -->|Réalise| Trip[Effectuer la course]
    Driver -->|Consulte| Earn[Revenus hebdomadaires]

    Admin -->|Valide| Review[Validation chauffeurs]
    Admin -->|Audite| Audit[Audit logs]
    Admin -->|Pilote| Dash[Tableau de bord]
    Admin -->|Gère| Tickets[Tickets support]
```

### Séquence — Réservation d'une course

```mermaid
sequenceDiagram
    actor U as User
    participant App as App Mobile
    participant API as API Gateway
    participant Book as Booking Service
    participant Geo as Geo Service
    participant Match as Matching Engine
    participant D as Chauffeur

    U->>App: Saisit destination
    App->>API: POST /rides/estimate
    API->>Book: Calculer tarif
    Book-->>App: Prix + ETA
    U->>App: Confirme la course
    App->>API: POST /rides
    API->>Book: Créer course (PENDING)
    Book->>Match: Trouver chauffeurs (rayon 3 km)
    Match->>Geo: Lister chauffeurs disponibles
    Geo-->>Match: 12 chauffeurs
    Match->>D: Push notification course
    D-->>Match: Accepter
    Match->>Book: Course MATCHED
    Book-->>App: WebSocket: chauffeur trouvé
    Geo-->>App: Position chauffeur (toutes les 2s)
    D->>App: Démarre course
    Book->>App: État RIDE_IN_PROGRESS
    D->>App: Termine course
    Book->>API: POST /payments/charge
    API-->>U: Reçu PDF + notification
```

### Séquence — Validation d'un chauffeur

```mermaid
sequenceDiagram
    actor D as Chauffeur
    participant App as App Driver
    participant API as API Gateway
    participant Val as Validation Service
    participant OCR as OCR Pipeline
    participant BG as Background Check (RCMP)
    participant A as Admin

    D->>App: Téléverse 5 documents
    App->>API: POST /drivers/docs (multipart)
    API->>Val: Stockage chiffré (S3)
    Val->>OCR: Extraire numéro permis
    OCR-->>Val: Permis: SAQ-12345
    Val->>BG: Vérification d'antécédents
    BG-->>Val: Statut: clean
    Val->>A: Notifier (queue admin)
    A->>API: GET /admin/pending
    API-->>A: Liste avec scores
    A->>API: POST /drivers/{id}/approve
    API->>Val: Marquer APPROVED
    Val->>D: Push: "Bienvenue!"
```

### Séquence — Paiement

```mermaid
sequenceDiagram
    participant App as App Mobile
    participant API as API Gateway
    participant Pay as Payments Service
    participant Stripe as Stripe API
    participant DB as PostgreSQL
    participant K as Kafka

    App->>API: POST /rides/{id}/complete
    API->>Pay: Charger paiement
    Pay->>DB: Récupérer carte tokenisée
    Pay->>Stripe: paymentIntents.create (idempotency-key)
    Stripe-->>Pay: succeeded · ch_xxx
    Pay->>DB: Insert payment row
    Pay->>K: Event: PAYMENT_PROCESSED
    K-->>Pay: Receipt Service consume
    Pay-->>App: { status: paid, receipt_url }
    App-->>App: Affiche écran complete
```

### Séquence — Suivi temps réel

```mermaid
sequenceDiagram
    participant DriverApp as App Chauffeur
    participant Geo as Geo Service (Go + WS)
    participant Redis as Redis Pub/Sub
    participant UserApp as App Passager

    DriverApp->>Geo: WS connect (JWT)
    loop Toutes les 2s
        DriverApp->>Geo: { lat, lng, heading, speed }
        Geo->>Redis: PUBLISH driver.{id}
    end
    UserApp->>Geo: Subscribe ride.{id}
    Redis-->>Geo: Position update
    Geo-->>UserApp: { lat, lng, eta }
    UserApp->>UserApp: Update map marker
```

---

## Page 03 — Algorithmes (Pseudo-code)

### Algorithme 1 — Matching d'un chauffeur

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
        score += 100 - distance(driver.pos, ride.pickup) * 10  // proximité
        score += driver.rating * 10                            // qualité
        score += driver.acceptance_rate * 0.5                   // fiabilité
        score -= driver.recent_cancels * 15                    // pénalité
        if driver.heading_towards(ride.pickup): score += 20
        candidates.append({ driver, score })

    candidates = SORT_DESC(candidates, by: 'score')

    for candidate in candidates[:3]:
        result = SEND_OFFER(candidate.driver, ride, timeout=15s)
        if result == 'accepted':
            return candidate.driver

    return NULL  // Aucun chauffeur disponible
```

### Algorithme 2 — Calcul de tarif

```pseudo
function COMPUTE_FARE(pickup, destination, vehicle_type, time):
    distance_km = HAVERSINE(pickup, destination)
    duration_min = ROUTING_API.estimate(pickup, destination)

    base = VEHICLE_BASE[vehicle_type]              // ex: Eco=2.50, Comfort=4.00
    per_km = VEHICLE_PER_KM[vehicle_type]
    per_min = VEHICLE_PER_MIN[vehicle_type]

    fare = base + (distance_km * per_km) + (duration_min * per_min)

    // Surge dynamique (transparent, plafonné)
    demand = DEMAND_INDEX(pickup, time)
    if demand > 1.0:
        surge = MIN(demand, 1.8)                   // max 1.8x
        fare *= surge

    // Promotions
    if user.has_promo():
        fare = APPLY_PROMO(fare, user.promo)

    // Taxes (TPS 5% + TVQ 9.975% au QC)
    fare_with_tax = fare * 1.14975

    return ROUND(fare_with_tax, 2)
```

### Algorithme 3 — Détection de fraude au paiement

```pseudo
function FRAUD_CHECK(payment, user, device):
    risk = 0

    // Velocity check
    if user.payments_last_hour > 5: risk += 30
    if user.different_cards_24h > 3: risk += 40

    // Géo-cohérence
    if distance(user.last_login_ip, device.ip) > 500_km
       and elapsed_minutes < 60: risk += 50

    // Empreinte appareil
    if device.fingerprint in BLACKLIST: risk += 100
    if device.is_emulator: risk += 60

    // Pattern carte
    if payment.card.first_seen_today and payment.amount > 100: risk += 25
    if payment.card.country != user.country: risk += 15

    if risk >= 80:
        QUEUE_3DS_CHALLENGE(payment)
        AUDIT.log('FRAUD_CHALLENGE', { user, risk, payment })
        return 'CHALLENGE'
    if risk >= 50:
        AUDIT.log('FRAUD_REVIEW', { user, risk })
        return 'REVIEW'
    return 'PASS'
```

### Algorithme 4 — Géofencing aéroport

```pseudo
function ENFORCE_AIRPORT_QUEUE(driver, position):
    YUL_POLYGON = [(45.467, -73.749), (45.474, -73.749), (45.474, -73.733), (45.467, -73.733)]

    if POINT_IN_POLYGON(position, YUL_POLYGON):
        if driver not in airport_queue:
            airport_queue.append({ driver, joined_at: now() })
            NOTIFY(driver, "Vous êtes en file d'attente · position #" + airport_queue.size())
        else:
            position_in_queue = airport_queue.index(driver) + 1
            if position_in_queue == 1 and HAS_PENDING_RIDE_AT_YUL():
                ASSIGN(driver, next_yul_ride)
                airport_queue.remove(driver)
    else:
        if driver in airport_queue:
            airport_queue.remove(driver)
            NOTIFY(driver, "Sortie de la zone aéroport · place perdue")
```

### Algorithme 5 — SOS d'urgence

```pseudo
function TRIGGER_SOS(user, ride):
    AUDIT.log('SOS_TRIGGERED', { user, ride, severity: 'critical' })

    // 1. Snapshot de l'état
    snapshot = {
        user_pos: GEO.last_known(user),
        driver_pos: GEO.last_known(ride.driver),
        ride: ride,
        timestamp: now(),
    }
    EVIDENCE_VAULT.store(snapshot, retention_years=7)

    // 2. Notifier les contacts d'urgence (parallèle)
    PARALLEL:
        for contact in user.emergency_contacts:
            SMS.send(contact, `🚨 ${user.name} a déclenché un SOS. Position: ${share_url}`)
        EMAIL.send(SAFETY_TEAM, snapshot)

    // 3. Compte à rebours 5s avant l'appel automatique
    countdown = 5
    while countdown > 0:
        if user.cancels_sos(): return
        SLEEP(1s)
        countdown -= 1

    // 4. Lancer l'appel 911 via le service téléphonique
    TELCO.dial_911(user_location: snapshot.user_pos, context: snapshot)

    // 5. Geler le paiement de la course
    PAYMENTS.hold(ride.payment_id)
```

### Algorithme 6 — Vérification d'antécédents (background check)

```pseudo
function VERIFY_DRIVER(driver_application):
    score = 0
    flags = []

    // Étape 1 — OCR documents
    for doc in driver_application.documents:
        text = OCR.extract(doc.s3_url)
        if doc.type == 'license':
            license = PARSE_SAAQ_LICENSE(text)
            if license.expired or license.suspended:
                flags.append('LICENSE_INVALID')
                return REJECT

    // Étape 2 — Validation croisée des sources
    saaq = SAAQ_API.check(license.number)
    if not saaq.valid: return REJECT
    score += 30

    // Étape 3 — Vérification d'antécédents (RCMP)
    bg = RCMP_API.background_check(driver.full_name, driver.dob, driver.sin)
    if bg.has_violent_offenses: return REJECT
    if bg.has_dui_last_5_years: return REJECT
    score += 40

    // Étape 4 — Vérification du véhicule
    vehicle = SAAQ_API.vehicle_check(driver_application.vehicle_plate)
    if vehicle.year < (current_year - 10): flags.append('VEHICLE_TOO_OLD')
    if not vehicle.insured: return REJECT
    score += 20

    // Étape 5 — Décision
    if score >= 80 and len(flags) == 0:
        AUDIT.log('DRIVER_AUTO_APPROVED', { driver_id, score })
        return APPROVE
    else:
        QUEUE_FOR_HUMAN_REVIEW({ driver_id, score, flags })
        return PENDING_REVIEW
```

---

## Annexes

### Variables d'environnement (frontend prototype)

```
REACT_APP_BACKEND_URL=<url-passerelle-api>
```

Le prototype actuel fonctionne en **frontend-only** avec données simulées (mocked). En production, les services ci-dessus seraient déployés en Kubernetes (EKS/GKE) avec terraform et CI/CD via GitHub Actions.

### Conformité

- **PIPEDA** (Canada) — données personnelles
- **Loi 25** (Québec) — consentement explicite
- **GDPR** — opérations européennes
- **PCI-DSS** niveau 1 (via Stripe Connect)

### Métriques cibles SLO

| Métrique | Cible |
|---------|-------|
| Disponibilité API | 99.95% |
| P95 latence /rides | < 250 ms |
| Temps moyen de matching | < 8 s |
| WS reconnexion | < 2 s |
| ETA précision | ± 1 min sur 90% |

---

*Document maintenu par l'équipe DRAVO · v1.0 · Janvier 2026*
