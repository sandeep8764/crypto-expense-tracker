# 🪙 Crypto Expense Tracker with Wallet Integration

A production-grade, highly scalable Web3 financial operations platform built to monitor fiat expenses alongside multi-layer Ethereum ecosystem activity. Featuring real-time price synchronization via decentralized node relays, event-driven wallet ledger auditing, secure identity perimeters, and zero-knowledge layout analytics reporting.

[![System Status](https://shields.io)](#)
[![License](https://shields.io)](LICENSE)
[![Node Version](https://shields.io)](#)
[![Web3 Runtime](https://shields.io)](#)

---

## 🏗️ System Architecture & Data Topology

The platform separates responsibilities cleanly between a stateless Express API cluster, an optimized caching mesh for ephemeral blockchain quotes, and a transactional document store for historical operational ledgers.

### 1. Unified Request & Blockchain Synchronization Architecture
This system interaction topology details how MetaMask clients cross-reference transaction intents against decentralized node infrastructures (Alchemy/Infura) while keeping the synchronized backend relational state unified.

```mermaid
graph TD
    subgraph Client Tier [Client Tier - Browser Context]
        A["React 19 SPA (Vite)"] -->|1. Sign Message / Payloads| B["MetaMask Extension Browser Wallet"]
        A -->|2. App State HTTP Request| C["Express API Gateway Engine"]
    end

    subgraph Security Layer [Perimeter Security Engine]
        C -->|Validate JWT Header| D{"JSON Web Token Authentication Middleware"}
    end

    subgraph Service Tier [Application Service Processing Cluster]
        D -->|Valid Session| E["Wallet Optimization Service"]
        D -->|Valid Session| F["Expense Metric Engine"]
    end

    subgraph Blockchain Mesh [Web3 Node Mesh & Indexing]
        B -->|JSON-RPC Broadcast| G["Ethereum Mainnet / Sepolia"]
        E -->|Read Block Headers| H["Alchemy API Infrastructure Gateway"]
        H -.->|Poll Ledger State| G
        E -->|Fetch Real-Time Price Oracle| I["CoinGecko Market Data API"]
    end

    subgraph Persistence Layer [Core Persistence Topology]
        F -->|Transactional Write| J[(MongoDB Cluster Database)]
        E -->|Cache Session Data| K[(Redis Ephemeral Memory Layer)]
    end
```

### 2. Transaction Audit & Categorization Event Cycle
sequenceDiagram
    autonumber
    actor User as "Authorized Client User"
    participant UI as "React SPA Application View"
    participant API as "Express Server Core"
    participant RPC as "Alchemy JSON-RPC Relay"
    database DB as "MongoDB Database Cluster"

    User->>UI: Request Transaction Sync (Provide TxHash)
    UI->>API: POST /api/transactions "{ txHash: '0x3a1b...' }"
    note over API: Run express-validator schemas
    
    API->>RPC: eth_getTransactionByHash(txHash)
    RPC-->>API: Return On-Chain Tx Data (Value, Gas Used, Timestamp)
    
    API->>API: Calculate Native Token/Fiat Exchange Rate via Oracle
    API->>DB: Persist Unified Record (userId, txHash, amount, categorization)
    DB-->>API: Write Confirmation State Acknowledged
    
    API-->>UI: Return HTTP "201 Created" with JSON Record Data
    UI-->>User: Refresh Dashboard View & Update Budget Bars

---

## 🛠️ Enterprise Directory Structure


The repository is organized as a monorepo tracking isolated frontend and backend services alongside unified container deployment scripts:

```text
crypto-expense-tracker/
├── .github/
│   └── workflows/            # CI/CD pipeline automation scripts (Testing & Linting)
├── backend/                  # Production Node.js / Express API Engine Core
│   ├── src/
│   │   ├── config/           # Database pool orchestration & environment validations
│   │   ├── controllers/      # Network adapters mapping payload responses
│   │   ├── middleware/       # JWT auth filters, rate limiters, error hooks
│   │   ├── models/           # Indexed Mongoose/MongoDB object schemas
│   │   ├── routes/           # Domain-isolated URI endpoint routing tables
│   │   ├── utils/            # Shared algorithmic math providers (Crypto converters)
│   │   └── server.js         # Process bootstrapper and cluster daemon entry point
│   ├── tests/                # Unit & integration suite specifications
│   ├── .env.example          # Baseline template file for environment configurations
│   ├── .eslintrc.json        # Static analysis linter strict rules
│   └── package.json          # Server runtime dependency management matrix
├── frontend/                 # React 19 Client SPA
│   ├── public/               # Static network assets & asset fallback items
│   ├── src/
│   │   ├── components/       # Atomic layout trees (UI primitives, buttons, bars)
│   │   ├── context/          # Web3 providers, wallet sessions, and JWT stores
│   │   ├── hooks/            # Custom functional reactive layers (`useMetaMask`)
│   │   ├── pages/            # View entry layouts (Dashboard, Analytics, Budgets)
│   │   ├── services/         # Structured Axios HTTP service modules
│   │   └── main.jsx          # Virtual DOM hydration wrapper script
│   ├── .env.example          # Environment boundaries configuration blueprint
│   ├── nginx.conf            # Production single-page application router mapping
│   ├── tailwind.config.js    # Strict atomic theme definitions and dark layouts
│   └── vite.config.js        # Native JavaScript optimization build profiles
├── docker-compose.yml        # Development multi-container infrastructure orchestration
└── README.md                 # Primary system manual documentation asset
```


## 🎛️ Local Multi-Container Staging (`docker-compose.yml`)

Spin up the entire application mesh—including database persistence layers, background caching, and hot-reloading development servers—with a single runtime execution command:

```yaml
version: '3.8'

services:
  backend-api:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://db_mongo:27017/crypto-expense-tracker
      - JWT_SECRET=staging_secret_key_dont_use_in_prod
      - REDIS_URL=redis://cache_redis:6379
    depends_on:
      - db_mongo
      - cache_redis

  frontend-client:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "5173:80"
    depends_on:
      - backend-api

  db_mongo:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

  cache_redis:
    image: redis:alpine
    ports:
      - "6379:6379"

volumes:
  mongo_data:
```
## 📐 UI Structural Component Blueprint

The client interface layout translates raw reactive Web3 data properties into design modules:

| Core Component Context | Directory Target Path | Managed Internal States & Sub-Hooks | Functional Architecture Purpose |
| :--- | :--- | :--- | :--- |
| `WalletProvider` | `frontend/src/context/` | Wallet address hashes, current chain network ID, connect status indicators | Global provider context injecting signature authentication into child views. |
| `TransactionGrid` | `frontend/src/components/` | Active dynamic sort configurations, tracking page offset pagination values | Displays audited blockchain transaction listings with deep searching arrays. |
| `AnalyticsDashboard` | `frontend/src/pages/` | Chart toggle dimensions (Weekly vs. Monthly), rendering data cache arrays | Renders transactional metrics maps using optimized canvas frameworks. |

## 🛡️ Web3 Infrastructure Hardening Parameters

*   **Checksum Verification:** Normalizes all connected signatures using lower-case checking strategies to block spoofed tracking address parameters.
*   **Provider Isolation Rules:** Restricts incoming blockchain connection interfaces explicitly to secure window proxies, mitigating external script payload injection avenues.
*   **Replay Attack Countermeasures:** Incorporates on-chain block index parameters when tracking events to verify that an uploaded expense transaction hash cannot be double-counted or mapped onto another user profile.

