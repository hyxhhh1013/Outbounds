# 界外 (Outbounds)

**跨界探索平台 — 在不同兴趣宇宙中穿梭创作、即时互动并获得 AI 陪伴的沉浸式社区。**

界外让用户在不同兴趣宇宙（Hacker / Art / ACG）中自由穿梭，通过卡片式内容流发现创作，通过即时消息系统连接同好，并有 AI 全程陪伴。

---

## Tech Stack

| Layer         | Technology                                    |
| ------------- | --------------------------------------------- |
| Framework     | [Next.js](https://nextjs.org/) 16 (App Router) |
| Language      | [TypeScript](https://www.typescriptlang.org/)  |
| Styling       | [Tailwind CSS](https://tailwindcss.com/) v4    |
| Animation     | [Framer Motion](https://www.framer.com/motion/)|
| Database      | SQLite via [Prisma](https://www.prisma.io/)    |
| Validation    | [Zod](https://zod.dev/)                       |
| Icons         | [Lucide React](https://lucide.dev/)           |
| Testing       | [Vitest](https://vitest.dev/)                 |

---

## Quick Start

```bash
# Install dependencies
npm install

# Initialize the database
npx prisma db push

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other Commands

```bash
npm run build    # Production build
npm run test     # Run tests
npm run lint     # Lint code
```

---

## Features

- **Multi-Universe Browsing** — Switch between Hacker, Art, and ACG universes, each with a unique visual theme and content feed.
- **Card-Based Content Feed** — Swipe through content cards with intuitive drag gestures. Like or pass to discover more.
- **Neural Chat** — AI-powered chat companion that follows you across universes.
- **Real-Time Messaging** — Direct messaging system for connecting with other users.
- **Universe Warp** — Random universe switching with an animated portal transition effect.
- **Responsive Design** — Optimized for both desktop and mobile with a dedicated bottom navigation bar.
- **Theming System** — Each universe has its own color palette, typography, and visual style.

---

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/                # API route handlers
│   │   ├── cards/          # Card CRUD
│   │   ├── chats/          # Chat CRUD
│   │   ├── messages/       # Message CRUD
│   │   └── notifications/  # Notifications
│   ├── poster/             # Marketing poster page
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/             # React components
│   ├── chat/               # Chat sub-components
│   ├── detail/             # Detail view components
│   ├── profile/            # Profile sub-components
│   ├── CardStack.tsx       # Swipeable card feed
│   ├── ChatDrawer.tsx      # Chat drawer panel
│   ├── Header.tsx          # Top navigation bar
│   ├── Navigation.tsx      # Bottom mobile navigation
│   └── ...
├── constants/              # Theme configs and mock data
├── context/                # React context providers
│   ├── UniverseContext.tsx  # Universe/theme state
│   ├── UIContext.tsx       # UI modal/drawer state
│   └── AppContext.tsx      # Global app state
├── hooks/                  # Custom React hooks
│   ├── useCards.ts         # Card data fetching
│   ├── useChats.ts         # Chat data fetching
│   ├── useMessages.ts      # Message data fetching
│   └── useNotifications.ts # Notification data fetching
├── lib/                    # Utilities
│   ├── api.ts              # HTTP client
│   ├── logger.ts           # Logging utility
│   ├── middleware.ts       # API validation helpers
│   ├── prisma.ts           # Database client
│   ├── schemas.ts          # Zod schemas
│   └── utils.ts            # cn() helper
└── types/                  # TypeScript type definitions
```

---

## Architecture

### Universe System

The app revolves around three "universes": **Hacker** (dark, green-accented), **Art** (light, warm-toned), and **ACG** (pink, playful). Each universe has its own:

- Color scheme (background, foreground, accent, borders)
- Typography (serif for Art, monospace for Hacker)
- Visual styles (border radius, shadow, glass effects)

The `UniverseProvider` context manages the current universe and provides a `warp()` function for random universe switching with a portal animation.

### Data Flow

Components use custom hooks (`useCards`, `useChats`, `useMessages`, `useNotifications`) to fetch and manage data from the API routes. The hooks provide loading/error states and refetch capabilities.

### Routing

This project uses the Next.js App Router:
- `/` — Main page with card feed and universe controls
- `/poster` — Marketing/screenshot poster page
- `/api/*` — REST API routes

---

## Contributing

This is a hackathon project. Feel free to explore, fork, and experiment.

---

## License

MIT
