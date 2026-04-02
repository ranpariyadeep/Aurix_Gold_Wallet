# Aurix - Digital Gold Wallet

Aurix is a full-stack fintech demo for buying and selling digital gold against a EUR wallet. The current implementation uses a fixed mock gold price of 65 EUR per gram, which keeps the app deterministic and removes dependence on external price APIs.

## Highlights

- JWT-based authentication with protected user routes
- EUR wallet seeded at 1,000 EUR per user
- Buy and sell gold with a 1 percent execution spread
- Immutable transaction history with before/after balance snapshots
- Public price endpoint for the landing page
- Responsive React UI with separate wallet, transaction, and history views

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Axios |
| Backend | Node.js, Express, express-async-errors |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Validation | Joi |
| Security | Helmet, CORS, password hashing |

## Architecture Overview

The codebase is structured as a thin HTTP layer over a service layer:

```text
aurix/
├── backend/
│   ├── server.js              # Starts the server and connects to MongoDB
│   └── src/
│       ├── app.js             # Express app, middleware, and route mounting
│       ├── config/            # Environment and database setup
│       ├── controllers/       # HTTP request/response handlers
│       ├── middleware/        # Auth, validation, and error handling
│       ├── models/            # Mongoose schemas
│       ├── routes/            # API route definitions
│       ├── services/          # Business logic and persistence coordination
│       └── utils/             # Shared helpers and constants
└── frontend/
     └── src/
          ├── components/        # Dashboard and shared UI components
          ├── context/           # Auth state and session persistence
          ├── hooks/             # Client-side state helpers
          └── services/          # API wrappers for backend endpoints
```

### Architecture Decisions

1. **Service-first backend**

    Controllers stay small and mostly translate HTTP input into service calls. The trade logic, wallet updates, and transaction persistence live in services, which keeps the business rules testable and avoids duplicating logic across routes.

2. **Static price service**

    The app now uses a fixed base price of 65 EUR per gram. This simplifies the demo, keeps calculations repeatable, and makes the trading flow independent from external API outages or quota limits.

3. **Spread applied at execution time**

    Buy orders use spot price + 1 percent, and sell orders use spot price - 1 percent. The spread is computed at execution time rather than stored separately, so the price used for a trade is always derived from the current price service value.

4. **Snapshot-based transactions**

    Each transaction stores before/after EUR and gold balances. That makes the history immutable and auditable, and it removes the need to reconstruct balances by replaying prior trades.

5. **Tolerance-based balance checks**

    Currency and gram calculations use small tolerances to avoid false failures from floating-point rounding. This matters when users spend or sell amounts that should exactly clear a balance.

6. **One wallet per user**

    Wallet data is modeled as a single document per user. That keeps balance reads simple and reduces the amount of aggregation needed for the dashboard.

7. **JWT-protected API surface**

    Authentication is stateless. The frontend stores the token locally and sends it to protected routes, which makes the API easy to scale horizontally later.

## Database Schema

### User

| Field | Type | Notes |
|---|---|---|
| firstName | String | Required, trimmed, 2 to 50 chars |
| lastName | String | Required, trimmed, 2 to 50 chars |
| email | String | Required, unique, lowercased |
| password | String | Required, bcrypt hashed, excluded from normal queries |
| phone | String | Optional |
| address | Object | Optional nested address fields |
| verified | Boolean | Defaults to false |
| role | String | `user` or `admin` |
| isActive | Boolean | Soft-disable flag |
| lastLogin | Date | Last successful login |

Key behavior:

- Passwords are hashed in a pre-save hook.
- The model exposes a profile helper that omits the password.

### Wallet

| Field | Type | Notes |
|---|---|---|
| userId | ObjectId | References `User`, one wallet per user |
| eurBalance | Number | Defaults to 1000, minimum 0 |
| goldBalance | Number | Defaults to 0, minimum 0 |
| totalInvested | Number | Total EUR spent buying gold |
| totalGoldSold | Number | Total EUR received from selling gold |
| currentPortfolioValue | Number | Gold balance multiplied by current price |

Key behavior:

- Index on `userId` for fast wallet lookups.
- A summary helper returns total portfolio value as EUR balance plus gold value.

### Transaction

| Field | Type | Notes |
|---|---|---|
| userId | ObjectId | References `User` |
| type | String | `buy`, `sell`, or `transfer` |
| amount | Number | EUR amount for the transaction |
| goldQuantity | Number | Gold quantity in grams |
| pricePerGram | Number | Execution price used for the trade |
| eurBefore | Number | EUR balance before execution |
| eurAfter | Number | EUR balance after execution |
| goldBefore | Number | Gold balance before execution |
| goldAfter | Number | Gold balance after execution |
| status | String | `pending`, `completed`, or `failed` |
| description | String | Optional freeform note |
| recipientUserId | ObjectId | Reserved for transfer flows |
| fee | Number | Optional fee field |

