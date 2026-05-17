import { useNavigate } from 'react-router-dom';

export default function MentorCard({ mentor }) {
  const navigate = useNavigate();
  return (
    <div className="bg-white border border-[#EDE8FF] rounded-2xl p-4 hover:shadow-[0_4px_16px_rgba(155,143,255,0.12)] hover:-translate-y-0.5 transition-all duration-200">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-base flex-shrink-0"
          style={{ background: mentor.bg, color: mentor.color }}>
          {mentor.initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-bold text-[#1A1535] truncate">{mentor.name}</span>
            {mentor.available && <span className="w-2 h-2 rounded-full bg-[#00C9A7] flex-shrink-0" />}
          </div>
          <div className="text-[11px] text-[#8E84A8]">{mentor.role}</div>
          <div className="text-[11px] text-[#8E84A8]">{mentor.company}</div>
        </div>
      </div>
      <div className="flex items-center gap-1 mb-3">
        <i className="ti ti-star-filled text-[#FFB347] text-sm" />
        <span className="text-[12px] font-bold text-[#1A1535]">{mentor.rating}</span>
        <span className="text-[10px] text-[#8E84A8]">({mentor.reviews} reviews)</span>
        <span className="ml-auto text-[12px] font-bold text-[#FF6FA3]">{mentor.rate}</span>
      </div>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {mentor.tags.map((t, i) => (
          <span key={i} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F2F0FF] text-[#9B8FFF]">{t}</span>
        ))}
      </div>
      <button
        onClick={() => navigate(`/mentors/${mentor.id}`)}
        className="w-full py-2 rounded-xl text-[12px] font-bold border-0 cursor-pointer transition-all hover:opacity-90"
        style={{ background: mentor.available ? '#FF6FA3' : '#EDE8FF', color: mentor.available ? '#fff' : '#8E84A8', fontFamily:'inherit' }}
      >
        {mentor.available ? 'Book Session' : 'Unavailable'}
      </button>
    </div>
  );
}