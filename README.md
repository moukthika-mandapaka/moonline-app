# 🌙 Moonline

> *Your stars. Your truth. Every morning.*

Moonline is a personalized daily affirmation app for Android, built with Expo + React Native. Each day, it generates a unique quote tailored to your zodiac sign — blending astrology, self-help, and real talk into a single card that feels written just for you.

---

## Screenshots

| Onboarding | Today's Card | History | Profile |
|---|---|---|---|
| *Name → Birthdate → Zodiac* | *Animated tarot card* | *30-day archive* | *Edit your profile* |

---

## Features

- **Personalized daily affirmations** — generated fresh each day using your zodiac sign, horoscope data, and Claude AI
- **Animated tarot card UI** — 3D perspective card with a deep space aesthetic, ornate borders, and twinkling star background
- **Zodiac inference** — automatically calculates your sign from your birthdate (with manual override)
- **30-day history** — browse every card you've received
- **Midnight refresh** — new card generates automatically at midnight via background task
- **Offline fallbacks** — curated fallback quotes for all 12 signs when APIs are unavailable
- **Profile persistence** — your name, birthdate, and sign are saved locally and survive app restarts

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native + Expo SDK 52 |
| Navigation | Expo Router (file-based) |
| State | Zustand + AsyncStorage |
| Animations | React Native Reanimated |
| Fonts | Viaoda Libre (Google Fonts) |
| Background tasks | expo-background-fetch + expo-task-manager |
| Build | EAS Build (cloud APK) |

---

## API Layer

Moonline uses a three-tier quote generation pipeline:

```
1. API Ninjas      →  Daily horoscope for your zodiac sign
2. ZenQuotes       →  Daily affirmation seed quote
3. Claude API      →  Merges both into a personalized 2–4 sentence quote
```

**Tone breakdown:**
- 70% astrological voice (Co-Star style — mystical but grounded)
- 15% self-help undertone
- 15% real talk undertone

**Fallback chain** (if APIs are unavailable):
1. Claude personalization with raw API content
2. Raw horoscope or affirmation text only
3. Curated fallback quotes seeded by zodiac + date

---

## Project Structure

```
moonline/
├── app/
│   ├── _layout.tsx              # Root layout — font loading, onboarding redirect
│   ├── onboarding.tsx           # 4-step profile setup (name → DOB → zodiac → ready)
│   └── (tabs)/
│       ├── _layout.tsx          # Bottom tab navigation (3 tabs)
│       ├── index.tsx            # Home screen — animated tarot card
│       ├── history.tsx          # 30-day quote history
│       └── profile.tsx          # Edit profile, force refresh, clear cache
├── src/
│   ├── api/
│   │   ├── apiNinjas.ts         # Horoscope API client
│   │   ├── zenQuotes.ts         # Affirmation API client
│   │   ├── claudePersonalizer.ts # Claude API integration
│   │   └── quoteService.ts      # Unified quote pipeline + fallback logic
│   ├── store/
│   │   ├── quoteCache.ts        # AsyncStorage — daily cache + 30-day history
│   │   └── userProfile.ts       # Zustand store — persisted user profile
│   ├── components/
│   │   ├── TarotCard.tsx        # Animated 3D tarot card component
│   │   ├── CountdownTimer.tsx   # Live countdown to midnight refresh
│   │   └── StarField.tsx        # Twinkling star background (80 stars)
│   ├── tasks/
│   │   └── midnightRefresh.ts   # Background fetch task — midnight quote refresh
│   └── constants/
│       └── theme.ts             # Colors, zodiac data, getZodiacFromBirthdate helper
├── assets/
│   ├── icon.png                 # App icon (1024×1024)
│   ├── adaptive-icon.png        # Android adaptive icon
│   └── splash.png               # Splash screen
├── index.ts                     # App entry point
├── app.json                     # Expo config
├── eas.json                     # EAS Build profiles
├── babel.config.js              # Path aliases (@store, @api, @components, etc.)
├── tsconfig.json                # TypeScript config with path aliases
└── .npmrc                       # legacy-peer-deps=true (required for npm install)
```

