# FORM AI — Nutrition & Training Coach

A native iOS-first Expo Router app implementing the FORM AI "Kinetic Precision" design system: an AI-coached nutrition and training tracker with meal scanning, chat-based coaching, workout logging, and progress analytics. Built to run in **Expo Go** on a physical iPhone.

## Product overview

FORM AI pairs a mock AI coach with meal logging (photo scan or manual entry) and structured strength training to give the user a single daily view of calories, macros, recovery, and training load. Five tabs anchor the experience: **Today, Coach, Scan, Training, Progress**, plus a full onboarding flow and a Settings/Subscription area.

All "AI" and network-backed behavior in this build is powered by typed mock services (see [Mock services](#mock-services--future-integration) below) so the whole app is fully interactive offline, with no backend required.

## Technology stack

- **Expo SDK 57** / React Native 0.86 / React 19, **TypeScript strict mode**
- **Expo Router** (file-based navigation, typed routes) with a fully custom tab bar
- **Zustand** (+ `persist` middleware over `@react-native-async-storage/async-storage`) for all app state
- `expo-camera`, `expo-image-picker`, `expo-haptics`, `expo-blur`, `expo-linear-gradient`, `expo-localization`
- `react-native-svg` for charts and rings (no heavy charting library)
- `@expo-google-fonts/inter` + `@expo-google-fonts/geist-mono` for the type system
- Custom lightweight i18n (English / Arabic) with logical RTL layout — no `i18next` dependency

## Folder structure

```text
app/                          Expo Router routes
  _layout.tsx                 Root providers: fonts, theme, i18n, root Stack
  index.tsx                   Redirect: onboarding vs (tabs)
  onboarding/                 9-step onboarding flow
  (tabs)/                     Today, Coach, Scan, Training, Progress
  meal/                       result (scan review), manual (food search), [id] (detail)
  workout/                    [id] (preview), active (session), summary
  settings/                   index, subscription, privacy, ai-memory

src/
  design-system/              colors, typography, spacing, shadows, motion, theme.tsx, fonts.ts
  localization/                en.ts, ar.ts, i18n.tsx (LocalizationProvider + useTranslation)
  components/
    common/                   Button, Card, AppText, Row, ScreenContainer, RingProgress, ...
    onboarding/                OnboardingShell, SelectionCard
    navigation/                custom TabBar
    charts/                    LineChart (react-native-svg)
  store/                       zustand stores (settings, profile, nutrition, training, coach, progress, subscription, mealDraft)
  services/                    mealAnalysisService, coachService, subscriptionService (typed interfaces + Mock* implementations)
  data/                        seed.ts (demo data), foodDatabase.ts, images.ts
  types/domain.ts              shared domain types
```

## Installation

```bash
npm install
```

## Run on your physical iPhone with Expo Go

1. Install **Expo Go** from the App Store on your iPhone.
2. Start the dev server:

```bash
npx expo start
```

3. Scan the QR code shown in the terminal with your iPhone's Camera app (it will offer to open in Expo Go), or open the Expo Go app and paste the URL manually.
4. Your phone and computer must be on the **same Wi-Fi network** for the default LAN connection.

If the QR/LAN connection doesn't work (corporate network, VPN, isolated Wi-Fi):

```bash
npx expo start --tunnel
```

This routes the connection through Expo's tunnel service — slower, but works across networks.

## Scripts

```bash
npm run start     # expo start
npm run android    # expo start --android
npm run ios        # expo start --ios (requires macOS + Xcode for a simulator)
npm run web        # expo start --web (used for automated UI verification during development)
```

Additional verification commands used while building this app:

```bash
npx expo install --fix   # keep native deps aligned with the installed Expo SDK
npx expo-doctor           # 20/20 checks passing
npx tsc --noEmit          # TypeScript strict mode, 0 errors
```

There is no ESLint config in this project (the `blank-typescript` template does not include one) — `tsc --noEmit` is the enforced correctness gate.

## Mock services & future integration

Every "smart" or paid feature is behind a typed interface with a `Mock*` implementation, so a production backend or native SDK can be swapped in without touching UI code:

| Interface | File | Mock behavior | Production replacement |
|---|---|---|---|
| `MealAnalysisService` | `src/services/mealAnalysisService.ts` | Picks a plausible result from a small library per meal type, jitters macros ±3–5% | Real vision model / nutrition API |
| `CoachService` | `src/services/coachService.ts` | Rule-based responses driven by live app state (remaining macros, today's workout, weight trend, coaching style) + keyword matching for free text | LLM-backed coach with the same `CoachContext` shape |
| `SubscriptionService` | `src/services/subscriptionService.ts` | Resolves after a short delay, no real payment | RevenueCat / StoreKit via a development build |

Apple Health and push notifications are simulated the same way: `settings.healthConnected` / `settings.notificationsEnabled` flip to `true` after a short delay in onboarding, with an explanatory comment at the call site — no HealthKit or push token is ever requested, since both require a development build (see below).

## Localization & RTL

- `src/localization/en.ts` / `ar.ts` are plain object dictionaries; `useTranslation()` provides `t(key, vars)`, `language`, `isRTL`.
- RTL is implemented **logically**, not via `I18nManager.forceRTL` — flipping that flag requires a full native reload to take effect reliably, which is awkward in Expo Go. Instead:
  - `<Row>` flips `flexDirection` to `row-reverse` when `isRTL`.
  - `<AppText>` defaults `textAlign`/`writingDirection` from `isRTL`.
  - Directional icons (back chevrons) are swapped explicitly per screen; non-directional icons are left alone.
- Switching language in Settings → Language is instant, no app restart needed.

## Theming

- `src/design-system/colors.ts` defines a `ColorTokens` shape with two implementations: `darkColors` (the literal "Kinetic Precision" palette from the design source) and `lightColors` ("Warm Bone" background, contrast-checked brand/semantic colors for on-white text).
- Settings → Appearance cycles System → Light → Dark; System follows `useColorScheme()`.

## Known Expo Go limitations

These are documented tradeoffs of staying inside Expo Go (no custom native modules), not bugs:

- **Apple Health**: no HealthKit access is possible in Expo Go. `healthConnected` is a simulated boolean flipped from Settings/onboarding.
- **Push notifications**: Expo Go can request the OS notification permission, but reliable scheduled/remote push needs a development build with a registered push token. `notificationsEnabled` is simulated.
- **In-app purchases**: no StoreKit/Play Billing in Expo Go. `SubscriptionService` is fully mocked; no real money moves.
- **RN `Modal` on `react-native-web`**: during development we found `react-native-web`'s `Modal` component would not reliably hide again after `visible` flipped back to `false` in this Metro/RN Web combination (confirmed via direct state-inspection, not a logic bug). All in-app overlays (rest timer, ingredient editor, exercise replacement) were rewritten as conditionally-rendered absolutely-positioned `View`s instead of `<Modal>`, which is also the simpler, more portable pattern and works identically on native.
- **`Alert.alert`**: used for irreversible confirmations (finish workout, delete account, discard workout). `Alert` has no visual implementation on `react-native-web` in this setup, so those specific confirmations could only be code-reviewed, not exercised in the browser preview used during development — `Alert.alert` is a mature, long-standing native API and is expected to work normally on-device.

## Development-build upgrade path

To move past Expo Go for a real App Store release, generate a development build (`npx expo prebuild` / EAS Build) and then:

- **HealthKit**: add `expo-health` or a native HealthKit module; replace the simulated `healthConnected` flag with a real read/write flow behind the same Settings UI.
- **Sign in with Apple**: add `expo-apple-authentication`.
- **Push notifications**: add `expo-notifications` token registration + a backend to send scheduled/remote pushes.
- **In-app purchases**: integrate RevenueCat or `expo-in-app-purchases`; implement `SubscriptionService` against it, keeping the existing interface so `settings/subscription.tsx` needs no changes.
- **Face ID**: `expo-local-authentication` gate in front of the root layout.
- **Background tasks / widgets**: `expo-background-task`, a native widget extension (development build + Xcode).
- **Production AI backend**: implement `MealAnalysisService` / `CoachService` against a real API, keeping the same method signatures.

## Troubleshooting

- **"Unmatched Route" after a code change**: hard-reload the app in Expo Go (shake → Reload), Metro sometimes needs a fresh JS bundle after route file renames.
- **Camera/photo picker permission stuck denied**: Settings → FORM AI → re-enable Camera/Photos, or use "Enter meal manually" as a fallback (always available).
- **Metro cache weirdness after big changes**: `npx expo start --clear`.
- **LAN connection fails**: use `npx expo start --tunnel`.
