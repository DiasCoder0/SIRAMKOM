export function WaterLevelGauge({ level, size = 'md' }) {
  const color = level > 60 ? '#22c55e' : level > 30 ? '#f59e0b' : '#ef4444';
  const dim = size === 'lg' ? 120 : size === 'sm' ? 64 : 88;
  const r = dim / 2 - 8;
  const circumference = 2 * Math.PI * r;
  const dashOffset = circumference * (1 - level / 100);

  return (
    <div className="flex flex-col items-center">
      <svg width={dim} height={dim} className="-rotate-90">
        <circle
          cx={dim / 2} cy={dim / 2} r={r}
          fill="none" stroke="#e5e7eb" strokeWidth="8"
        />
        <circle
          cx={dim / 2} cy={dim / 2} r={r}
          fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
      </svg>
      <div
        className="font-bold leading-none"
        style={{ color, fontSize: size === 'lg' ? 28 : size === 'sm' ? 16 : 22, marginTop: -(dim / 2 + 8) }}
      >
        {level}%
      </div>
    </div>
  );
}
