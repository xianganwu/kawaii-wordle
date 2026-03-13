import { useMemo } from 'react';
import './Sparkles.css';

function StarSvg({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill={color}>
      <path d="M10 0 L12 7 L20 8 L14 13 L15 20 L10 16 L5 20 L6 13 L0 8 L8 7 Z" />
    </svg>
  );
}

const COLORS = ['#FFD700', '#FFB6C1', '#c9a0dc', '#a8d8a8', '#f9d98c'];

export function Sparkles() {
  const sparkles = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: `${Math.random() * 4}s`,
        size: 8 + Math.random() * 12,
        color: COLORS[i % COLORS.length],
      })),
    [],
  );

  return (
    <div className="sparkles-container">
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="sparkle"
          style={{
            left: s.left,
            top: s.top,
            animationDelay: s.delay,
          }}
        >
          <StarSvg size={s.size} color={s.color} />
        </div>
      ))}
    </div>
  );
}
