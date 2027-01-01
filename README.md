# FAIRUZA

FAIRUZA is a global social, messaging, video and creator platform.

## Stack
- Next.js App Router / React / TypeScript
- PostgreSQL (Neon) — development and production branches are kept separate
- Render for hosting

## Local development
1. Install Node.js 20.9 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add development-only values when database integration is ready.
4. Run `npm run dev`.

## Deployment
Render build command: `npm install && npm run build`
Render start command: `npm start`

Do not add production credentials to source control. The official FAIRUZA logo asset will be added unchanged when the original file is available in the project workspace.
