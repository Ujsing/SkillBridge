export default function ScoreRing({ percent = 72, size = 80, strokeWidth = 6, color = '#FF6FA3', trail = '#EDE8FF', label, sublabel }) {
  const r   = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (percent / 100) * circ;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={trail} strokeWidth={strokeWidth} />
        <circle
          cx={size/2} cy={size/2} r={r} fill="none"
          stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={`${dash} ${circ - dash}`}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 0.6s cubic-bezier(0.34,1.56,0.64,1)' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        {label !== undefined ? (
          <>
            <span className="font-black text-[#1A1535] leading-none" style={{ fontSize: size * 0.22 }}>{label}</span>
            {sublabel && <span className="text-[#8E84A8] font-semibold" style={{ fontSize: size * 0.1 }}>{sublabel}</span>}
          </>
        ) : (
          <>
            <span className="font-black text-[#1A1535] leading-none" style={{ fontSize: size * 0.22 }}>{percent}%</span>
          </>
        )}
      </div>
    </div>
  );
}