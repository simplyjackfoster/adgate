# Running AdGate Locally

This guide documents how to run the AdGate monorepo in development mode.

## Prerequisites

- **Node.js** (v18 or later)
- **pnpm** (v8) — the workspace package manager
- **Turbo** — installed automatically as a dev dependency

## Project Structure

AdGate is a **pnpm + Turborepo monorepo** containing three Next.js applications and a set of shared packages:

```
adgate/
├── apps/
│   ├── scan/        → Next.js app on port 3001
│   ├── dashboard/   → Next.js app on port 3002
│   └── advertise/   → Next.js app on port 3003
├── backend/         → Backend service
├── packages/
│   ├── ui/          → Shared React component library
│   ├── auth/        → Auth utilities
│   ├── api-client/  → Typed API client
│   ├── types/       → Shared TypeScript types
│   └── tailwind-config/ → Shared Tailwind configuration
└── infra/           → AWS CDK infrastructure
```

## Steps to Run

### 1. Install Dependencies

From the repo root, install all workspace dependencies in one command:

```bash
pnpm install
```

pnpm resolves all workspace packages (apps and packages) together using the `pnpm-workspace.yaml` configuration.

### 2. Start the Development Servers

```bash
pnpm dev
```

This runs `turbo run dev --parallel`, which starts all packages that have a `dev` script simultaneously. Turbo handles the orchestration — all three Next.js apps boot in parallel.

### Running a Single App

If you only want to run one app, use Turbo's `--filter` flag:

```bash
# Scan app only
pnpm turbo run dev --filter=@adgate/scan

# Dashboard app only
pnpm turbo run dev --filter=@adgate/dashboard

# Advertise app only
pnpm turbo run dev --filter=@adgate/advertise
```

Or use pnpm's `--filter` directly:

```bash
pnpm --filter @adgate/dashboard dev
```

## App URLs

| App       | URL                     | Description              |
|-----------|-------------------------|--------------------------|
| scan      | http://localhost:3001   | Scan / intake interface  |
| dashboard | http://localhost:3002   | Analytics dashboard      |
| advertise | http://localhost:3003   | Advertiser portal        |

## Other Useful Commands

| Command                  | Description                                |
|--------------------------|--------------------------------------------|
| `pnpm build`             | Production build of all packages           |
| `pnpm build:frontend`    | Build only the three Next.js apps          |
| `pnpm build:backend`     | Build only the backend                     |
| `pnpm lint`              | Run ESLint across all packages             |
| `pnpm type-check`        | Run TypeScript type checking               |
| `pnpm test`              | Run all tests                              |
| `pnpm format`            | Prettier-format all TS/TSX/JSON/MD files   |
| `pnpm clean`             | Remove all build artifacts and node_modules|

## Troubleshooting

### Port Already in Use

If you see `EADDRINUSE` errors on ports 3001–3003, another process is already running the dev servers. Check with:

```bash
lsof -i :3001 -i :3002 -i :3003
```

Kill the occupying processes or they may already be your running dev servers.

### Dependency Issues

If you encounter missing module errors, re-run the install from the repo root:

```bash
pnpm install
```

Never run `npm install` or `yarn` inside individual packages — this will break the pnpm workspace hoisting.
