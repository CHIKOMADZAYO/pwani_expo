# PwaniGo — Explore Boats

A Vite + React + Tailwind CSS app for comparing boats across Kenya's coast
(traditional dhows, private motorboats, snorkelling vessels, deep-sea fishing charters).

## Requirements

- [Node.js](https://nodejs.org/) (v22+ recommended)
- npm (bundled with Node.js)

## Local setup

From the `pwani_expo` directory:

```powershell
# 1. Install dependencies
npm install

# 2. Copy the env example and fill in your keys
cp .env.example .env
# then edit .env with your GEMINI_API_KEY and VITE_GOOGLE_MAPS_API_KEY
```

`GEMINI_API_KEY` is for Gemini AI API calls (server-only, never exposed to the browser).
`VITE_GOOGLE_MAPS_API_KEY` is for the Google Maps JavaScript API and is required client-side — restrict it by HTTP referrer in Google Cloud Console.
`VITE_API_BASE_URL` points to the Django API for M-Pesa checkout. It defaults to
`http://localhost:8000` during development and the current origin in production.
Never put Daraja credentials in a `VITE_*` variable.

See [`../backend/README.md`](../backend/README.md) for Django and Daraja setup.

## Run locally

```powershell
# Start the dev server on http://localhost:3000
npm run dev
```

The dev server is configured with `--port=3000 --host=0.0.0.0`.

## Build for production

```powershell
npm run build
```

Output goes to `dist/`. Preview the production build locally with:

```powershell
npm run preview
```

## Other scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Type-check with TypeScript (`tsc --noEmit`) |
| `npm run clean` | Remove `dist/` and `server.js` |

## Notes

- The project ships a `bun.lock` but `bun` is not required; `npm install` works fine.
- HMR is disabled when `DISABLE_HMR=true` is set in the environment.

## API key security

| Key | Visible to browser? | How to secure |
|-----|---------------------|---------------|
| `GEMINI_API_KEY` | No | Keep server-side only. Never prefix with `VITE_`. |
| `VITE_GOOGLE_MAPS_API_KEY` | Yes (required by Maps JS SDK) | Restrict by **HTTP referrer** (your domain) and **API** (Maps JavaScript API only) in Google Cloud Console; set quotas and billing alerts. |

Any variable prefixed with `VITE_` is inlined into the frontend bundle by Vite and can be read in DevTools. Do not add secrets with that prefix.

## Firebase / Google sign-in setup

Google sign-in uses `signInWithRedirect` (see `src/firebase.ts`). For it to work:

1. In Firebase Console → Authentication → Sign-in method, enable **Google**.
2. Add your project support email if prompted.
3. In Firebase Console → Authentication → Settings → **Authorized domains**, add:
   - `localhost` (for local development)
   - your production domain (e.g. `your-app.firebaseapp.com`)
4. The `oauthClientId` in `firebase-applet-config.json` must match a Google Cloud OAuth client ID created for a **Web application** with authorized JavaScript origins (`http://localhost:3000`) and redirect URIs (`https://neat-outlet-gg33w.firebaseapp.com/__/auth/handler`).
5. For email/password sign up/sign in, enable **Email/Password** under Authentication → Sign-in method in Firebase Console.

If sign-in fails, check the browser console — `InfoModals.tsx` now logs the Firebase auth error code and message.

## Firebase config file

`firebase-applet-config.json` is **gitignored** and contains real credentials — do not commit it.

1. Copy `firebase-applet-config.example.json` → `firebase-applet-config.json`.
2. Fill in your Firebase project values from the Firebase Console → Project Settings → General.
3. Set `oAuthClientId` to your Google Cloud OAuth client ID for a **Web application**.

## Partners & collaborators

PwaniGo is built for Kenya's coastal tourism ecosystem. We aim to collaborate with:

| Partner | Role |
|---------|------|
| Kenya Maritime Authority (KMA) | Vessel safety regulation, licensing, and marine safety standards |
| Kenya Coast Tourist Association (KCTA) | Coastal tourism operator network and destination marketing |
| Kenya Wildlife Service (KWS) | Marine park access, Kisite-Mpunguti and Watamu Marine National Park partnerships |
| Kenya Ferry Services | Pier coordination and departure scheduling at Likoni and Mtongwe |
| County governments (Mombasa, Kilifi, Kwale, Lamu) | Pier infrastructure, local operator registration, and tourism licensing |
| Kenya Tourism Board (KTB) | National destination promotion and traveler trust |
| Local beach management units (BMUs) | Community-based boat operator verification and sustainable fishing practices |
| M-Pesa / Safaricom | Mobile money deposit and payment verification for bookings |

Interested in partnering? Open an issue or contact the maintainers through the repo.



