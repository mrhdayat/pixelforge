/**
 * Pixel effect utilities for dithered patterns and glitch transforms.
 * Uses seeded randomness for reproducible layouts (algorithmic-art skill).
 */

// Simple seeded PRNG (mulberry32)
function seededRandom(seed: number): () => number {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface PixelElement {
  x: number;
  y: number;
  size: number;
  rotation: number;
  opacity: number;
  hue: number;
}

/**
 * Generate a grid of pixel elements with seeded randomness
 */
export function generatePixelGrid(
  count: number,
  width: number,
  height: number,
  seed: number = 42
): PixelElement[] {
  const rng = seededRandom(seed);
  const pixels: PixelElement[] = [];

  for (let i = 0; i < count; i++) {
    pixels.push({
      x: rng() * width,
      y: rng() * height,
      size: 8 + rng() * 84, // 8px to 92px as per brief
      rotation: -8 + rng() * 16, // -8deg to 8deg
      opacity: 0.3 + rng() * 0.7,
      hue: rng() * 360,
    });
  }

  return pixels;
}

/**
 * Calculate glitch offset based on scroll progress
 */
export function getGlitchTransform(progress: number): {
  scale: number;
  rotation: number;
  x: number;
  y: number;
} {
  return {
    scale: 0.2 + progress * 1.7, // 0.2 → 1.9
    rotation: -8 + progress * 16, // -8deg → 8deg
    x: (1 - progress) * 5,
    y: (1 - progress) * 5,
  };
}
