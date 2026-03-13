import { useMemo } from 'react';
import './Sparkles.css';

function PetalSvg({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill={color}>
      <path d="M10 0 Q15 5 15 12 Q15 18 10 20 Q5 18 5 12 Q5 5 10 0Z" />
    </svg>
  );
}

const COLORS = ['#FFB7C5', '#FF69B4', '#FFC0CB', '#FFD1DC', '#F4A7BB'];

export function Sparkles() {
  const petals = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 8}s`,
        size: 8 + Math.random() * 8,
        color: COLORS[i % COLORS.length],
        duration: `${5 + Math.random() * 3}s`,
        drift: `${(Math.random() - 0.5) * 60}px`,
        startRotation: `${Math.random() * 360}deg`,
      })),
    [],
  );

  return (
    <div className="sparkles-container">
      {petals.map((p) => (
        <div
          key={p.id}
          className="sparkle"
          style={
            {
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
              '--drift': p.drift,
              '--start-rotation': p.startRotation,
            } as React.CSSProperties
          }
        >
          <PetalSvg size={p.size} color={p.color} />
        </div>
      ))}
    </div>
  );
}
