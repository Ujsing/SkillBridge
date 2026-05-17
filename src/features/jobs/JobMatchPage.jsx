import { useState } from 'react';
import { Select } from 'antd';
import { jobs } from '../../services/MockData';
import JobCard from '../../componnets/cards/JobCard';
import Searchbox from '../../componnets/ui/Searchbox';

const types   = ['All Types','Full-time','Internship','Contract','Remote'];
const salaries = ['Any Salary','₹0–5 LPA','₹5–10 LPA','₹10–20 LPA','₹20+ LPA'];
const sorts    = ['Best Match','Latest','Highest Salary'];

export default function JobMatchPage() {
  const [search,  setSearch]  = useState('');
  const [type,    setType]    = useState('All Types');
  const [salary,  setSalary]  = useState('Any Salary');
  const [sort,    setSort]    = useState('Best Match');

  const filtered = jobs.filter(j => {
    const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) ||
                        j.company.toLowerCase().includes(search.toLowerCase());
    const matchType   = type === 'All Types' || j.type === type || (type === 'Remote' && j.location.includes('Remote'));
    return matchSearch && matchType;
  });

  const sorted = [...filtered].sort((a,b) =>
    sort === 'Best Match' ? b.match - a.match :
    sort === 'Latest'     ? (new Date(b.posted) - new Date(a.posted)) : 0
  );

  return (
    <div className="flex flex-col gap-5">
      {/* Summary banner */}
      <div className="rounded-3xl p-5 flex flex-col md:flex-row items-start md:items-center gap-4"
        style={{ background:'linear-gradient(135deg,#E3FBF7 0%,#F2F0FF 100%)', border:'1px solid #D5CFFF' }}>
        <div>
          <h2 className="text-[18px] font-black text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>
            {jobs.length} Jobs Match Your Profile
          </h2>
          <p className="text-[12px] text-[#8E84A8] mt-1">Based on your skills as a Frontend Developer · Updated 2 hours ago</p>
        </div>
        <div className="flex gap-5 ml-auto">
          {[{label:'New today',val:'4',c:'#00C9A7'},{label:'High match (80%+)',val:'2',c:'#FF6FA3'},{label:'Applied',val:'0',c:'#9B8FFF'}].map(s=>(
            <div key={s.label} className="text-center">
              <div className="text-2xl font-black" style={{ color:s.c }}>{s.val}</div>
              <div className="text-[10px] text-[#8E84A8] font-semibold">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Searchbox placeholder="Search jobs, companies…" value={search} onChange={e=>setSearch(e.target.value)} className="flex-1" />
        <Select value={type}   onChange={setType}   size="large" style={{ minWidth:130 }} options={types.map(t=>({value:t,label:t}))} />
        <Select value={salary} onChange={setSalary} size="large" style={{ minWidth:140 }} options={salaries.map(s=>({value:s,label:s}))} />
        <Select value={sort}   onChange={setSort}   size="large" style={{ minWidth:130 }} options={sorts.map(s=>({value:s,label:s}))} />
      </div>

      {/* Results */}
      <div>
        <div className="text-[11px] font-semibold text-[#8E84A8] mb-3">{sorted.length} results</div>
        {sorted.length === 0 ? (
          <div className="text-center py-16 bg-white border border-[#EDE8FF] rounded-3xl">
            <i className="ti ti-briefcase-off text-5xl text-[#EDE8FF] block mb-3" />
            <p className="text-[13px] font-semibold text-[#8E84A8]">No jobs found. Try different filters.</p>
            <button onClick={() => { setSearch(''); setType('All Types'); }}
              className="mt-3 text-[#FF6FA3] text-[12px] font-bold border-0 bg-transparent cursor-pointer hover:underline" style={{ fontFamily:'inherit' }}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {sorted.map(j => <JobCard key={j.id} job={j} />)}
          </div>
        )}
      </div>

      {/* Job alert CTA */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="w-10 h-10 rounded-2xl bg-[#FFF0F6] flex items-center justify-center flex-shrink-0">
          <i className="ti ti-bell text-[#FF6FA3] text-xl" />
        </div>
        <div className="flex-1">
          <div className="text-[13px] font-bold text-[#1A1535]">Set up Job Alerts</div>
          <div className="text-[11px] text-[#8E84A8]">Get notified when new jobs matching your profile are posted</div>
        </div>
        <button className="flex-shrink-0 px-4 py-2 rounded-xl text-[11px] font-bold text-[#FF6FA3] border border-[#FFD6E8] cursor-pointer hover:bg-[#FFF0F6] transition-colors"
          style={{ background:'#fff', fontFamily:'inherit' }}>Enable Alerts</button>
      </div>
    </div>
  );
}