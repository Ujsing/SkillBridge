import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Badge from '../ui/Badge';

const matchVariantMap = { mint: 'mint', amber: 'amber', purple: 'purple', pink: 'pink' };

export default function JobCard({ job }) {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(job.saved);

  return (
    <div className="bg-white border border-[#EDE8FF] rounded-2xl p-4 flex items-start gap-3
      hover:shadow-[0_4px_16px_rgba(155,143,255,0.12)] hover:-translate-y-0.5 transition-all duration-200">
      {/* Logo */}
      <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-base flex-shrink-0"
        style={{ background: job.logoBg, color: job.logoColor }}>
        {job.logo}
      </div>
      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-[13px] font-bold text-[#1A1535] leading-tight">{job.title}</div>
            <div className="text-[11px] text-[#8E84A8] mt-0.5">{job.company} · {job.location} · {job.type}</div>
          </div>
          <Badge label={`${job.match}% match`} variant={matchVariantMap[job.matchVariant] || 'mint'} />
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {job.tags.map((t, i) => (
            <span key={i} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#E3FBF7] text-[#00C9A7]">{t}</span>
          ))}
        </div>
        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="text-[13px] font-bold text-[#1A1535]">{job.salary}</span>
            <span className="text-[10px] text-[#8E84A8] ml-2">{job.posted}</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); setSaved(!saved); }}
              className="w-8 h-8 rounded-xl border border-[#EDE8FF] flex items-center justify-center cursor-pointer transition-colors hover:bg-[#FFF0F6]"
              style={{ background: saved ? '#FFF0F6' : '#fff', fontFamily: 'inherit' }}
            >
              <i className={`ti ${saved ? 'ti-bookmark-filled' : 'ti-bookmark'} text-sm`}
                style={{ color: saved ? '#FF6FA3' : '#8E84A8' }} />
            </button>
            <button
              onClick={() => navigate(`/jobs/${job.id}`)}
              className="px-3 py-1.5 rounded-xl text-[11px] font-bold border border-[#D5CFFF] cursor-pointer hover:bg-[#F2F0FF] transition-colors"
              style={{ background: '#fff', color: '#9B8FFF', fontFamily: 'inherit' }}
            >
              View Job
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}