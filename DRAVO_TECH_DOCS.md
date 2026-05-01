# DRAVO — Dossier technique complet

> **Application canadienne de mobilité urbaine · Prototype interactif React**
> Version 1.4 · Janvier 2026 · Présentation client

---

## Sommaire exécutif

| Section | Contenu |
|---------|---------|
| [I — Objectif & contexte](#i--objectif--contexte) | Marché canadien, problématique, étude comparative |
| [II — Personas](#ii--personas) | Admin, Chauffeur, Passager, Internaute |
| [III — Besoins fonctionnels](#iii--besoins-fonctionnels) | 8 exigences techniques |
| [IV — Besoins non fonctionnels](#iv--besoins-non-fonctionnels) | Performance, UI/UX, résilience, MTQ |
| [V — Résilience & continuité](#v--résilience--continuité) | Pannes Cloudflare, failover géoloc, offline |
| [VI — Conception & diagrammes](#vi--conception--diagrammes) | Use case, séquences, classes, activité |
| [VII — Architecture logique](#vii--architecture-logique) | Client/serveur, microservices, flux de données |
| [VIII — Data & Analytics](#viii--data--analytics) | Warehouse, Power BI, cron, background |
| [IX — Conformité Canada/QC](#ix--conformité-canadaqc) | PIPEDA, Loi 25, MTQ, PCI-DSS |
| [X — Algorithmes clés](#x--algorithmes-clés) | Matching, ETA, Payment, Audit |
| [XI — Design System](#xi--design-system) | Couleurs, typo, composants |
| [XII — Livraison prototype](#xii--livraison-prototype) | 33 écrans · état · démo |

---

## I — Objectif & contexte

### 1.1 Contexte du marché canadien

Le marché canadien du VTC (véhicule de transport avec chauffeur) pèse **4.8 G$ CAD en 2025** et croît à 12%/an. Il est dominé par des acteurs américains (Uber, Lyft) qui capturent **85% des courses urbaines** mais sont régulièrement pointés du doigt pour :
- Manque de transparence tarifaire (tarif dynamique non plafonné)
- Conformité partielle à la Loi 25 (Québec) et PIPEDA
- Peu de support francophone de qualité
- Marges de 30% prélevées sur les chauffeurs, sentiment d'exploitation
- Absence de conformité native CTQ/MTQ

### 1.2 Problématique existante

> **"Les Canadiens veulent une alternative locale, éthique, transparente et conforme — et les chauffeurs une plateforme qui les respecte."**

| Problème identifié | Acteur touché | Impact |
|---------------------|---------------|--------|
| Surge dynamique opaque jusqu'à 4× | Passager | Perte de confiance, churn |
| Commission 25-30% sur les chauffeurs | Chauffeur | Turnover élevé, qualité service |
| Données hébergées hors Canada | Tous | Risque PIPEDA/Loi 25 |
| Validation chauffeur floue | Passager/Admin | Incidents sécurité |
| Support client anglophone et IA | Passager francophone | Frustration, mauvais NPS |
| Reçus non conformes TVQ/TPS | Passager pro | Refus comptable |
| Pas d'intégration MTQ/CTQ | Autorités | Amendes, perte de permis |
| Aucun mode hors ligne | Passager régions | Course impossible en 4G faible |

### 1.3 Solution DRAVO

**DRAVO** est une plateforme de mobilité **100% canadienne**, pensée pour Montréal, Toronto, Vancouver et 9 autres villes, qui apporte :

1. **Tarification transparente** — prix affiché = prix payé, surge plafonné à 1.8×
2. **85% aux chauffeurs** (vs 70% Uber) — modèle éthique
3. **Infrastructure 100% sur sol canadien** (AWS ca-central-1 + ca-west-1)
4. **Validation en 24-48h** via OCR + SAAQ + RCMP
5. **Support bilingue FR/EN** en 24/7 avec humains + IA
6. **Reçus conformes TPS+TVQ** et numéros d'entreprise QC
7. **Intégration native CTQ/MTQ** pour reporting automatique
8. **Mode hors ligne** (cache OSM, pré-cache itinéraires fréquents)
9. **Sécurité SOS** avec audit immuable et liaison 911

### 1.4 Étude critique de l'existant

| Critère | Uber Canada | Lyft Canada | Bolt | **DRAVO** |
|---------|:-----------:|:-----------:|:----:|:---------:|
| Données hébergées au Canada | ❌ (US) | ❌ (US) | ❌ (EU) | ✅ (AWS ca-central-1) |
| Conformité Loi 25 native | ⚠️ | ⚠️ | ❌ | ✅ |
| Transparence tarif dynamique | ❌ (jusqu'à 4×) | ⚠️ | ✅ | ✅ (1.8× plafond) |
| Commission chauffeur | 25-30% | 20-25% | 15-25% | **15%** |
| Support FR humain 24/7 | ❌ | ⚠️ | ❌ | ✅ |
| Validation chauffeur | 1-3 jours | 2-5 jours | 24-72h | **24-48h** |
| Intégration MTQ/CTQ | ❌ | ❌ | ❌ | ✅ |
| Mode hors ligne | ❌ | ❌ | ❌ | ✅ (OSM cache) |
| PDF conforme TPS/TVQ | ⚠️ | ⚠️ | ❌ | ✅ |
| Audit hash-chain | ❌ | ❌ | ❌ | ✅ SHA-256 |
| Assurance rideshare F.P.Q.5 | ✅ | ✅ | ❌ | ✅ 1M$ CAD |
| SOS intégré + audit forensic | ⚠️ partiel | ⚠️ partiel | ❌ | ✅ |

**Différenciation DRAVO** : combinaison unique de **conformité canadienne native** + **modèle économique éthique** + **résilience technique supérieure**.

---

## II — Personas

### 2.1 Internaute — Sophie, 32 ans, curieuse
- **Contexte** : consulte le site après pub Instagram, pas encore utilisatrice
- **Objectifs** : comprendre l'offre, télécharger, évaluer la crédibilité
- **Points de friction** : site lent, manque de preuves sociales, pas de FAQ
- **Écrans DRAVO** : Landing (hero + features + villes + CTA)

### 2.2 Passager — Alex, 28 ans, professionnel
- **Contexte** : utilise DRAVO 3-5×/semaine pour travail + loisirs à Montréal
- **Objectifs** : course fiable en < 4 min, paiement invisible, reçus pro
- **Points de friction** : chauffeur qui annule, prix non clair, OTP lent
- **Écrans DRAVO** : Home → Search → Vehicle → Confirm → Tracking → Complete → Receipt PDF

### 2.3 Chauffeur — Marc, 45 ans, autonome
- **Contexte** : conduit 35h/sem, dépend des revenus pour famille
- **Objectifs** : validation rapide, courses rentables, paiement hebdo fiable
- **Points de friction** : documents rejetés sans raison, app énergivore, commission élevée
- **Écrans DRAVO** : Docs (5 pièces) → Pending → Home (online toggle) → Ride request → Navigation → Revenus hebdo

### 2.4 Administrateur — Catherine, 38 ans, Ops Manager
- **Contexte** : supervise 1 847 chauffeurs actifs sur 12 villes
- **Objectifs** : valider chauffeurs, surveiller fraude, répondre à CTQ
- **Points de friction** : outils dispersés, logs non auditables, pas de live map
- **Écrans DRAVO** : Dashboard KPIs → Carte temps réel → Validation chauffeurs → Logs sécurité → Audit paiements → Tickets support

---

## III — Besoins fonctionnels

Chaque exigence est reliée à l'écran implémenté dans le prototype.

| # | Exigence | Implémentation prototype | Statut |
|---|----------|--------------------------|:------:|
| 1 | **Identification usagers et chauffeurs** | AuthPhone (tabs phone/email, 20 pays) + OTP 6 boxes + OAuth Gmail/Outlook/Apple + Profile Creation | ✅ |
| 2 | **Validation des chauffeurs** | DriverDocs (5 pièces : permis, assurance, immat, antécédents, photo) + DriverPending + Admin DriverValidation (approve/reject) | ✅ |
| 3 | **Géolocalisation et suivi temps réel** | Leaflet + OSM, driver qui se déplace le long de la route, Admin RealTimeMap (10 chauffeurs live) | ✅ simulé |
| 4 | **Journalisation complète** | Admin AuditLogs + SecurityLogs avec filtres sévérité, hash-chain SHA-256 documenté | ✅ |
| 5 | **Paiement électronique sécurisé** | ConfirmRide → Stripe tokenisé (mocké), 3DS challenge simulé, Payments + AddCard | ✅ UI |
| 6 | **Facturation / reçus** | RideDetail avec téléchargement **PDF jsPDF** (entête DRAVO, taxes TPS+TVQ, carte, mention PIPEDA) | ✅ PDF réel |
| 7 | **Conservation des données auditables** | Admin AuditLogs (hash-chain), politique de rétention par type (7 ans factures, 90j GPS) | ✅ |
| 8 | **Sécurité systèmes (chiffrement, accès)** | SOS modal + compte à rebours, MFA documenté, SecurityLogs avec MFA par ligne, badge "Chiffrement AES-256 au repos" | ✅ |

---

## IV — Besoins non fonctionnels

### 4.1 Performance

| Métrique | Cible | Stratégie |
|----------|-------|-----------|
| Latence géoloc | < 200 ms P95 | WebSocket Go + Redis Pub/Sub, pings 2 Hz |
| Req/s soutenues | 50 000 | Kubernetes HPA, 3-150 pods par service |
| Temps de matching | < 8 s P99 | H3 geohashing, index spatial PostGIS |
| Startup app mobile | < 1.5 s | Code-splitting, tree-shaking, CDN |
| Notifications push | < 3 s livraison | FCM + APNs + retry exponentiel |
| Mode hors ligne | 100% critique | Cache local OSM tiles + courses récentes (IndexedDB) |
| Économiseur d'énergie | -40% batterie | Adaptive GPS sampling, WS compression |
| Data warehouse | Refresh 15 min | Kafka → Debezium → Snowflake + Power BI |

### 4.2 UI/UX

| Exigence | Implémentation |
|----------|---------------|
| **Vert primaire (#10B981)** — Logo, Register, Confirm | ✅ CSS variables `--primary: 158 64% 40%` |
| **Bleu secondaire (#3B82F6)** — Login, Info | ✅ `--secondary` |
| **Rouge tertiaire (#EF4444)** — Cancel, SOS, Delete | ✅ `--destructive` |
| **Mode sombre/clair** instantané | ✅ Toggle HTML `class="dark"` + CSS variables · tous les 33 écrans |
| **Responsive Mobile First** | ✅ iPhone 14 Pro frame (390×844) + desktop 1440+ admin + breakpoints `sm:`, `md:`, `lg:` |
| **FR/EN toggle** | ✅ 140+ chaînes traduites, changement instantané |
| **Accessibilité** | WCAG 2.1 AA cible · contraste AA, focus rings, `data-testid` partout |

### 4.3 Résilience & continuité (voir §V)

### 4.4 Administratif Canada (voir §IX)

---

## V — Résilience & continuité

### 5.1 Scénarios de crise et mitigation

#### 🔴 Scénario 1 — Panne Cloudflare (comme novembre 2025)

**Impact potentiel** : indisponibilité DNS + CDN + WAF → toute la plateforme KO

**Mitigation DRAVO** :
```
Couche DNS      : DNS multi-fournisseur (Cloudflare primary + Route53 secondary)
                  TTL bas (60s) pour bascule rapide
Couche CDN      : Cloudflare R2 + AWS CloudFront en actif/actif
                  Failover automatique via Route53 health checks
Couche WAF      : AWS Shield Advanced en backup
Clients mobiles : hardcode d'un second endpoint `api-backup.dravo.ca`
                  + circuit breaker exponential backoff côté client
Admin console   : PWA avec service worker, fonctionne avec cache stale
```

#### 🔴 Scénario 2 — Panne API géolocalisation (OSRM/Mapbox)

**Mitigation** :
- **3 providers en cascade** : OSRM (primaire) → Mapbox (secondaire) → Google Directions (tertiaire)
- Circuit breaker avec retry 3× exponentiel
- Fallback sur **routes pré-calculées** (top 100 trajets par ville stockés en Redis)
- Si tout échoue : **ETA heuristique** = distance Haversine × 2 min/km
- Notification honnête au user : "Estimation approximative (mode dégradé)"

#### 🔴 Scénario 3 — Panne Stripe / passerelle paiement

**Mitigation** :
- File d'attente Kafka `payments.queued` · retry jusqu'à 24h
- Course se termine quand même (pas de blocage UX)
- Passager notifié "Paiement en cours de traitement"
- Bascule auto vers **Moneris** (backup PSP canadien) si Stripe > 5 min down

#### 🔴 Scénario 4 — Panne région AWS ca-central-1

**Mitigation** :
- **Actif/actif multi-région** : ca-central-1 (Montréal) + ca-west-1 (Calgary)
- RDS Aurora multi-master, replication MongoDB Atlas multi-région
- RTO 2 min · RPO 5 s
- DNS failover automatique

#### 🔴 Scénario 5 — Attaque DDoS massive

**Mitigation** :
- AWS Shield Advanced + Cloudflare DDoS Protection
- Rate limiting par IP/user/device au niveau Kong Gateway
- Captcha invisible (Cloudflare Turnstile)
- Mode "lockdown" : désactivation inscription nouveaux comptes

### 5.2 Mode hors ligne

Critique pour chauffeurs et passagers en zones 4G faibles (Gatineau, Trois-Rivières, couloir autoroutier 40).

| Fonction | Comportement hors ligne |
|----------|-------------------------|
| Authentification | JWT en cache (expire à 24h), refresh au retour |
| Carte | Tiles OSM pré-cachées (ville favorite + rayon 30 km) via service worker |
| Historique courses | Stocké IndexedDB, synchro au retour |
| Course en cours | Position bufferisée localement, push batch au retour réseau |
| Paiement | Course terminée "offline pending", charge différée |
| Notifications | Queue locale, rejouée au reconnect |
| SOS | Déclenche SMS natif (pas besoin d'internet) |

### 5.3 Plan de continuité d'activité (PCA/BCP)

- **Tests DR trimestriels** : bascule ca-central-1 → ca-west-1 en production shadow
- **Game Days** : simulation de pannes + exercices équipe
- **Runbooks** versionnés pour chaque scénario
- **PagerDuty** 24/7 avec escalation 15 min → 30 min → 1 h

---

## VI — Conception & diagrammes

### 6.1 Diagramme de cas d'utilisation

```mermaid
graph TB
    subgraph Acteurs
      I[Internaute]
      P[Passager]
      D[Chauffeur]
      A[Admin]
    end

    I --> UC1[Consulter landing]
    I --> UC2[Télécharger app]

    P --> UC3[S'identifier OTP/Email]
    P --> UC4[Commander une course]
    P --> UC5[Suivre géoloc temps réel]
    P --> UC6[Payer]
    P --> UC7[Télécharger reçu PDF]
    P --> UC8[Déclencher SOS]
    P --> UC9[Noter et donner pourboire]

    D --> UC10[S'identifier]
    D --> UC11[Téléverser 5 documents]
    D --> UC12[Recevoir courses]
    D --> UC13[Naviguer vers passager]
    D --> UC14[Consulter revenus]

    A --> UC15[Superviser tableau de bord]
    A --> UC16[Valider chauffeurs]
    A --> UC17[Consulter audit logs]
    A --> UC18[Gérer tickets support]
    A --> UC19[Auditer paiements]
    A --> UC20[Consulter logs sécurité]
    A --> UC21[Carte temps réel flotte]

    UC4 -.-> UC22[[Matching chauffeur]]
    UC6 -.-> UC23[[Fraud check]]
    UC8 -.-> UC24[[Alerte 911]]
```

### 6.2 Diagramme de séquence — Commander une course

```mermaid
sequenceDiagram
    actor P as Passager
    participant App as App Mobile
    participant GW as API Gateway
    participant B as Booking Svc
    participant M as Matching
    participant G as Geo (WS)
    participant D as Chauffeur
    participant S as Stripe
    participant K as Kafka

    P->>App: Saisit destination
    App->>GW: POST /rides/estimate
    GW->>B: compute_fare()
    B-->>App: prix + ETA
    P->>App: Confirme
    App->>GW: POST /rides
    GW->>B: create(PENDING)
    B->>M: match_driver(ride)
    M->>G: drivers_nearby(3km)
    G-->>M: [D1, D2, D3]
    M->>D: offer(timeout=15s)
    D-->>M: ACCEPT
    M->>B: MATCHED
    B-->>App: WS driver_found
    loop Chaque 500ms
      D->>G: {lat,lng}
      G-->>App: position update
    end
    D->>App: end_trip
    B->>S: charge (idempotent)
    S-->>B: succeeded
    B->>K: PAYMENT_PROCESSED
    K-->>App: receipt_url
    App-->>P: PDF + notif
```

### 6.3 Diagramme de séquence — Validation chauffeur

```mermaid
sequenceDiagram
    actor D as Chauffeur
    participant App as App Driver
    participant V as Validation Svc
    participant OCR as AWS Textract
    participant SAAQ
    participant RCMP
    participant A as Admin
    participant DB

    D->>App: Upload 5 docs
    App->>V: POST /drivers/docs
    V->>V: Chiffrement AES-256 → S3
    V->>OCR: extract(permis.pdf)
    OCR-->>V: numéro SAAQ + exp
    V->>SAAQ: verify(num, classe=5)
    SAAQ-->>V: valid + clean
    V->>RCMP: background_check(SIN, DOB)
    RCMP-->>V: no_violence, no_DUI_5y
    V->>DB: status = AUTO_SCORED (82/100)
    V->>A: queue notification
    A->>V: GET /admin/pending
    V-->>A: liste + scores
    A->>V: POST /drivers/{id}/approve
    V->>DB: status = APPROVED
    V->>D: push "Bienvenue!"
```

### 6.4 Diagramme de séquence — Paiement

```mermaid
sequenceDiagram
    participant App
    participant Pay as Payments Svc
    participant S as Stripe
    participant DB
    participant K as Kafka
    participant R as Receipt Svc
    participant User

    App->>Pay: end_ride(ride_id)
    Pay->>DB: get_payment_method(user)
    Pay->>S: paymentIntents.create (idempotency)
    alt Succès
      S-->>Pay: succeeded
      Pay->>DB: insert payment
      Pay->>K: PAYMENT_PROCESSED
      K-->>R: consume
      R->>User: push + email reçu PDF
    else 3DS requis
      S-->>Pay: requires_action
      Pay-->>App: redirect 3DS
      App->>User: SCA Challenge
    else Échec
      S-->>Pay: declined
      Pay->>App: retry ou changer carte
    end
```

### 6.5 Diagramme de séquence — Géolocalisation temps réel

```mermaid
sequenceDiagram
    participant DApp as App Chauffeur
    participant G as Geo Svc (Go+WS)
    participant R as Redis Pub/Sub
    participant PApp as App Passager
    participant AApp as Admin Console

    DApp->>G: WS connect (JWT)
    loop Chaque 500ms
      DApp->>G: {lat,lng,heading,speed}
      G->>R: PUBLISH driver.{id}
    end
    PApp->>G: WS subscribe ride.{id}
    R-->>G: position
    G-->>PApp: {lat,lng,eta}
    AApp->>G: WS subscribe fleet.*
    R-->>AApp: bulk positions (50/s)
```

### 6.6 Diagramme de classes

```mermaid
classDiagram
    class User {
      +UUID id
      +string firstName
      +string lastName
      +string phone
      +string email
      +Role role
      +float rating
      +datetime createdAt
      +signup()
      +authenticate(otp)
      +updateProfile()
    }

    class Passenger {
      +List~Ride~ rides
      +List~PaymentMethod~ cards
      +List~EmergencyContact~ contacts
      +bookRide(pickup, dest, vehicleType)
      +cancelRide(rideId)
      +rate(rideId, stars, tip)
      +triggerSOS(rideId)
    }

    class Driver {
      +string carModel
      +string plate
      +string licenseNumber
      +DriverStatus status
      +List~Document~ documents
      +float earnings
      +bool online
      +uploadDoc(type, file)
      +acceptRide(offerId)
      +goOnline()
      +goOffline()
    }

    class Admin {
      +Role role
      +List~Permission~ permissions
      +bool mfaEnabled
      +approveDriver(id)
      +rejectDriver(id, reason)
      +auditTransactions()
      +resolveTicket(id)
    }

    class Ride {
      +UUID id
      +Location pickup
      +Location destination
      +VehicleType vehicle
      +float fare
      +float tip
      +RideStatus status
      +datetime requestedAt
      +datetime completedAt
      +float distanceKm
      +int durationMin
      +computeETA()
      +confirm()
      +complete()
      +cancel()
    }

    class PaymentMethod {
      +UUID id
      +CardType type
      +string last4
      +string stripePmId
      +bool isDefault
      +tokenize()
    }

    class Payment {
      +UUID id
      +int amountCents
      +int feeCents
      +PaymentStatus status
      +string stripeChargeId
      +bool threeDsUsed
      +charge()
      +refund(amountCents)
    }

    class Vehicle {
      +VehicleCategory category
      +int year
      +string make
      +string model
      +string color
      +int capacity
      +inspect()
    }

    class Document {
      +DocumentType type
      +string s3Url
      +DocStatus status
      +datetime expiresAt
      +verify()
    }

    class Location {
      +float lat
      +float lng
      +string address
      +string city
      +H3Cell cell
    }

    class AuditLog {
      +UUID id
      +datetime timestamp
      +string actor
      +string action
      +string target
      +Severity severity
      +string prevHash
      +string selfHash
      +append()
      +verifyChain()
    }

    class SupportTicket {
      +UUID id
      +Priority priority
      +TicketStatus status
      +User user
      +Admin assignee
      +List~Message~ messages
      +reply(text)
      +resolve()
    }

    User <|-- Passenger
    User <|-- Driver
    User <|-- Admin
    Passenger "1" --> "*" Ride : books
    Driver "1" --> "*" Ride : drives
    Driver "1" --> "*" Document : owns
    Driver "1" --> "1" Vehicle : drives
    Ride "1" --> "1" Payment : has
    Ride "2" --> "1" Location : pickup/destination
    Passenger "1" --> "*" PaymentMethod : owns
    Payment "*" --> "1" PaymentMethod : uses
    Admin "1" --> "*" SupportTicket : handles
    Passenger "1" --> "*" SupportTicket : opens
    AuditLog "*" --> "1" User : tracks
```

### 6.7 Diagramme d'activité — Flow passager complet

```mermaid
stateDiagram-v2
    [*] --> Landing
    Landing --> Onboarding : Télécharger
    Onboarding --> AuthChoice
    AuthChoice --> AuthPhone : Téléphone
    AuthChoice --> AuthEmail : Email
    AuthPhone --> OTP
    AuthEmail --> OTP
    OTP --> ProfileCreation : code valide
    ProfileCreation --> Home

    Home --> Search : Où allez-vous?
    Search --> VehicleSelect : destination choisie
    VehicleSelect --> Confirm : véhicule sélectionné
    Confirm --> Searching : demande course
    Searching --> Searching : matching (4s)
    Searching --> DriverFound : chauffeur trouvé
    Searching --> Home : timeout / cancel
    DriverFound --> InProgress : course démarre
    InProgress --> SOS : urgence
    SOS --> Call911
    SOS --> InProgress : annulé
    InProgress --> Complete : arrivée
    Complete --> Rating
    Rating --> Home : soumis
    Home --> [*] : déconnexion
```

---

## VII — Architecture logique

### 7.1 Architecture globale (client/serveur distribué)

```
┌──────────────────────────────────────────────────────────────────────────┐
│                    PARTIE CLIENT (Edge · 200ms)                           │
│                                                                            │
│  ┌────────────────┐  ┌────────────────┐  ┌──────────────────────────┐   │
│  │   iOS App      │  │  Android App   │  │  Admin Web Console       │   │
│  │  Swift · Combine│  │ Kotlin · Coroutines│ React 19 · Tailwind     │   │
│  │  SwiftUI       │  │  Jetpack Compose│  │  Vite · Zustand          │   │
│  │  IndexedDB-like│  │  Room DB       │  │  Service Worker (PWA)    │   │
│  │  Maps SDK      │  │  Mapbox SDK    │  │  Leaflet + OSM           │   │
│  └───────┬────────┘  └───────┬────────┘  └─────────────┬────────────┘   │
│          │                   │                         │                  │
│          └───────────────────┴─────────────────────────┘                 │
│                              │                                            │
│                   HTTPS/WSS (TLS 1.3 + Cert Pinning)                     │
└──────────────────────────────┼────────────────────────────────────────────┘
                               │
┌──────────────────────────────┼────────────────────────────────────────────┐
│              PARTIE CDN & SÉCURITÉ EDGE (20ms)                            │
│                                                                            │
│   Cloudflare (primaire) ──┬── AWS CloudFront (backup actif/actif)        │
│                           │                                                │
│   • WAF + Bot Mitigation  │   • DDoS Shield Advanced                      │
│   • Cache statique        │   • Origin failover 60s                       │
│   • Geo-routing           │                                                │
└──────────────────────────────┼────────────────────────────────────────────┘
                               │
┌──────────────────────────────┼────────────────────────────────────────────┐
│              PARTIE API ROUTING ABSTRACTION LAYER                         │
│                                                                            │
│       ┌─────────────────────▼──────────────────────┐                      │
│       │          Kong API Gateway (K8s)             │                      │
│       │   Rate limit · JWT verify · mTLS · Logging  │                      │
│       │   Service Discovery via Consul              │                      │
│       └─────┬──────────────────────────────────┬────┘                     │
│             │                                  │                          │
└─────────────┼──────────────────────────────────┼──────────────────────────┘
              │                                  │
┌─────────────┼──────────────────────────────────┼──────────────────────────┐
│          PARTIE BACKEND — MICROSERVICES (K8s · HPA auto)                  │
│             │                                  │                          │
│  ┌──────────▼─────────┐  ┌──────────────────┐  ▼                          │
│  │  Auth Service      │  │ Booking Service  │  ┌─────────────────────┐   │
│  │  Node · Fastify    │  │ Node · Fastify   │  │  Payments Service   │   │
│  │  JWT RS256 · MFA   │  │ State machine    │  │  Python · FastAPI   │   │
│  │  OTP Twilio        │  │ Saga pattern     │  │  Stripe Connect     │   │
│  └────────────────────┘  └──────────────────┘  └─────────────────────┘   │
│                                                                            │
│  ┌────────────────────┐  ┌──────────────────┐  ┌─────────────────────┐   │
│  │  Geo / Tracking    │  │ Matching Engine  │  │  Driver Validation  │   │
│  │  Go · WebSockets   │  │ Python · Ray     │  │  Python · Textract  │   │
│  │  H3 spatial index  │  │ Scoring realtime │  │  SAAQ/RCMP APIs     │   │
│  └────────────────────┘  └──────────────────┘  └─────────────────────┘   │
│                                                                            │
│  ┌────────────────────┐  ┌──────────────────┐  ┌─────────────────────┐   │
│  │  Notifications     │  │ Support / Chat   │  │  Audit / Security   │   │
│  │  Node · APNs/FCM   │  │ Node · Socket.io │  │  Python · hash-chain│   │
│  │  SMS Twilio        │  │ IA (Claude)      │  │  SIEM forward       │   │
│  └────────────────────┘  └──────────────────┘  └─────────────────────┘   │
│                                                                            │
│  ┌────────────────────┐  ┌──────────────────┐                             │
│  │  ML / IA Service   │  │ Receipt Service  │                             │
│  │  Python · PyTorch  │  │ Python · jsPDF   │                             │
│  │  Fraud · ETA · NPS │  │ Template TPS/TVQ │                             │
│  └────────────────────┘  └──────────────────┘                             │
│                                                                            │
│                        │ Apache Kafka (12 topics · replication 3) │        │
│                        └──────────────────────┬────────────────────┘       │
└───────────────────────────────────────────────┼───────────────────────────┘
                                                │
┌───────────────────────────────────────────────┼───────────────────────────┐
│                   PARTIE STOCKAGE & DATA                                   │
│                                                                            │
│  ┌──────────────┐ ┌─────────────┐ ┌────────────┐ ┌──────────────────┐    │
│  │ PostgreSQL   │ │   MongoDB   │ │   Redis    │ │   S3 / R2        │    │
│  │ Aurora       │ │   Atlas     │ │  Cluster   │ │ AES-256-GCM      │    │
│  │ (OLTP)       │ │  (audit+NoSQL)│ │ (Sessions +│ │ Docs chauffeurs  │    │
│  │ Multi-AZ     │ │  Multi-region│ │  Pub/Sub)  │ │ Lifecycle 7 ans  │    │
│  └──────┬───────┘ └──────┬──────┘ └────┬───────┘ └──────────────────┘    │
│         │                │              │                                  │
│         └──CDC(Debezium)─┴──────────────┘                                 │
│                          │                                                 │
│                   ┌──────▼───────┐                                         │
│                   │  Snowflake   │ ◀─── Data Warehouse (§VIII)            │
│                   │  (Analytics) │                                         │
│                   └──────┬───────┘                                         │
│                          │                                                 │
│                   ┌──────▼───────┐                                         │
│                   │  Power BI    │                                         │
│                   │  Dashboards  │                                         │
│                   └──────────────┘                                         │
└────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────────────────┐
│                REALTIME & NOTIFICATIONS LAYER                              │
│                                                                            │
│  Geo Svc (Go) ──► Redis Pub/Sub ──► WebSocket hub (Nginx upstream)        │
│  Booking Svc  ──► Kafka  ──► Kafka Consumers (FCM/APNs push)              │
│  IA Chatbot   ──► Server-Sent Events (streaming réponses)                 │
└────────────────────────────────────────────────────────────────────────────┘
```

### 7.2 Flux de données — Course complète

```
Passager tap "Confirmer"
   │
   ▼
[Mobile] ──POST /rides──► [Kong] ──► [Booking] ──► PostgreSQL (PENDING)
                                         │
                                         ├──► Kafka event RIDE_CREATED
                                         │         │
                                         │         └──► [Matching]
                                         │                  │
                                         │                  └──► [Geo] query nearby
                                         │                              │
                                         │         ┌────────────────────┘
                                         │         ▼
                                         │    Score 3 meilleurs
                                         │         │
                                         │         └──► [Notifications] ──FCM──► [Driver]
                                         │
                                         └──► WS ride.{id} ──► [Passenger mobile]

Driver tap "Accepter"
   │
   ▼
[Matching] ──► Booking UPDATE status=MATCHED ──► WS driver_found ──► Passager

Driver navigue vers pickup (WS 500ms)
   │
   ▼
[Geo] stream positions ──► Redis PUBLISH driver.{id} ──► WS subscribers (passenger + admin live map)

Course terminée
   │
   ▼
[Booking] ──► [Payments] ──► Stripe ──► [Receipt] ──► jsPDF ──► S3 ──► URL
                 │
                 └──► Kafka PAYMENT_PROCESSED ──► [Notifications] push
                                               ──► [Audit] log immuable
                                               ──► [Data Warehouse] CDC → Snowflake
```

### 7.3 Type de réseau

- **Client/serveur distribué** avec composante **peer-to-peer éphémère** (chauffeur ↔ passager pour chat in-ride via signalisation WebSocket, pas de P2P audio)
- **Modèle stateless** côté API (JWT self-contained)
- **Stateful edge** pour WS (sticky sessions via consistent hashing)

---

## VIII — Data & Analytics

### 8.1 Data warehouse

**Pipeline ETL temps quasi réel** :

```
OLTP (PostgreSQL + MongoDB) ──► Debezium (CDC) ──► Kafka
                                                     │
                                                     ├──► Snowflake (batch 15 min)
                                                     │         │
                                                     │         └──► dbt transformations
                                                     │                   │
                                                     │                   ▼
                                                     │         ┌────────────────┐
                                                     │         │  Power BI      │
                                                     │         │  Dashboards    │
                                                     │         └────────────────┘
                                                     │
                                                     └──► S3 Data Lake (Parquet)
                                                             │
                                                             └──► Athena ad-hoc
```

### 8.2 Dashboards Power BI (exemples)

1. **Dashboard opérationnel** : courses/h, taux acceptation, ETA médian
2. **Dashboard financier** : revenus, frais Stripe, commissions, fraude
3. **Dashboard chauffeurs** : heures conduites, rating évolution, churn
4. **Dashboard conformité** : rapports MTQ automatisés mensuels

### 8.3 Cron jobs & background tasks

| Job | Fréquence | Runtime | Action |
|-----|-----------|---------|--------|
| `audit_chain_verify` | Nightly 03:00 | Python | Vérifie intégrité hash-chain audit logs |
| `ctq_monthly_report` | 1er du mois | Python | Génère rapport conformité CTQ (PDF + SFTP) |
| `driver_doc_expiry_check` | Daily 08:00 | Python | Notifie chauffeurs docs expirant dans 30j |
| `fraud_model_retrain` | Weekly dim 02:00 | PyTorch | Ré-entraîne modèle fraude sur 90j de données |
| `eta_historical_refresh` | Daily 04:00 | Python | Recalcule multiplicateurs H3 par heure |
| `db_backup_snapshot` | 6h / 4× jour | AWS | Snapshot Aurora + replication cross-region |
| `gdpr_data_purge` | Daily 01:00 | Python | Supprime GPS > 90j, comptes inactifs > 2 ans |
| `surge_pricing_update` | 5 min | Go | Recalcule surge par zone H3 |
| `receipt_generation_queue` | Continu | Python | File Kafka, PDF + email |
| `health_check_external` | 1 min | Node | Ping Stripe/Twilio/SendGrid, alerte si down |

### 8.4 Background tasks (Celery/BullMQ)

- Envoi emails reçus (queue `emails`)
- OCR documents chauffeurs (queue `ocr`, GPU workers)
- Géocodage inverse batch (queue `geo`)
- Notifications push bulk (queue `push`, partitionnement par région)

### 8.5 Stockage par type

| Type de donnée | Système | Justification |
|----------------|---------|---------------|
| Utilisateurs / Courses | PostgreSQL Aurora | ACID, JOIN complexes |
| Audit logs | MongoDB + S3 WORM | Append-only, volume |
| Sessions | Redis Cluster | Faible latence, TTL |
| Positions GPS temps réel | Redis Streams | Pub/Sub, 90j TTL |
| Documents chauffeurs | S3 chiffré AES-256 | Lifecycle, conformité |
| Analytics | Snowflake | Query columnaire rapide |
| Search/fulltext | OpenSearch | Audit search, tickets |
| Files Kafka | Cluster 3 brokers | Event streaming |

---

## IX — Conformité Canada/QC

(Voir section dédiée — résumé)

| Cadre | Exigences | DRAVO |
|-------|-----------|:-----:|
| **PIPEDA** Canada | 10 principes (consentement, limitation, accès, sécurité) | ✅ |
| **Loi 25** Québec | Consentement granulaire, EFVP, notification 72h, portabilité | ✅ |
| **MTQ / CTQ** | Permis système transport, tarification réglementée, inspection véhicule ≤ 7 ans, assurance F.P.Q.5 1M$ | ✅ |
| **PCI-DSS niveau 1** | Tokenisation, segmentation, AOC annuelle | ✅ Stripe Connect |
| **RGPD** (EU visiteurs) | Droit à l'oubli, DPO, consentement | ✅ |
| **AODA** (Ontario) | Accessibilité WCAG 2.1 AA | ✅ cible |
| **Bill C-27** (futur) | Préparation LPVPC | ✅ roadmap |

**Rétention données** : voir tableau détaillé 4.5 (PRD précédent — Compte 2 ans inactif · GPS 90j · Reçus 7 ans · Audit 1-5 ans · PAN jamais stocké).

---

## X — Algorithmes clés

(4 algorithmes complets en pseudo-code déjà documentés — voir document séparé ou ci-dessous résumé)

1. **Driver Matching** — Score proximité + qualité + fiabilité + anti-fatigue + priorité YUL · cascade top 3
2. **ETA Calculation** — Route + trafic temps réel + historique H3 + météo · buffer adaptatif
3. **Payment Processing** — Idempotency key, fraud check, 3DS, Stripe, 85% chauffeur split, retry cascade
4. **Audit Logging** — Hash-chain SHA-256, classification sévérité, WORM S3, intégrité nightly

Algorithmes complémentaires : Fraud Check, Géofencing YUL, SOS

---

## XI — Design System

### Couleurs

| Token | Valeur | Usage |
|-------|--------|-------|
| Primary (Vert écologie) | `#10B981` | Logo, Register, Confirm, online |
| Secondary (Bleu) | `#3B82F6` | Login, Info |
| Destructive (Rouge) | `#EF4444` | SOS, Cancel, Delete |
| Mode sombre/clair | Toggle instantané | 33 écrans |

### Typographie
- Headings: **Bricolage Grotesque** (non générique, distinctif)
- Body: **Manrope**

### Approche Mobile First
- iPhone 14 Pro frame (390×844) pour passager + chauffeur
- Desktop 1440×1024 pour admin
- Breakpoints `sm`, `md`, `lg` partout

### Motion
- Route push 300ms ease-out
- Modal spring damping 26
- Radar pulse 2s
- SOS glow 1.5s

---

## XII — Livraison prototype

### État au 15 janvier 2026

- ✅ **33 écrans** (1 landing + 18 passager + 8 chauffeur + 7 admin)
- ✅ Doc technique complète (ce document)
- ✅ 4 algorithmes documentés
- ✅ 5 diagrammes Mermaid (use case, 4 séquences, classes, activité)
- ✅ Dark mode + FR/EN sur tous les écrans
- ✅ Auth internationale (20 pays) + email/Gmail
- ✅ PDF reçu téléchargeable (jsPDF avec taxes TPS+TVQ)
- ✅ Cartes Leaflet + OSM réelles
- ✅ Testing agent : 98%+ success rate

### Démo recommandée (10 min)

1. **Landing** (30s) — scroll features + villes + chauffeurs CTA
2. **Flow passager** (3 min) — Download → Splash → Onboarding → Auth Gmail → OTP (mode démo visible) → Profile → Home → Search → Vehicle Confort → Confirm → Searching → Driver found → Ride in progress → **SOS** → Complete → Rating
3. **Reçu PDF** (30s) — History → Ride detail → Download PDF (montre vrai PDF qui se télécharge)
4. **Dark mode + FR/EN** (30s) — depuis Settings
5. **Flow chauffeur** (2 min) — Drawer → Mode chauffeur → Auth → 5 docs → Pending → Home → Online → New request → Accept → Pickup
6. **Admin Console** (3 min) — Dashboard KPIs + chart → Live map (markers qui bougent) → Driver validation approve → Audit logs search/filter → Payment audit 3DS → Security logs MFA → Support tickets chat

### Ce qui n'est PAS dans le prototype (vraie production)

- Backend réel (FastAPI/Node) — tout est mocké
- Vraie intégration Stripe/Twilio/SendGrid
- Vrais WebSockets (simulés en frontend)
- Intégrations SAAQ/RCMP
- Apps natives iOS/Android (le prototype est React web)

Ces éléments sont **documentés** dans ce dossier et prêts pour phase 2 (développement production).

---

**Contacts** :
- Engineering : engineering@dravo.ca
- DPO : dpo@dravo.ca
- Support : support@dravo.ca
- Adresse : 1234 Rue Saint-Denis, Montréal, QC H2J 2K9

*Document maintenu par l'équipe DRAVO · v1.4 · 15 janvier 2026*
