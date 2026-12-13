# DAUST Messenger

Mobile messaging app built step by step with React Native, Expo, and Expo Router across Labs 1, 2, 3, 5, 9, and 11.

## Features

- **Lab 1 — Chat screen:** Conversation bubbles (`mine` vs `theirs`), controlled input, and send button.
- **Lab 2 — FlatList & Contacts:** Virtualized message list with header and empty state, plus a searchable Contacts directory (`src/data/contacts.ts`) with separators, empty state, and keyboard handling.
- **Lab 3 — Navigation:** Root stack with `new-message` modal, bottom tabs, nested Contacts stack, dynamic contact detail route (`/contacts/[id]`) with not-found handling, and conversation screen (`/contacts/chat`).
- **Lab 5 — Shared state (`Context` + `useReducer`):** `FavouritesContext` (`add`, `remove`, `clear`) shared across Contacts, Contact Detail (inline button + header star), and the Favourites tab with **Clear all**, plus a light/dark `ThemeContext` extension.
- **Lab 9 — Drawer navigation:** `(drawer)` navigator wrapping `(tabs)` alongside **Settings** (Notifications & Dark theme switches) and **About** (app version from `Constants.expoConfig`), with `DrawerToggleButton` on top-level screens while preserving the back button on nested detail screens and keeping the `new-message` modal above the drawer.
- **Lab 11 — Photos, Location & Haptics:**
  - Discriminated union `Message` type (`text`, `photo`, `location`)
  - Library photo picker (`📎`) and system camera (`📷`) with preview, remove, persistent copies in `Paths.document`, and permission refusal / **Open Settings** handling
  - Current position sharing (`📍`) with loading/disabled state, approximate-location labeling, graceful error notices, and tap-to-open in Maps
  - `Success` haptic feedback on sending messages (`expo-haptics`)

## Project Structure

```text
src/
├── app/
│   ├── _layout.tsx                    Root Stack + ThemeProvider
│   ├── new-message.tsx                Modal route
│   └── (drawer)/
│       ├── _layout.tsx                Drawer navigator
│       ├── settings.tsx               Notifications & Dark theme settings
│       ├── about.tsx                  App info & version
│       └── (tabs)/
│           ├── _layout.tsx            Tabs wrapped in FavouritesProvider
│           ├── index.tsx              Home screen
│           ├── favourites.tsx         Starred contacts + Clear all
│           └── contacts/
│               ├── _layout.tsx        Contacts Stack (initialRouteName: index)
│               ├── index.tsx          Searchable contacts list
│               ├── [id].tsx           Contact detail + star toggle
│               └── chat.tsx           Conversation (text, photo, location)
├── components/
│   ├── Bubble.tsx
│   └── ContactRow.tsx
├── context/
│   ├── FavouritesContext.tsx
│   └── ThemeContext.tsx
├── data/
│   └── contacts.ts
└── types/
    └── message.ts
```

## Run Locally

```bash
npm install
npx expo start
```

For camera, file persistence, location, and haptics on a physical Android device, build and install the development build:

```bash
npx expo run:android
```
