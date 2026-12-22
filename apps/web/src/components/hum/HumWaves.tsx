// Decorative "hum": thin sine waves flowing slowly, like a held note. Server component, no JS.
const PERIOD = 600;
const PERIODS = 4; // width = 2 screens; shifting by 50% is a seamless loop

function wavePath(amp: number) {
  const k = amp * 1.33;
  let d = "M0 50";
  for (let i = 0; i < PERIODS * 2; i++) {
    const x = (i * PERIOD) / 2;
    const y = i % 2 === 0 ? 50 - k : 50 + k;
    d += ` C${x + 100} ${y} ${x + 200} ${y} ${x + 300} 50`;
  }
  return d;
}

const LAYERS = [
  { amp: 12, speed: "34s", opacity: 0.1 },
  { amp: 20, speed: "48s", opacity: 0.07 },
  { amp: 30, speed: "66s", opacity: 0.05 },
];

export function HumWaves({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`hum-waves ${className}`}>
      {LAYERS.map((l) => (
        <svg
          key={l.amp}
          className="hum-wave"
          viewBox={`0 0 ${PERIOD * PERIODS} 100`}
          preserveAspectRatio="none"
          style={{ ["--s" as string]: l.speed, opacity: l.opacity }}
        >
          <path
            d={wavePath(l.amp)}
            fill="none"
            stroke="#fafafa"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      ))}
    </div>
  );
}
