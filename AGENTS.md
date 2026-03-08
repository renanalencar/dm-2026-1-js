# AGENTS.md — dm-2026-1-js

Guidance for agentic coding agents (and humans) working in this repository.

## Project Overview

**dm-2026-1** is a React Native / Expo (SDK 55) mobile application targeting iOS, Android, and Web.
It is a JavaScript-only project (no TypeScript) using Expo managed workflow with EAS (Expo Application
Services) for builds and OTA updates. The project was created for the university course
"Dispositivos Moveis 2026/1" (`br.com.renanalencar.dm20261`).

---

## Prerequisites

- Node.js >= 18
- `npm` (lockfile is `package-lock.json` — do not use `yarn` or `pnpm`)
- Expo CLI: `npm install -g expo-cli` or use `npx expo`
- EAS CLI (for builds): `npm install -g eas-cli` (requires EAS account)

---

## Setup

```bash
npm install
```

---

## Development Commands

```bash
# Start the Metro bundler (interactive menu to pick platform)
npm start              # or: npx expo start

# Start and open directly on a platform
npm run android        # npx expo start --android
npm run ios            # npx expo start --ios
npm run web            # npx expo start --web

# Open in Expo Go on a physical device: scan the QR code from `npm start`
# Open in a local simulator: press `i` (iOS) or `a` (Android) in the Metro terminal
```

---

## EAS Build Commands

EAS is configured with three channels: `development`, `preview`, and `production`.

```bash
# Development build (includes expo-dev-client, internal distribution)
eas build --profile development --platform ios
eas build --profile development --platform android

# Preview build (internal distribution, no dev client)
eas build --profile preview --platform all

# Production build (auto-increments version)
eas build --profile production --platform all

# Trigger an OTA update (uses expo-updates)
eas update --channel production --message "Fix: ..."
```

---

## Testing

**No test framework is currently installed.** If you add one, the recommended setup is:

```bash
# Install (when adding tests)
npm install --save-dev jest jest-expo @testing-library/react-native @testing-library/jest-native

# Add to package.json scripts:
# "test": "jest",
# "test:watch": "jest --watch"

# Run all tests
npm test

# Run a single test file
npx jest path/to/ComponentName.test.jsx

# Run tests matching a name pattern (within any file)
npx jest --testNamePattern "renders correctly"

# Run tests in watch mode for a specific file
npx jest --watch path/to/ComponentName.test.jsx
```

Recommended `jest` config block in `package.json`:

```json
"jest": {
  "preset": "jest-expo",
  "transformIgnorePatterns": [
    "node_modules/(?!((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|react-navigation|@react-navigation/.*))"
  ]
}
```

Place test files alongside their source: `components/News.test.jsx` next to `components/News.jsx`.

---

## Linting & Formatting

**No linter or formatter is currently configured.** The recommended setup:

```bash
# Install ESLint + Prettier + Expo config (when adding linting)
npm install --save-dev eslint eslint-config-expo prettier

# Run lint (once configured)
npx eslint .

# Auto-fix lint issues
npx eslint . --fix

# Format all files
npx prettier --write .

# Check formatting without writing
npx prettier --check .
```

Recommended `.eslintrc.js`:

```js
module.exports = {
  extends: "expo",
  rules: {
    "no-unused-vars": "warn",
    "react/prop-types": "off",
  },
};
```

Recommended `.prettierrc`:

```json
{
  "semi": true,
  "singleQuote": false,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100
}
```

---

## Code Style Guidelines

### Module System

Use ES Modules exclusively. Never use `require()`.

```js
// correct
import { View, Text } from "react-native";
import MyComponent from "./components/MyComponent";

// wrong
const { View } = require("react-native");
```

### Import Ordering

1. Third-party / library imports first
2. Local / relative imports after, separated by a blank line

```js
import { View, Text, StyleSheet } from "react-native";
import { useState, useEffect } from "react";

import MyComponent from "./components/MyComponent";
import { helper } from "../utils/helper";
```

### Quotes

Use **double quotes** for all strings, including JSX props and import paths.

```js
import News from "./components/News";   // correct
import News from './components/News';   // avoid
```

### Semicolons

Always use semicolons at the end of statements.

### Indentation

2 spaces. Never tabs.

### Naming Conventions

