# FORM AI

An Expo 57 nutrition and training coach for iOS, Android, and web. The app
includes camera-based food scanning flows, progress analytics, active workouts,
coach experiences, subscriptions, localization, and a reusable design system.

## Requirements

- Node.js 20 or newer
- npm
- Expo Go or an Android/iOS development build

## Development

```bash
npm install
npm run typecheck
npm start
```

Use `npm run android`, `npm run ios`, or `npm run web` for a specific platform.

## Project structure

- `src/app/` — Expo Router screens and layouts
- `src/components/` — shared interface components
- `src/design-system/` — tokens and reusable visual primitives
- `src/store/` — persisted application state
- `assets/` — icons and splash artwork

The current scanning and coaching experiences are product-ready demos. Connect
the isolated service layer to production nutrition, authentication, and billing
providers before accepting real customer data or payments.
