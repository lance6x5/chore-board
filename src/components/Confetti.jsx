import { useEffect, useState } from 'react';
import { Sticker } from './Emblem.jsx';

// Felt scraps in the badge colours; values are CSS custom properties so they follow the theme.
const COLORS = ['var(--tomato)', 'var(--sunflower)', 'var(--grass)', 'var(--sky)', 'var(--star)'];

function prefersReducedMotion() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

/**
 * Celebration burst: felt scraps and a few gold stars tumble down. Increment
 * `burst` to fire. With reduced motion, a single star sticker appears and fades.
 */
export default function Confetti({ burst }) {
  const [pieces, setPieces] = useState([]);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (!burst) return undefined;
    if (prefersReducedMotion()) {
      setReduced(true);
      const t = setTimeout(() => setReduced(false), 1500);
      return () => clearTimeout(t);
    }
    setPieces(
      Array.from({ length: 70 }, (_, i) => ({
        id: `${burst}-${i}`,
        left: Math.random() * 100,
        delay: Math.random() * 0.3,
        duration: 1.6 + Math.random() * 1.2,
        color: COLORS[i % COLORS.length],
        size: 8 + Math.random() * 8,
        drift: (Math.random() - 0.5) * 200,
        rot: 360 + Math.random() * 540,
        star: i % 9 === 0,
      })),
    );
    const t = setTimeout(() => setPieces([]), 3200);
    return () => clearTimeout(t);
  }, [burst]);

  if (reduced) {
    return (
      <div className="celebrate-static" aria-hidden="true">
        <Sticker size={96} />
      </div>
    );
  }
  if (!pieces.length) return null;
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className={p.star ? 'is-star' : undefined}
          style={{
            left: `${p.left}%`,
            width: p.star ? undefined : `${p.size}px`,
            height: p.star ? undefined : `${p.size * 0.7}px`,
            background: p.star ? undefined : p.color,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--drift': `${p.drift}px`,
            '--rot': `${p.rot}deg`,
          }}
        >
          {p.star && <Sticker size={28} />}
        </span>
      ))}
    </div>
  );
}