| Element              | Convention  | Example                        |
|----------------------|-------------|--------------------------------|
| Components           | PascalCase  | `News`, `ArticleCard`          |
| Hooks                | camelCase, `use` prefix | `useTheme`, `useFetch` |
| Variables / functions| camelCase   | `darkMode`, `handlePress`      |
| Constants            | camelCase   | `apiUrl` (or SCREAMING_SNAKE for module-level config) |
| Component files      | PascalCase + `.jsx` | `ArticleCard.jsx`      |
| Non-component files  | camelCase + `.js`   | `helpers.js`, `index.js` |
| Directories          | lowercase   | `components/`, `hooks/`, `utils/` |

### File Extensions

- `.jsx` — React components inside `components/` (and future feature subdirectories)
- `.js`  — Non-component files: `index.js`, `App.js`, utility modules

### Component / Function Style

Use **`export default function`** declarations for root/screen-level components:

```js
export default function HomeScreen() {
  return <View />;
}
```

Use **arrow functions assigned to `const`** for reusable sub-components:

```js
const ArticleCard = ({ title, body }) => {
  return (
    <View>
      <Text>{title}</Text>
    </View>
  );
};
export default ArticleCard;
```

### Exports

Use **default exports** for components. Use named exports for utility functions/constants.

```js
// components: default export only
export default MyComponent;

// utils: named exports
export const formatDate = (date) => { ... };
export const truncate = (str, len) => { ... };
```

### State & Hooks

Follow the `[value, setValue]` destructuring convention for `useState`. Keep hooks at the top of
the component body, before any derived values or JSX.

```js
const MyComponent = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [data, setData] = useState(null);

  // derived values after hooks
  const theme = darkMode ? styles.dark : styles.light;

  return <View style={theme} />;
};
```

### Error Handling

Wrap async operations and data fetching in `try/catch`. Provide user-visible feedback on errors.

```js
const fetchData = async () => {
  try {
    const response = await fetch(API_URL);
    const json = await response.json();
    setData(json);
  } catch (error) {
    console.error("Failed to fetch data:", error);
    setError("Unable to load content. Please try again.");
  }
};
```

### Comments

Use single-line `//` comments to explain **why**, not what. Avoid redundant comments that
restate the code. No JSDoc required unless building a shared utility library.

```js
// Expo requires registerRootComponent instead of AppRegistry for cross-platform support
registerRootComponent(App);
```

---

## Project Structure

```
dm-2026-1-js/
├── index.js              # App entry point — registers root component with Expo
├── App.js                # Root component — composes top-level screens/navigation
├── components/           # Reusable UI components (.jsx)
│   └── News.jsx
├── assets/               # Static assets: icons, splash screens, images
├── app.json              # Expo app configuration (name, slug, icons, platforms)
├── eas.json              # EAS build profiles (development, preview, production)
├── package.json          # Dependencies and scripts
└── dist/                 # Web build output (auto-generated, gitignored)
```

As the app grows, add these directories as needed:

```
├── screens/              # Full-screen components (one per route/tab)
├── hooks/                # Custom React hooks (useTheme.js, useFetch.js)
├── utils/                # Pure utility/helper functions
├── services/             # API clients, data fetching logic
├── constants/            # App-wide constants (colors, fonts, URLs)
└── context/              # React Context providers
```

Keep **one component per file**. Do not create barrel `index.js` files unless the directory has
more than ~5 exports and the re-exports simplify imports significantly.

---

## Key Dependencies

| Package               | Version  | Purpose                                      |
|-----------------------|----------|----------------------------------------------|
| `expo`                | ~55.0.5  | Core Expo SDK and dev tooling                |
| `react`               | 19.2.0   | React core                                   |
| `react-native`        | 0.83.2   | React Native runtime (iOS & Android)         |
| `react-dom`           | ^19.2.0  | React DOM renderer (Web target via Expo)     |
| `react-native-web`    | ^0.21.2  | Maps React Native APIs to browser DOM        |
| `expo-dev-client`     | ~55.0.11 | Custom dev client with native modules        |
| `expo-updates`        | ~55.0.12 | OTA update delivery via EAS Update           |
| `expo-status-bar`     | ~55.0.4  | Cross-platform status bar control            |

Do not add non-Expo-compatible libraries without verifying they support the managed workflow.
Check [Expo compatibility](https://docs.expo.dev/versions/latest/) before adding native packages.

---

## Git Conventions

Commit messages follow the **Conventional Commits** format, as seen in the project history:

```
<type>(<scope>): <short description>

Types used: feat, fix, build, refactor, chore, docs
```

Examples from the project:
```
feat: Add News component and update App.js to render it
build(eas): add iOS simulator configuration for development, preview, and production channels
refactor: Simplify App.js component rendering and remove unused imports
```

- Use lowercase for the description after the colon
- Keep the subject line under 72 characters
- Reference issue numbers in the body when applicable
