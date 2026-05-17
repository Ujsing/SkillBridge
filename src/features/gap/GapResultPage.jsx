import { useNavigate } from 'react-router-dom';
import { matchedSkills, skillsToLearn } from '../../services/MockData';
import ScoreRing from '../../componnets/ui/ScoreRing';

export default function GapResultPage() {
  const navigate = useNavigate();
  return (
    <div className="max-w-xl mx-auto flex flex-col gap-5">
      <div>
        <div className="flex gap-1.5 mb-2">
          {[0,1,2].map(i => <div key={i} className="flex-1 h-1.5 rounded-full bg-[#FF6FA3]" />)}
        </div>
        <p className="text-[10px] text-[#8E84A8] font-semibold">Step 3 of 3 — Your Results</p>
      </div>

      {/* Score */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-6 text-center">
        <ScoreRing percent={72} size={100} strokeWidth={8} color="#FF6FA3" trail="#EDE8FF" />
        <h2 className="text-[20px] font-black text-[#1A1535] mt-4" style={{ fontFamily:"'Sora',sans-serif" }}>
          You're 72% Ready!
        </h2>
        <p className="text-[12px] text-[#8E84A8] mt-1 mb-4">
          You match <strong className="text-[#00C9A7]">8 of 12</strong> skills needed for Frontend Developer
        </p>
        <button onClick={() => navigate('/gap-analyser')}
          className="px-6 py-3 rounded-2xl text-[13px] font-bold text-white border-0 cursor-pointer hover:opacity-90"
          style={{ background:'#FF6FA3', fontFamily:'inherit', boxShadow:'0 4px 14px rgba(255,111,163,0.3)' }}>
          View Full Analysis →
        </button>
      </div>

      {/* Quick lists */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border-2 border-[#E3FBF7] rounded-3xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <i className="ti ti-circle-check text-[#00C9A7]" />
            <span className="text-[12px] font-black text-[#00C9A7]">You Have</span>
          </div>
          {matchedSkills.slice(0,4).map((s,i) => (
            <div key={i} className="flex items-center gap-2 py-1.5">
              <i className="ti ti-check text-[#00C9A7] text-xs" />
              <span className="text-[11px] font-semibold text-[#1A1535]">{s.name}</span>
            </div>
          ))}
        </div>
        <div className="bg-white border-2 border-[#FFF0F6] rounded-3xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <i className="ti ti-sparkles text-[#FF6FA3]" />
            <span className="text-[12px] font-black text-[#FF6FA3]">You Need</span>
          </div>
          {skillsToLearn.map((s,i) => (
            <div key={i} className="flex items-center gap-2 py-1.5">
              <i className="ti ti-circle-x text-[#FF6FA3] text-xs" />
              <span className="text-[11px] font-semibold text-[#1A1535]">{s.name}</span>
            </div>
          ))}
        </div>
      </div>

      <button onClick={() => navigate('/explore-skills')}
        className="w-full py-4 rounded-3xl text-[14px] font-black text-white border-0 cursor-pointer hover:opacity-90"
        style={{ background:'linear-gradient(135deg,#FF6FA3 0%,#9B8FFF 100%)', fontFamily:'inherit', boxShadow:'0 6px 20px rgba(255,111,163,0.35)' }}>
        Start Bridging the Gap 🚀
      </button>
    </div>
  );
}