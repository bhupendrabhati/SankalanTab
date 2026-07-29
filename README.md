# SankalanTab

> **A premium Chrome new tab dashboard** — World clocks, weather, search, notes, quotes, pomodoro, and more.

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/bhupendrabhati/SankalanTab)
[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/bhupendrabhati/SankalanTab/releases)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/bhupendrabhati/SankalanTab/blob/main/CONTRIBUTING.md)
![Chrome](https://img.shields.io/badge/chrome-%3E%3D96-4285F4?logo=google-chrome)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgments](#acknowledgments)

---

## Overview

SankalanTab (formerly Focus Hub) replaces your Chrome new tab page with a beautiful, feature-rich dashboard. Built with a glassmorphism dark theme and powered by React + TypeScript, it brings productivity tools, world clocks, curated backgrounds, and smart tab management to every new tab.

**Why SankalanTab?**
- **Beautiful by default** — carefully crafted glassmorphism design with deep navy theme
- **Feature-rich** — 11+ integrated features without bloat
- **Privacy-first** — zero data collection, all data stored locally on your device
- **Extensible architecture** — ProviderInterface pattern supports 11+ background providers
- **Highly configurable** — granular settings with draft-based editing

---

## Features

### Dashboard Widgets

| Feature | Description |
|---------|-------------|
| **Greeting** | Time-aware ("Good Morning/Afternoon/Evening/Night"), custom name, animation toggle |
| **Clock** | 12h/24h, seconds toggle, configurable size |
| **Weather** | Multi-city, OpenWeather integration, metric/imperial, humidity + wind |
| **Search Bar** | 6 search engines (Google, Bing, DuckDuckGo, Brave, Kagi, Perplexity) |
| **Quotes** | 8 categories (classic, programming, motivation, business, AI, cloud, devops, Bhagavad Gita) |
| **Notes** | Inline editing, add/delete, local persistence |
| **Pomodoro Timer** | Configurable work/break/long-break durations |
| **Quick Links** | Grouped links with icons, glass style, open-in-new-tab |

## Screenshots

> Drop your screenshots into `screenshots/` and reference them as shown below.
> Recommended: PNG, 1280×720 or 1920×1080.

| Feature | Preview |
|---------|---------|
| **Greeting** | `![Greeting](screenshots/greeting.png)` |
| **World Clock** | `![World Clock](screenshots/world-clock.png)` |
| **Tab Category** | `![Tab Category](screenshots/tab-category.png)` |
| **Quotation** | `![Quotation](screenshots/quotation.png)` |
| **Pomodoro Timer** | `![Pomodoro](screenshots/pomodoro.png)` |

### World Clocks

- 4 default clocks (Mumbai, New York, London, Tokyo)
- 80+ city autocomplete with timezone mapping
- Analog, digital, or both display styles
- Drag-and-drop reorder, pin, duplicate, rename, delete
- Per-clock: seconds toggle, 12h/24h format

### Smart Tab Categories

- 7 default categories (Work, Development, DevOps, AI, Cloud, Social, Learning)
- Inline site management with drag-and-drop
- Search/filter across categories and sites
- JSON import/export per category
- Emoji icon picker + color swatches

### Background Engine

| Type | Providers |
|------|-----------|
| **Images** | Unsplash, Pexels, Pixabay, Bing Daily, NASA APOD, Wallhaven |
| **Videos** | Pixabay Videos, Pexels Videos, Coverr, Mixkit, Videvo |
| **Solid** | Single, gradient, animated, glass, aurora, mesh |
| **Local** | Upload your own images/videos |
| **URLs** | Single image/video URL input |

- 8 texture overlays (noise, dots, grid, fabric, glass, carbon fiber, cyber-grid)
- Smart IndexedDB caching with preloader (3 ahead)
- 100-item history, favourites, auto-refresh

### Settings Panel

- Slide-over panel with draft-based editing
- Save/Cancel workflow with "Saved ✓" toast
- 11 configuration sections
- Reset All Settings option
- Schema versioning with auto-migration

---

## Architecture

```mermaid
graph TD
    A[newtab.html] --> B[React App]
    B --> C[Zustand Store]
    B --> D[Components]
    D --> E[useBackground Hook]
    E --> F[BackgroundManager]
    F --> G[BackgroundCache<br/>IndexedDB]
    F --> H[BackgroundPreloader]
    F --> I[Bridge → Service Worker]
    I --> J[Provider APIs<br/>Unsplash/Pexels/etc.]
    C --> K[chrome.storage.sync]
    C --> L[localStorage]
    C --> M[IndexedDB<br/>localFiles]
```

**Key design patterns:**
- **ProviderInterface** — uniform abstraction over 11+ media APIs; adding a provider is one file + one-line registration
- **Bridge pattern** — all API calls route through the background service worker to avoid CORS restrictions
- **Draft editing** — settings changes are staged in a draft clone; only committed on explicit Save
- **Dual persistence** — `chrome.storage.sync` for settings, IndexedDB for large binary data

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | [React](https://reactjs.org/) | 18 |
| Language | [TypeScript](https://www.typescriptlang.org/) | 5 |
| Bundler | [Vite](https://vitejs.dev/) | 6 |
| CSS | [Tailwind CSS](https://tailwindcss.com/) | 3 |
| State | [Zustand](https://github.com/pmndrs/zustand) | 5 |
| Animation | [Framer Motion](https://www.framer.com/motion/) | 11 |
| Icons | [Lucide React](https://lucide.dev/) | latest |
| Extension | Chrome Extension Manifest V3 | MV3 |
| Dates | Intl (built-in) | — |

---

## Quick Start

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9
- **Chrome** (latest stable)

### Development

```bash
# Clone
git clone https://github.com/bhupendrabhati/sankalan-tab.git
cd sankalan-tab

# Install
npm install

# Dev server (HMR enabled)
npm run dev
```

### Build & Load in Chrome

```bash
# Production build
npm run build
```

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select the `dist/` directory
5. SankalanTab replaces your new tab page

### Build Output

| Asset | Size (gzipped) |
|-------|----------------|
| `newtab.html` | ~0.6 KB |
| `assets/newtab-*.css` | ~23 KB (~5 KB) |
| `assets/newtab-*.js` | ~368 KB (~113 KB) |
| `background.js` | ~10 KB (~2.4 KB) |

---

## Project Structure

```
sankalan-tab/
├── newtab.html               # Extension entry point
├── vite.config.ts            # New tab build config
├── vite.sw.config.ts         # Service worker build config
├── src/
│   ├── newtab/               # React app entry
│   │   ├── main.tsx          # Mount point
│   │   └── App.tsx           # Root component
│   ├── background/
│   │   └── service_worker.ts # MV3 service worker
│   ├── components/           # UI components
│   ├── hooks/                # Custom React hooks
│   ├── services/             # Business logic
│   │   ├── bridge.ts         # SW communication
│   │   ├── providers/        # 11 API providers
│   │   ├── backgroundManager.ts
│   │   ├── backgroundCache.ts
│   │   └── backgroundPreloader.ts
│   ├── settings/             # Settings panel
│   ├── store/                # Zustand stores
│   ├── types/                # TypeScript types
│   ├── styles/               # Global CSS
│   └── utils/                # Utilities
├── dist/                     # Build output
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## Configuration

### Settings Panel

All configuration is done through the slide-over settings panel:

1. Click the **gear icon** (bottom-right) to open settings
2. Modify any setting — changes apply to a **draft** only
3. Click **Save** to persist, or **Cancel** to discard
4. A "Saved ✓" toast confirms successful save

### Draft-Based Editing

The settings panel uses a draft-based pattern to prevent accidental changes:

```
Open Settings → Clone live settings into draft → Edit draft → Save/Cancel
                                                              ↓
                                                    Shallow copy draft → live → persist
```

### Available Settings

| Section | Key Options |
|---------|-------------|
| Background | Type, provider, keyword, frequency, blur, brightness, texture |
| Greeting | Custom name, show/hide, animation toggle |
| Time | 12h/24h, show seconds, size |
| Weather | Cities (multi), units |
| Search | Default engine |
| Quick Links | Groups, links, size |
| Notes | Content |
| Quotes | Category, frequency |
| Pomodoro | Work, break, long-break duration |
| World Clocks | Add/remove, style, timezone |

---

## Roadmap

| Version | Focus | Status |
|---------|-------|--------|
| **v1.0** | Core dashboard, world clocks, tab categories, background engine | ✅ **Released** |
| **v1.5** | AI search, video crossfade, provider selectors | 🔄 In progress |
| **v2.0** | Calendar, Todo, RSS reader, custom layout | 📋 Planned |
| **v3.0** | Collaboration, keyboard shortcuts, i18n, onboarding | 📋 Planned |
| **v5.0** | Plugin marketplace, REST API, PWA, self-hosted sync | 📋 Planned |

See the [full roadmap](Documents/23-Future-Roadmap.md) for detailed planning.

---

## Contributing

We welcome contributions! See the [Contributor Guide](Documents/28-Contributor-Guide.md) for complete instructions.

**Quick start for contributors:**
1. Find an issue with `good first issue` or `help wanted` label
2. Fork and create a branch from `develop`
3. Make changes following code conventions
4. Open a PR with a clear description

All contributions are subject to our [Code of Conduct](Documents/28-Contributor-Guide.md#code-of-conduct).

---

## License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2026 Bhupendra Bhati

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

---

## Acknowledgments

- **Author:** [Bhupendra Bhati](https://github.com/bhupendrabhati)
- **Built in India** 🇮🇳
- **Icons by:** [Lucide](https://lucide.dev/)
- **API Providers:** Unsplash, Pexels, Pixabay, Bing, NASA, Wallhaven, Coverr, Mixkit, Videvo, OpenWeatherMap
- **Built with:** React, TypeScript, Vite, Tailwind CSS, Framer Motion, Zustand
- **Extension Icon:** Custom designed for SankalanTab

---

<p align="center">
  <sub>Built in 🇮🇳 BHARAT with ❤️ by BHUPENDRA BHATI.</sub>
</p>
