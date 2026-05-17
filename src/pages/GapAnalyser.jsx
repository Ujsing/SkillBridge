import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Select } from 'antd';
import { matchedSkills, skillsToLearn, radarSkills } from '../services/MockData';
import ScoreRing from '../componnets/ui/ScoreRing';

const roles = ['Frontend Developer','Backend Developer','Full Stack Developer','Data Scientist','UI/UX Designer'];

const variantStyle = {
  pink:   { bg:'#FFF0F6', color:'#FF6FA3', border:'#FFD6E8', btn:'#FF6FA3' },
  purple: { bg:'#F2F0FF', color:'#9B8FFF', border:'#D5CFFF', btn:'#9B8FFF' },
  mint:   { bg:'#E3FBF7', color:'#00C9A7', border:'#9FE8DC', btn:'#00C9A7' },
  amber:  { bg:'#FFF5E0', color:'#FFB347', border:'#FFDC99', btn:'#FFB347' },
};

export default function GapAnalyser() {
  const navigate = useNavigate();
  const [role, setRole] = useState('Frontend Developer');

  return (
    <div className="flex flex-col gap-5">

      {/* Role selector + score */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5 flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex-1">
          <label className="text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider block mb-1.5">Target Role</label>
          <Select value={role} onChange={setRole} size="large" style={{ width:'100%', maxWidth:280 }}
            options={roles.map(r => ({ value:r, label:r }))} />
        </div>
        <div className="flex items-center gap-6">
          {[{label:'Skill Match',value:'72%',color:'#FF6FA3'},{label:'Matched',value:'8',color:'#00C9A7'},{label:'To Learn',value:'4',color:'#9B8FFF'}].map((s,i) => (
            <div key={i} className="text-center">
              <div className="text-2xl font-black" style={{ color:s.color }}>{s.value}</div>
              <div className="text-[10px] text-[#8E84A8] font-semibold mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Hero summary */}
      <div className="rounded-3xl p-5 flex flex-col md:flex-row items-start md:items-center gap-4"
        style={{ background:'linear-gradient(135deg,#F2F0FF 0%,#FFF0F6 100%)', border:'1px solid #EDE8FF' }}>
        <ScoreRing percent={72} size={100} strokeWidth={8} color="#FF6FA3" trail="#EDE8FF" />
        <div className="flex-1">
          <h2 className="text-[18px] font-black text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>You're almost there!</h2>
          <p className="text-[13px] text-[#8E84A8] mt-1 mb-3">You have <strong className="text-[#FF6FA3]">72%</strong> of the skills needed to become a <strong className="text-[#1A1535]">{role}</strong>. Bridge 4 key gaps to reach 100%.</p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#00C9A7]" /><span className="text-[11px] text-[#8E84A8] font-semibold">8 matched skills</span></div>
            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#FF6FA3]" /><span className="text-[11px] text-[#8E84A8] font-semibold">4 skills to learn</span></div>
          </div>
        </div>
        <button onClick={() => navigate('/explore-skills')}
          className="flex-shrink-0 px-5 py-2.5 rounded-2xl text-[12px] font-bold text-white border-0 cursor-pointer hover:opacity-90 transition-all"
          style={{ background:'#FF6FA3', fontFamily:'inherit', boxShadow:'0 4px 14px rgba(255,111,163,0.35)' }}>
          Start Learning →
        </button>
      </div>

      {/* Skill bars radar */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5">
        <h3 className="text-[14px] font-black text-[#1A1535] mb-4" style={{ fontFamily:"'Sora',sans-serif" }}>Skill Coverage</h3>
        <div className="flex flex-col gap-3">
          {radarSkills.map(s => (
            <div key={s.skill} className="flex items-center gap-3">
              <span className="text-[11px] font-semibold text-[#8E84A8] w-24 flex-shrink-0">{s.skill}</span>
              <div className="flex-1 relative h-4 bg-[#EDE8FF] rounded-full overflow-hidden">
                <div className="absolute inset-y-0 left-0 rounded-full bg-[#EDE8FF]" style={{ width:`${s.target}%`, opacity:0.5 }} />
                <div className="absolute inset-y-0 left-0 rounded-full bg-[#FF6FA3] transition-all duration-700" style={{ width:`${s.you}%` }} />
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <span className="text-[11px] font-bold text-[#FF6FA3] w-8 text-right">{s.you}%</span>
                <span className="text-[10px] text-[#8E84A8]">/{s.target}%</span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-[#EDE8FF]">
          <div className="flex items-center gap-1.5"><span className="w-3 h-2 rounded-sm bg-[#FF6FA3]" /><span className="text-[10px] text-[#8E84A8]">Your level</span></div>
          <div className="flex items-center gap-1.5"><span className="w-3 h-2 rounded-sm bg-[#EDE8FF]" /><span className="text-[10px] text-[#8E84A8]">Required level</span></div>
        </div>
      </div>

      {/* Two-column skills */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Matched */}
        <div className="bg-white rounded-3xl p-5" style={{ border:'2px solid #E3FBF7' }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl bg-[#E3FBF7] flex items-center justify-center">
              <i className="ti ti-circle-check text-[#00C9A7] text-base" />
            </div>
            <span className="text-[13px] font-black text-[#00C9A7]">Matched Skills</span>
            <span className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E3FBF7] text-[#00C9A7]">{matchedSkills.length}</span>
          </div>
          <div className="flex flex-col gap-2.5">
            {matchedSkills.map((s, i) => (
              <div key={i} className="flex items-center gap-2 py-1.5">
                <i className="ti ti-check text-[#00C9A7] text-xs flex-shrink-0" />
                <span className="flex-1 text-[12px] font-semibold text-[#1A1535]">{s.name}</span>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${s.variant==='mint'?'bg-[#E3FBF7] text-[#00C9A7]':'bg-[#FFF5E0] text-[#FFB347]'}`}>
                  {s.level}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* To Learn */}
        <div className="bg-white rounded-3xl p-5" style={{ border:'2px solid #FFF0F6' }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl bg-[#FFF0F6] flex items-center justify-center">
              <i className="ti ti-sparkles text-[#FF6FA3] text-base" />
            </div>
            <span className="text-[13px] font-black text-[#FF6FA3]">Skills to Learn</span>
            <span className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFF0F6] text-[#FF6FA3]">{skillsToLearn.length}</span>
          </div>
          <div className="flex flex-col gap-2.5">
            {skillsToLearn.map((s, i) => {
              const v = variantStyle[s.variant] || variantStyle.pink;
              return (
                <div key={i} className="flex items-center gap-3 p-3 rounded-2xl" style={{ background:v.bg }}>
                  <i className="ti ti-circle-x text-sm flex-shrink-0" style={{ color:v.color }} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-bold text-[#1A1535]">{s.name}</div>
                    <div className="text-[10px] text-[#8E84A8]">{s.lessons} lessons · {s.hours}h</div>
                  </div>
                  <button onClick={() => s.courseId ? navigate(`/lesson/${s.courseId}`) : navigate('/explore-skills')}
                    className="text-[10px] font-bold px-3 py-1.5 rounded-xl border-0 cursor-pointer hover:opacity-90 transition-all text-white flex-shrink-0"
                    style={{ background:v.btn, fontFamily:'inherit' }}>
                    Start
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA */}
      <button onClick={() => navigate('/explore-skills')}
        className="w-full py-4 rounded-3xl text-[14px] font-black text-white border-0 cursor-pointer hover:opacity-90 active:scale-[0.99] transition-all"
        style={{ background:'linear-gradient(135deg,#FF6FA3 0%,#9B8FFF 100%)', fontFamily:'inherit', boxShadow:'0 6px 20px rgba(255,111,163,0.35)' }}>
        Start Learning Missing Skills — Boost to 100% 🚀
      </button>
    </div>
  );
}