const variants = {
  pink:   { bg: '#FFF0F6', color: '#FF6FA3' },
  purple: { bg: '#F2F0FF', color: '#9B8FFF' },
  mint:   { bg: '#E3FBF7', color: '#00C9A7' },
  amber:  { bg: '#FFF5E0', color: '#FFB347' },
  muted:  { bg: '#EDE8FF', color: '#8E84A8' },
  red:    { bg: '#FFF0F0', color: '#E05252' },
};

export default function Badge({ label, variant = 'pink', className = '' }) {
  const v = variants[variant] || variants.pink;
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${className}`}
      style={{ background: v.bg, color: v.color }}
    >
      {label}
    </span>
  );
}
