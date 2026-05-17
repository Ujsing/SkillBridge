import { useState } from 'react';
import { mentors } from '../../services/MockData';
import MentorCard from '../../componnets/cards/MentorCard';
import Searchbox from '../../componnets/ui/Searchbox';

const skills = ['All','React','Python','UI/UX','Node.js','Data Science'];

export default function MentorListPage() {
  const [search, setSearch] = useState('');
  const [skill,  setSkill]  = useState('All');

  const filtered = mentors.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.role.toLowerCase().includes(search.toLowerCase());
    const matchSkill  = skill === 'All' || m.tags.some(t => t.toLowerCase().includes(skill.toLowerCase()));
    return matchSearch && matchSkill;
  });

  return (
    <div className="flex flex-col gap-5">
      {/* Banner */}
      <div className="rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center gap-4"
        style={{ background:'linear-gradient(135deg,#FFF0F6 0%,#F2F0FF 100%)', border:'1px solid #FFD6E8' }}>
        <div className="flex-1">
          <h2 className="text-[18px] font-black text-[#1A1535] mb-1" style={{ fontFamily:"'Sora',sans-serif" }}>Learn from the Best</h2>
          <p className="text-[12px] text-[#8E84A8]">Book 1-on-1 sessions with verified industry experts from top companies</p>
          <div className="flex gap-4 mt-3">
            {[{v:'120+',l:'Mentors'},{v:'4.8★',l:'Avg Rating'},{v:'500+',l:'Sessions/mo'}].map(s=>(
              <div key={s.l}><span className="text-[14px] font-black text-[#FF6FA3]">{s.v}</span><span className="text-[10px] text-[#8E84A8] ml-1">{s.l}</span></div>
            ))}
          </div>
        </div>
        <div className="w-16 h-16 rounded-3xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
          <i className="ti ti-users text-[#FF6FA3] text-3xl" />
        </div>
      </div>

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Searchbox placeholder="Search mentors, roles…" value={search} onChange={e=>setSearch(e.target.value)} className="flex-1" />
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {skills.map(s => (
            <button key={s} onClick={() => setSkill(s)} className={`chip flex-shrink-0 ${skill===s?'active':''}`}>{s}</button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white border border-[#EDE8FF] rounded-3xl">
          <i className="ti ti-user-off text-5xl text-[#EDE8FF] block mb-3" />
          <p className="text-[13px] font-semibold text-[#8E84A8]">No mentors found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {filtered.map(m => <MentorCard key={m.id} mentor={m} />)}
        </div>
      )}

      {/* Pro upsell */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5 flex items-center gap-4">
        <i className="ti ti-crown text-[#FFB347] text-3xl flex-shrink-0" />
        <div className="flex-1">
          <div className="text-[13px] font-bold text-[#1A1535]">Pro Plan — 1 free session/month included</div>
          <div className="text-[11px] text-[#8E84A8]">Upgrade to access unlimited mentor bookings and priority scheduling</div>
        </div>
        <button className="flex-shrink-0 px-4 py-2 rounded-xl text-[11px] font-bold text-white border-0 cursor-pointer hover:opacity-90"
          style={{ background:'#9B8FFF', fontFamily:'inherit' }}>Upgrade</button>
      </div>
    </div>
  );
}