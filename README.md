# ⚡ FocusFlow

A clean, professional personal productivity dashboard built with React + Vite.

Not just a todo app — everything you need in one place.

### Live App

🔗 **[Live Demo](https://focus-flow-navy-alpha.vercel.app/)**

---

## 📸 Screenshots

### Dashboard

![Dashboard](./screenshots/dashboard.png)

### Tasks

![Tasks](./screenshots/tasks.png)

### Focus Timer

![Focus](./screenshots/timer.png)

### Analytics

![Analytics](./screenshots/analytics.png)

### Achievements

![Achievements](./screenshots/acheivements.png)

🔗 **[Live Demo → focusflow.vercel.app](https://focus-flow-navy-alpha.vercel.app)**

## ✨ Features

### 📋 Tasks

- Add, complete, and delete tasks
- Priority levels — High 🔴 / Medium 🟡 / Low 🟢
- Filter by All / Active / Completed
- Progress bar showing completion
  -Synced to your account via Supabase (cached locally)

### 🔥 Habits

- Track daily habits with streaks
- Automatic streak counter — miss a day and it resets
- Daily reset — habits refresh every new day
- Progress bar for today's completion rate

### ⏱ Focus Timer

- Pomodoro-style countdown timer
- Focus (25m) / Short Break (5m) / Long Break (15m)
- Animated ring progress
- Session counter — tracks completed focus sessions
- Daily session log for analytics

### 🌤 Weather

- Auto-detects your location via browser geolocation
- Falls back to Madurai if location denied
- Powered by Open-Meteo — no API key needed
- Shows temp, feels like, humidity, description

### 💬 Quote of the Day

- Fetches a fresh quote daily via ZenQuotes API
- Cached in localStorage — one fetch per day
- Fallback quotes if API is unavailable

### 📊 Analytics

- Tasks completed per day — bar chart
- Focus sessions per day — bar chart
- Habit completion rate — percentage
- Per-habit streak breakdown
- Powered by Recharts
- Weekly view

### 🗓 Activity Heatmap

- GitHub-style 4-week activity heatmap
- Tracks tasks + habits combined
- 4 activity levels — light to dark blue

### 🏅 Achievements

- 9 unlockable badges
- Tracks tasks, habits, streaks, focus sessions
- Locked badges shown with 🔒

### 🌙 Dark / Light Mode

- Persistent theme via localStorage
- Smooth transition
- Every component themed

### Accounts & Sync feature block

- Sign up and sign in
- Tasks and habits sync to your account through Authentication, and the local cache keeps the app usable offline.

---

## 🧪 Testing & Performance

All measurements were taken on the existing app; no application code was changed for them.

### Unit tests (Vitest 5.1.2, V8 coverage)

29 tests across three utility modules, all passing:

| Test file                   |  Tests |
| --------------------------- | -----: |
| `helpers.test.js`           |     12 |
| `dateUtils.test.js`         |      6 |
| `achievementsUtils.test.js` |     11 |
| **Total**                   | **29** |

Coverage of those three modules: **100%** statements (37/37), branches (4/4), functions (18/18) and lines (34/34).

**Scope:** coverage covers these utility modules only. Components, hooks and pages are not tested yet.

### Production bundle (Vite 8.0.16)

| Asset               |       Raw |      Gzip |
| ------------------- | --------: | --------: |
| JavaScript (1 file) | 848.04 kB | 247.98 kB |
| CSS (1 file)        |  25.56 kB |   4.57 kB |

2,392 modules transformed in 5.06 s. Everything ships as a single JavaScript chunk, and Vite warns that it exceeds 500 kB.

### Lighthouse (deployed app, Chrome Incognito, median of 3 runs)

| Category       | Mobile | Desktop |
| -------------- | -----: | ------: |
| Performance    |     79 |      99 |
| Accessibility  |     88 |      88 |
| Best Practices |     96 |     100 |
| SEO            |     91 |      91 |

| Metric                   | Mobile | Desktop |
| ------------------------ | -----: | ------: |
| First Contentful Paint   |  2.7 s |   0.6 s |
| Largest Contentful Paint |  4.8 s |   0.6 s |
| Total Blocking Time      | 270 ms |    0 ms |
| Cumulative Layout Shift  |  0.013 |       0 |

Raw reports are in [`performance/`](performance/).

**Known issues found by the audit**

- Mobile LCP of 4.8 s is the main weakness. Lighthouse estimates 172 KiB of unused JavaScript, which points to code-splitting the heavier pages such as the Recharts analytics.
- Accessibility: some buttons have no accessible name, and some colour combinations have insufficient contrast.
- SEO: the page has no meta description.

**Limitations:** Lighthouse is lab data from one machine, and scores vary between runs (mobile Performance was 72, 79 and 79).

### Reproduce

```bash
npm test -- --run        # run the tests
npm run coverage         # coverage report in coverage/
npm run build            # bundle sizes
```

Lighthouse: Chrome DevTools → Lighthouse tab, on the deployed URL in an Incognito window.

## 🗂 Project Structure

```
FocusFlow/
├── src/
│   ├── components/
│   │   ├── achievements/
│   │   │   ├── BadgeCard.jsx
│   │   │   ├── BadgeGrid.jsx
│   │   │   └── BadgeProgress.jsx
│   │   ├── analytics/
│   │   │   ├── FocusChart.jsx
│   │   │   ├── HabitChart.jsx
│   │   │   └── TaskChart.jsx
│   │   ├── auth/
│   │   │   └── Auth.jsx
│   │   ├── dashboard/
│   │   │   ├── GreetingCard.jsx
│   │   │   ├── HeatmapWidget.jsx
│   │   │   ├── ProgressCard.jsx
│   │   │   ├── QuoteWidget.jsx
│   │   │   ├── StreakCard.jsx
│   │   │   └── WeatherWidget.jsx
│   │   ├── focus/
│   │   │   ├── SessionStats.jsx
│   │   │   └── Timer.jsx
│   │   ├── habits/
│   │   │   ├── HabitForm.jsx
│   │   │   ├── HabitItem.jsx
│   │   │   └── HabitList.jsx
│   │   ├── layouts/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── ThemeToggle.jsx
│   │   └── tasks/
│   │       ├── TaskForm.jsx
│   │       ├── TaskItem.jsx
│   │       └── TaskList.jsx
│   ├── context/
│   │   └── UserContext.jsx
│   ├── data/
│   │   ├── badges.js
│   │   └── quotes.js
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   ├── useTheme.js
│   │   ├── useTimer.js
│   │   ├── useUser.js
│   │   └── useWeather.js
│   ├── pages/
│   │   ├── Achievements.jsx
│   │   ├── Analytics.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Focus.jsx
│   │   ├── Guide.jsx
│   │   ├── Habits.jsx
│   │   ├── Profile.jsx
│   │   ├── Tasks.jsx
│   │   └── Weekly.jsx
│   ├── styles/
│   │   ├── auth.css
│   │   ├── components.css
│   │   ├── index.css
│   │   ├── theme.css
│   │   └── weekly.css
│   ├── utils/
│   │   ├── achievementsUtils.js
│   │   ├── dateUtils.js
│   │   └── helpers.js
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── supabaseClient.js          # Supabase client (auth + cloud sync)
│
├── tests/                          # Vitest unit tests for the utility modules
│   ├── helpers.test.js
│   ├── dateUtils.test.js
│   └── achievementsUtils.test.js
│
├── performance/                    # Raw Lighthouse reports (deployed app)
│   ├── lighthouse-mobile.json
│   └── lighthouse-desktop.json
│
├── screenshots/
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# clone the repo
git clone https://github.com/yourusername/focusflow.git
cd focusflow

# install dependencies
npm install

# start dev server
npm run dev
```

### Environment Variables

Create a `.env` file at the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Weather (Open-Meteo) and quotes (ZenQuotes) need no key. Never commit `.env`.

---

## 🛠 Tech Stack

| Tool                 | Purpose                                             |
| -------------------- | --------------------------------------------------- |
| React                | UI framework                                        |
| Vite 8               | Build tool                                          |
| React Router         | Client-side routing                                 |
| Supabase             | User authentication and cloud data sync             |
| Context API          | Global user/auth state (`UserContext`)              |
| Recharts             | Analytics charts                                    |
| Lucide React         | Icons                                               |
| Open-Meteo API       | Weather, no key needed                              |
| ZenQuotes API        | Daily quotes, no key needed                         |
| localStorage         | Local cache, offline fallback and theme persistence |
| Vitest + V8 coverage | Unit tests and coverage                             |
| Lighthouse           | Performance, accessibility and SEO audits           |
| Vercel               | Hosting                                             |

---

## 📦 Dependencies

```bash
npm install react-router-dom recharts lucide-react @supabase/supabase-js
```

---

## 🗺 Roadmap

### v1.0 — Shipped

- [x] Tasks with priority
- [x] Habits with streaks
- [x] Pomodoro focus timer
- [x] Weather widget
- [x] Daily quote
- [x] Activity heatmap
- [x] Achievements/badges
- [x] Analytics with charts
- [x] Dark/light mode
- [x] localStorage persistence

### v2.0 — Shipped

- [x] User authentication
- [x] Cloud sync via Supabase
- [x] Mobile responsive layout
- [x] Task due dates
- [x] Habit categories
- [x] Weekly/monthly analytics view

### Next (from the Lighthouse audit)

- [ ] Code-split heavy pages (e.g. the Recharts analytics) to cut unused JavaScript and improve mobile LCP
- [ ] Fix accessibility issues: accessible names for icon buttons, colour contrast
- [ ] Add a meta description
- [ ] Add tests for components and hooks

## Architecture

Global user/auth state lives in UserContext. Data syncs to Supabase, with localStorage as a local cache and fallback.

---

## Pages

| Page         | Description                               |
| ------------ | ----------------------------------------- |
| Dashboard    | Overview — weather, quote, heatmap, stats |
| Tasks        | Add and manage tasks with priority        |
| Habits       | Daily habits with streak tracking         |
| Focus        | Pomodoro timer with session stats         |
| Achievements | Unlockable badges based on activity       |
| Analytics    | Charts and stats for tasks, focus, habits |

---

## 📄 License

MIT License

Copyright (c) 2026

---

## Credits

- Weather — [Open-Meteo](https://open-meteo.com)
- Quotes — [ZenQuotes](https://zenquotes.io)
- Icons — [Lucide](https://lucide.dev)
- Charts — [Recharts](https://recharts.org)

---

Built by [Dharshini]