Key behavior:

- Indexes support history queries by user and creation date.
- The model acts as the audit trail for wallet state changes.

## API Design

All responses follow a simple JSON pattern with a `success` flag and resource-specific payloads.

### Auth APIs

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | No | Create a user account |
| POST | `/api/auth/login` | No | Authenticate and return a token |
| GET | `/api/auth/me` | Yes | Fetch the current user profile |
| PUT | `/api/auth/profile` | Yes | Update profile information |

### Wallet APIs

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | `/api/wallet/public/price` | No | Public mock gold price for the landing page |
| GET | `/api/wallet/balance` | Yes | Return wallet details and current price |
| GET | `/api/wallet/summary` | Yes | Return balances, price stats, and summary data |
| GET | `/api/wallet/price` | Yes | Return detailed price information |

### Transaction APIs

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/api/transactions/buy` | Yes | Buy gold using EUR |
| POST | `/api/transactions/sell` | Yes | Sell gold for EUR |
| GET | `/api/transactions/history` | Yes | Return paginated transaction history |
| GET | `/api/transactions/:transactionId` | Yes | Return a single transaction |
| GET | `/api/transactions/stats/overview` | Yes | Return aggregate transaction stats |

### Request and Response Notes

- Buy requests send `eurAmount`.
- Sell requests send `goldGrams`.
- Buy and sell endpoints validate the amount range before executing.
- Successful trades return the created transaction plus updated wallet-related data.
- Errors return structured JSON with a readable message.

## Scaling Approach

The app is intentionally simple today, but the current structure leaves room to scale in a few clean steps:

1. **Stateless API layer**

    JWT auth and service-based request handling make it easy to add more backend instances behind a load balancer.

2. **Add caching where it matters**

    The price service is currently in memory. If the app grows, move that data to Redis or a dedicated cache so price reads do not depend on a single process.

3. **Keep transactions paginated and indexed**

    Transaction history is already paginated. If usage grows, keep compound indexes on `userId` and `createdAt` so history queries stay fast.

4. **Separate read and write concerns**

    Wallet reads and transaction writes are already split at the service layer. That makes it easier to optimize read-heavy endpoints later without touching trade execution logic.

5. **Add async processing for non-critical work**

    Notifications, analytics, and periodic reporting can move to background jobs instead of blocking buy/sell flows.

6. **Apply rate limiting and abuse controls**

    The API already has the configuration hooks for rate limiting. Wiring those controls into the Express app would harden the public surface.

7. **Use observability from day one**

    Structured logs, request IDs, metrics, and error tracing become more important as the app serves more users and more transactions.

## Improvements With More Time

1. **Wire in rate limiting**

    The app has rate-limit configuration values, but the middleware still needs to be connected to the Express pipeline.

2. **Add automated tests**

    I would add integration tests for register/login, wallet reads, buy/sell flows, and balance edge cases using Supertest and an in-memory MongoDB instance.

3. **Add better audit and reporting views**

    A dashboard for realized gain/loss, monthly totals, and wallet performance would make the product easier to use and easier to evaluate.

4. **Add transfer support**

    The transaction model already reserves fields for transfer-style flows, but the routes and service logic are not implemented yet.

5. **Add admin tooling**

    An admin panel for user management, manual wallet review, and price overrides would help with support and demo scenarios.

6. **Containerize the stack**

    A Docker setup for the backend, frontend, and MongoDB would make local setup and deployment more repeatable.

7. **Improve frontend UX around history and summaries**

    The current UI is functional, but more charting, filtering, and export options would make it feel more complete.

## Local Development

### Prerequisites

- Node.js 18 or newer
- MongoDB running locally or hosted on Atlas

### Install

```bash
git clone <repo-url>
cd Aurix

cd backend
npm install

cd ../frontend
npm install
```

### Configure Backend Environment

```bash
cd backend
cp .env.example .env
```

Minimum required value:

- `JWT_SECRET`

Optional but commonly used values:

- `MONGO_URI`
- `PORT`
- `CORS_ORIGIN`

### Run the App

```bash
# Backend
cd backend
npm run dev

# Frontend
cd ../frontend
npm run dev
```

The frontend default API URL is `http://localhost:5000/api`, so either keep the backend on port 5000 or update `VITE_API_BASE_URL` to match your backend port.

## Notes

- The README reflects the current static-price implementation, not the older live-price version.
- The backend still exposes a public price endpoint for the landing page, but it returns the internal mock price.
