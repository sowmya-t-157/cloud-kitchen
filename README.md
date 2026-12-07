# cloud-kitchen

Monorepo with a Node.js/Express TypeScript backend and a React Native (Expo) client.

## Structure

- `server` - Express + TypeScript API
- `client` - React Native app (Expo)

## Prerequisites

- Node.js 18+
- npm 9+ (or compatible)

## Setup

```bash
npm install
```

## Server

```bash
cp server/.env.example server/.env
npm run dev:server
```

The API runs at `http://localhost:3000`. Health check: `GET /health`.

Other commands:

```bash
npm run build:server
npm run typecheck:server
```

## Client (React Native / Expo)

```bash
npm run dev:client
```

Then follow the Expo CLI prompts to run on iOS, Android, or web.
