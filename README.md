# Turbo Monorepo Starter

This repository is configured as a Turbo monorepo with three apps:

- `apps/client`: React + Vite + TypeScript frontend
- `apps/server`: Fastify TypeScript BFF layer that calls an upstream API server
- `apps/e2e`: Playwright end-to-end test project

## Stack included

- React + Vite
- Zustand
- TanStack React Query
- TanStack Router
- Fastify
- shadcn/ui-style component setup
- Vitest (unit tests)
- Storybook
- TypeScript
- Turborepo

## Getting started

```bash
npm install
```

Run all dev servers with Turbo:

```bash
npm run dev
```

Run client only:

```bash
npm run dev --workspace @repo/client
```

Run server only:

```bash
npm run dev --workspace @repo/server
```

Run unit tests:

```bash
npm test
```

Run e2e tests:

```bash
npm run e2e
```

Run Storybook:

```bash
npm run storybook
```