---

## Getting Started

### Prerequisites

- Node.js 18 or 20 (not 22+)
- npm
- Expo Go app on your Android device (for development)
- Watchman (recommended): `brew install watchman`

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/moonline.git
cd moonline
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` and add your API keys:

```
EXPO_PUBLIC_CLAUDE_API_KEY=your_anthropic_api_key
EXPO_PUBLIC_API_NINJAS_KEY=your_api_ninjas_key
```

> **Note:** The app works without API keys — it falls back to curated quotes for all 12 zodiac signs.

### 3. Run in development

```bash
npx expo start --tunnel
```

Scan the QR code with Expo Go on your Android phone.

---

## Getting API Keys

| Service | URL | Cost | Used for |
|---|---|---|---|
| Anthropic (Claude) | [console.anthropic.com](https://console.anthropic.com) | Pay per use (~$0.01/day) | Quote personalization |
| API Ninjas | [api-ninjas.com](https://api-ninjas.com) | Free tier available | Daily horoscope |
| ZenQuotes | [zenquotes.io](https://zenquotes.io) | Free, no key needed | Affirmation seed |

---

## Building the APK

Moonline uses [EAS Build](https://docs.expo.dev/build/introduction/) for cloud APK generation.

### First-time setup

```bash
npm install -g eas-cli
eas login
eas build:configure
```

### Add API keys as EAS secrets

```bash
eas secret:create --scope project --name EXPO_PUBLIC_CLAUDE_API_KEY --value your_key
eas secret:create --scope project --name EXPO_PUBLIC_API_NINJAS_KEY --value your_key
```

### Build

```bash
eas build --platform android --profile preview
```

EAS will email you when the build is ready (~10–15 minutes). Download the `.apk` file and install it on your Android device.

---

## Path Aliases

The project uses Babel path aliases to avoid deep relative imports:

| Alias | Resolves to |
|---|---|
| `@store/*` | `src/store/*` |
| `@api/*` | `src/api/*` |
| `@components/*` | `src/components/*` |
| `@constants/*` | `src/constants/*` |
| `@tasks/*` | `src/tasks/*` |

---

## Design System

**Color palette:**

| Token | Hex | Used for |
|---|---|---|
| `background` | `#0D0A1A` | App background |
| `gold` | `#C9A84C` | Primary accent |
| `goldLight` | `#E8C97A` | Headings |
| `goldDim` | `#7A6030` | Subtle accents |
| `textPrimary` | `#F0EAD6` | Body text |
| `textSecondary` | `#A89880` | Secondary text |
| `textMuted` | `#5A5070` | Labels, metadata |
| `cardBorder` | `#2E2558` | Card borders |

**Typography:** Viaoda Libre 400 — an ornate serif with strong calligraphic detailing, giving the app its mystical character.

---

## Caching Strategy

| Key | Contents | TTL |
|---|---|---|
| `@custom_affirmations/daily_quote` | Today's generated quote | Until midnight |
| `@custom_affirmations/quote_history` | Array of last 30 quotes | 30 days rolling |
| `@custom_affirmations/user_profile` | Name, DOB, zodiac sign | Permanent |

---

## Known Limitations

- **Android only** — iOS support is not implemented (requires Apple Developer account + WidgetKit for widget)
- **Background refresh** — Exact midnight refresh depends on Android's battery optimization settings. On heavily optimized devices, it may be delayed
- **Claude API cost** — Each quote generation makes one Claude API call. At current pricing this is negligible for personal use but worth monitoring

---

## Contributing

Pull requests welcome! For major changes please open an issue first.

```bash
# Run linting
npx tsc --noEmit

# Start dev server
npx expo start --tunnel
```

---

## License

MIT — do whatever you want with it.

---

*Built with ✦ and a lot of cosmic energy.*