# TTN Scanner — Frontend

Web UI for a warehouse parcel-scanning station. Works with a USB barcode scanner: the input is always focused, a scan ends with `Enter`, and every result is confirmed with a sound and a toast, so the operator doesn't have to look at the screen.

**Live demo:** https://ttn-scanner-front.vercel.app
Backend: [ttn-scanner-back](https://github.com/danylo-manuliak/ttn-scanner-back)

## Features

- **Scan**: send a Nova Poshta waybill (TTN) to the backend, which finds and marks the order in SalesDrive CRM
- **Returns**: a separate mode for scanning returned parcels
- **Scanned list**: paginated history (TTN, scan date, order ID, return flag)
- **Audio feedback** (Howler.js): different sounds for success, "already scanned" and error
- Toast notifications with backend error messages

## Tech stack

React 19 · TypeScript · Vite · React Router 7 · Tailwind CSS · axios · Howler.js · Day.js

## Pages

| Route | Page |
|---|---|
| `/` | Scanning |
| `/povernenna` | Return scanning |
| `/scanned` | Scanned parcels |

## Getting started

```bash
npm install
echo "VITE_BASE_URL=http://localhost:8000/api" > .env
npm run dev
```

| Variable | Description |
|---|---|
| `VITE_BASE_URL` | Backend API URL |

## Scripts

- `npm run dev`: dev server
- `npm run build`: type-check and production build
- `npm run preview`: preview the build
