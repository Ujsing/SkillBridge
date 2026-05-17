export default function Spinner({ size = 32, color = '#FF6FA3' }) {
  return (
    <div className="flex items-center justify-center p-8">
      <div
        className="rounded-full border-[3px] border-t-transparent animate-spin"
        style={{ width: size, height: size, borderColor: `${color}44`, borderTopColor: color }}
      />
    </div>
  );
}