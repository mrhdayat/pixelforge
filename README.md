# Pixel Forge Codex

![Pixel Forge Codex](public/hero-screenshot.png)

A virtual arcade for indie code artisans. **Pixel Forge Codex** is a creative coding platform featuring a distinct pixel art + cyberpunk/vaporwave aesthetic. It's built with high-performance scroll-driven animations and playful micro-interactions to create an immersive, retro-futurist experience.

## Features

- **Dynamic Aesthetic System:** Custom CSS properties power a retro-fitted UI, including a dynamic "evening mode" that intensifies neon accents globally after 6:01 PM.
- **GSAP Scroll Experiences:** Master timelines control scroll-scrubbed pixel glitch transforms, kinetic typography morphing, and parallax depth simulations.
- **Opt-in Sound Engine:** Web Audio API supplies tiny dopamine "chiseling" chiptune feedback clicks on user interactions.
- **Playful Brutalism Architecture:** Layouts feature acid asymmetry, dither-morphing canvas elements, and Framer Motion spring physics.
- **Interactive Portfolio Builder:** A drag-and-drop codex canvas enabling users to curate and position floating pixel structures.

## Tech Stack

This project is built using:
- **Framework:** React + TypeScript (scaffolded via Vite)
- **Routing:** React Router DOM
- **Animation (Scroll):** GSAP & ScrollTrigger
- **Animation (Micro/Physics):** Framer Motion
- **Scrolling Utility:** Lenis (for butter-smooth scroll experiences)
- **Styling:** Vanilla CSS with advanced variable tokens

## Project Structure

- `src/styles/` - Global CSS tokens, custom cursors, font pairings, and utility classes.
- `src/utils/` - Shared scripts for GSAP setup, timeline syncing, Web Audio chiptune logic, and time-of-day detection.
- `src/components/` - Reusable architecture including the Floating Navbar and the typing-reveal Loading Screen.
- `src/pages/` - The five main route entry points (`Home`, `Snippets`, `Play`, `Sessions`, `Profile`).

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd pixelforge
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Experience the platform:**
   Open `http://localhost:5174` in your browser. (Note: Port may vary based on your local environment).

## Aesthetic Inspiration

- **Fonts:** "Press Start 2P" (Display) & "JetBrains Mono" (Code/Body)
- **Color Palettes:** Retro Beige (`#F5DEB3`), Pixel Black (`#000000`), Electric Cyan (`#00FFFF`), Vaporwave Purple (`#800080`), and Neon Magenta (`#FF00FF`).

---
*"Every pixel tells a story. Every scroll reveals a new dimension."*
