// ---------------------------------------------------------------------------
// NEW YEAR DECORATION — pure CSS, no JavaScript, no network requests.
// To switch it off after the celebrations, set this to false and redeploy.
// ---------------------------------------------------------------------------
const NEW_YEAR_ENABLED = true;

// Position, colour and start delay of each firework burst.
const FIREWORKS = [
  { top: '14%', left: '9%', color: '#FFCE00', delay: '0.4s' },
  { top: '22%', left: '88%', color: '#DD0000', delay: '1.9s' },
  { top: '10%', left: '68%', color: '#FFFFFF', delay: '3.4s' },
  { top: '30%', left: '26%', color: '#DD0000', delay: '4.7s' },
];

const SPARKLES = [
  { top: '12%', left: '4%', delay: '0s' },
  { top: '38%', left: '95%', delay: '0.9s' },
  { top: '64%', left: '3%', delay: '1.7s' },
  { top: '8%', left: '42%', delay: '2.3s' },
  { top: '78%', left: '92%', delay: '1.2s' },
  { top: '18%', left: '77%', delay: '2.9s' },
];

export default function NewYearCelebration() {
  if (!NEW_YEAR_ENABLED) return null;

  return (
    <div className="ny-layer" aria-hidden="true">
      {FIREWORKS.map(({ top, left, color, delay }) => (
        <span key={left} className="ny-firework" style={{ top, left, color, animationDelay: delay }} />
      ))}
      {SPARKLES.map(({ top, left, delay }) => (
        <span key={left} className="ny-sparkle" style={{ top, left, animationDelay: delay }} />
      ))}
    </div>
  );
}
