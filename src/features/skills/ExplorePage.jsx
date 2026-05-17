import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { courses, categories } from '../../services/MockData';
import Searchbox from '../../componnets/ui/Searchbox';
import SkillCard from '../../componnets/cards/SkillCard';

const catMap = {
  'Web Dev':       ['react-js','nodejs','typescript','graphql'],
  'Data Science':  ['python-ds'],
  'UI/UX':         ['uiux','figma'],
  'DevOps':        ['docker'],
};

export default function ExplorePage() {
  const navigate = useNavigate();
  const [search, setSearch]   = useState('');
  const [cat, setCat]         = useState('All');

  const filtered = useMemo(() => {
    return courses.filter(c => {
      const matchSearch = c.title.toLowerCase().includes(search.toLowerCase());
      const matchCat    = cat === 'All' || (catMap[cat] || []).includes(c.id);
      return matchSearch && matchCat;
    });
  }, [search, cat]);

  const enrolled = filtered.filter(c => c.enrolled);
  const notEnrolled = filtered.filter(c => !c.enrolled);

  return (
    <div className="flex flex-col gap-5">
      {/* Search */}
      <Searchbox placeholder="Search courses, skills, topics…" value={search} onChange={e => setSearch(e.target.value)} />

      {/* Category chips */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {categories.map(c => (
          <button key={c} onClick={() => setCat(c)} className={`chip ${cat === c ? 'active' : ''}`}>{c}</button>
        ))}
      </div>

      {/* In Progress */}
      {enrolled.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[14px] font-black text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>In Progress</h3>
            <span className="text-[10px] text-[#8E84A8] font-semibold">{enrolled.length} courses</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {enrolled.map(c => <SkillCard key={c.id} course={c} />)}
          </div>
        </section>
      )}

      {/* All / Recommended */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[14px] font-black text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>
            {cat === 'All' ? 'Recommended for You' : cat}
          </h3>
          <span className="text-[10px] text-[#8E84A8] font-semibold">{notEnrolled.length} courses</span>
        </div>
        {notEnrolled.length === 0 ? (
          <div className="text-center py-16 bg-white border border-[#EDE8FF] rounded-3xl">
            <i className="ti ti-search-off text-[#EDE8FF] text-5xl block mb-3" />
            <p className="text-[13px] font-semibold text-[#8E84A8]">No courses found for "{search || cat}"</p>
            <button onClick={() => { setSearch(''); setCat('All'); }}
              className="mt-3 text-[#FF6FA3] text-[12px] font-bold border-0 bg-transparent cursor-pointer hover:underline" style={{ fontFamily:'inherit' }}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {notEnrolled.map(c => <SkillCard key={c.id} course={c} />)}
          </div>
        )}
      </section>

      {/* Pro banner */}
      <div className="rounded-3xl p-5 flex flex-col md:flex-row items-start md:items-center gap-4"
        style={{ background:'linear-gradient(135deg,#F2F0FF 0%,#FFF0F6 100%)', border:'1px solid #D5CFFF' }}>
        <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
          <i className="ti ti-crown text-[#FFB347] text-2xl" />
        </div>
        <div className="flex-1">
          <div className="text-[14px] font-black text-[#1A1535]">Unlock Pro — ₹499/mo</div>
          <div className="text-[12px] text-[#8E84A8] mt-0.5">150+ premium courses, mentor sessions, priority job matching & verified certificates</div>
        </div>
        <button onClick={() => navigate('/pricing')}
          className="flex-shrink-0 px-5 py-2.5 rounded-2xl text-[12px] font-bold text-white border-0 cursor-pointer hover:opacity-90"
          style={{ background:'#9B8FFF', fontFamily:'inherit' }}>Upgrade →</button>
      </div>
    </div>
  );
}