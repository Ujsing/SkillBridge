export default function StatCard({ title, value, icon, iconBg, iconColor, badge, badgeVariant = 'mint' }) {
  const badgeColors = { mint: '#00C9A7', pink: '#FF6FA3', amber: '#FFB347', purple: '#9B8FFF' };
  const badgeBgs   = { mint: '#E3FBF7', pink: '#FFF0F6', amber: '#FFF5E0', purple: '#F2F0FF' };
  return (
    <div className="bg-white border border-[#EDE8FF] rounded-2xl p-4 flex flex-col gap-3 shadow-[0_2px_8px_rgba(26,21,53,0.06)]">
      <div className="flex items-center justify-between">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: iconBg }}>
          <i className={`${icon} text-base`} style={{ color: iconColor }} />
        </div>
        {badge && (
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
            style={{ background: badgeBgs[badgeVariant], color: badgeColors[badgeVariant] }}>
            {badge}
          </span>
        )}
      </div>
      <div>
        <div className="text-2xl font-black text-[#1A1535] leading-none">{value}</div>
        <div className="text-[11px] font-semibold text-[#8E84A8] mt-1 capitalize">{title}</div>
      </div>
    </div>
  );
}