# 🐍 Retro Snake

A modern, neon-styled retro Snake game built with Next.js. Playable on desktop and mobile devices with responsive controls and smooth 60fps canvas rendering.

![Retro Snake](https://img.shields.io/badge/Next.js-15-black?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## ✨ Features

- **Neon Retro Aesthetic** — Dark gradient background with glowing neon elements
- **Smooth Canvas Rendering** — 60fps with `devicePixelRatio` scaling for crisp display on all screens
- **Progressive Difficulty** — Speed increases every 50 points
- **Two Food Types** — Pink normal food (+10 points) and gold bonus food (+30 points, expires in 5 seconds)
- **Particle Effects** — Colorful explosions when food is collected
- **Procedural Sound Effects** — Retro beeps for collecting food, level up, and game over
- **Cross-Platform Controls** — Keyboard/WASD on desktop, swipe + virtual D-pad on mobile
- **High Score Persistence** — Saved to localStorage
- **Kid-Friendly UI** — Simple instructions and encouraging game over messages

## 🎮 How to Play

### Desktop
- **Move:** Arrow keys or WASD
- **Pause:** Spacebar

### Mobile
- **Move:** Swipe on the game board or use the on-screen D-pad
- **Pause:** Tap the pause button

### Objective
Guide the snake to eat food without biting yourself! Collect pink food for 10 points and grab the golden food for 30 points before it disappears. The snake gets faster as your score increases.

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + CSS Custom Properties |
| Rendering | HTML5 Canvas 2D |
| Game Loop | `requestAnimationFrame` with delta-time accumulator |
| Audio | Web Audio API (procedural generation) |
| Fonts | Press Start 2P (Google Fonts) |

## 📂 Project Structure

```
snake-game/
├── src/
│   ├── game/           # Core game logic
│   │   ├── engine.ts   # Game loop, collision, scoring
│   │   ├── snake.ts    # Movement and growth
│   │   ├── food.ts     # Food spawning and expiration
│   │   ├── particles.ts # Visual effects
│   │   └── types.ts    # TypeScript interfaces
│   ├── components/     # React components
│   │   ├── GameBoard.tsx  # Canvas rendering
│   │   ├── HUD.tsx        # Score display
│   │   ├── Controls.tsx   # Mobile D-pad
│   │   └── Overlay.tsx    # Start/Game Over/Pause screens
│   ├── hooks/          # Custom React hooks
│   │   ├── useGameLoop.ts  # Animation loop
│   │   ├── useHighScore.ts # localStorage persistence
│   │   └── useSwipe.ts     # Touch gesture detection
│   └── sound/          # Audio engine
│       └── useAudio.ts   # Web Audio API wrapper
└── app/                # Next.js App Router
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (v26 recommended)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/fyudai/retro-snake-game.git
cd retro-snake-game

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## 🎨 Visual Design

- **Background:** Dark gradient (`#0f0c29 → #302b63 → #24243e`) with subtle grid overlay
- **Snake:** Gradient green body with neon glow and eye details
- **Food:** Pulsing orbs — pink for normal, gold for bonus
- **Grid:** 20×20 responsive canvas cells
- **Particles:** Multi-color explosion effects on food collection

## 📱 Responsive Design

- Canvas scales to fit any screen size
- Touch controls automatically shown on mobile devices
- All touch targets meet WCAG AA minimum (48px)
- Viewport locked to prevent zoom/scroll during gameplay

## 🎵 Sound Design

All sounds are procedurally generated using the Web Audio API — no external audio files needed:

- **Food Collect:** Ascending tone (600Hz → 900Hz)
- **Bonus Food:** Double ascending tone
- **Level Up:** Arpeggio (C5 → E5 → G5 → C6)
- **Game Over:** Descending tone (400Hz → 100Hz)
- **Move:** Subtle click (200Hz)

Toggle sound on/off using the speaker icon in the HUD.

## 🏗️ Architecture

The game uses a **separate render loop and game tick** pattern:

1. **Render Loop** (`requestAnimationFrame`) — Runs at 60fps, handles all canvas drawing
2. **Game Tick** (accumulator-based) — Runs at variable speed based on level, handles game logic

This ensures smooth visuals independent of game speed, which increases as you play.

## 📄 License

MIT License — feel free to use this project for learning or as a base for your own games!

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

Built with ❤️ using Next.js and Canvas 2D
