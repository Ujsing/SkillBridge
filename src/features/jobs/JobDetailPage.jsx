import { useNavigate, useParams } from 'react-router-dom';
import { jobs } from '../../services/MockData';
import ScoreRing from '../../componnets/ui/ScoreRing';

export default function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find(j => j.id === Number(id)) || jobs[0];

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-5">
      {/* Back */}
      <button onClick={() => navigate('/job-matches')}
        className="flex items-center gap-1.5 text-[#8E84A8] hover:text-[#1A1535] cursor-pointer border-0 bg-transparent w-fit"
        style={{ fontFamily:'inherit' }}>
        <i className="ti ti-arrow-left text-lg" /><span className="text-[12px] font-semibold">Back to Jobs</span>
      </button>

      {/* Header card */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl flex-shrink-0"
            style={{ background:job.logoBg, color:job.logoColor }}>{job.logo}</div>
          <div className="flex-1">
            <h1 className="text-[18px] font-black text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>{job.title}</h1>
            <p className="text-[13px] text-[#8E84A8] mt-0.5">{job.company} · {job.location} · {job.type}</p>
            <p className="text-[14px] font-bold text-[#FF6FA3] mt-1">{job.salary}</p>
          </div>
          <ScoreRing percent={job.match} size={70} strokeWidth={6} color="#00C9A7" trail="#EDE8FF" />
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {job.tags.map((t,i) => (
            <span key={i} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#E3FBF7] text-[#00C9A7]">{t}</span>
          ))}
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={() => navigate(`/jobs/${job.id}/apply`)}
            className="flex-1 py-3 rounded-2xl text-[13px] font-bold text-white border-0 cursor-pointer hover:opacity-90 transition-all"
            style={{ background:'#FF6FA3', fontFamily:'inherit', boxShadow:'0 4px 14px rgba(255,111,163,0.3)' }}>
            Apply Now →
          </button>
          <button className="w-12 h-12 rounded-2xl border border-[#EDE8FF] flex items-center justify-center cursor-pointer hover:bg-[#FFF0F6] transition-colors"
            style={{ background:'#fff', fontFamily:'inherit' }}>
            <i className="ti ti-bookmark text-[#8E84A8]" />
          </button>
          <button className="w-12 h-12 rounded-2xl border border-[#EDE8FF] flex items-center justify-center cursor-pointer hover:bg-[#FFF0F6] transition-colors"
            style={{ background:'#fff', fontFamily:'inherit' }}>
            <i className="ti ti-share text-[#8E84A8]" />
          </button>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-6">
        <h3 className="text-[14px] font-black text-[#1A1535] mb-4" style={{ fontFamily:"'Sora',sans-serif" }}>Job Description</h3>
        <div className="text-[12px] text-[#1A1535] leading-relaxed space-y-3">
          <p>We are looking for a talented <strong>{job.title}</strong> to join our growing engineering team at {job.company}.</p>
          <p>You'll work on building scalable, performant web applications serving millions of users across India. This is a great opportunity to make real impact at one of India's fastest growing startups.</p>
          <h4 className="font-bold text-[13px] mt-4 mb-2">Responsibilities</h4>
          <ul className="space-y-1.5 list-none">
            {['Build responsive, pixel-perfect UI components','Collaborate with design and backend teams','Optimize performance for mobile-first experience','Write clean, maintainable, tested code','Participate in code reviews and technical discussions'].map((r,i) => (
              <li key={i} className="flex items-start gap-2"><i className="ti ti-circle-check text-[#00C9A7] text-sm mt-0.5" />{r}</li>
            ))}
          </ul>
          <h4 className="font-bold text-[13px] mt-4 mb-2">Requirements</h4>
          <ul className="space-y-1.5 list-none">
            {['2+ years of frontend development experience','Strong proficiency in React.js & JavaScript (ES6+)','Experience with TypeScript preferred','Good understanding of CSS, responsive design','Familiarity with REST APIs and Git'].map((r,i) => (
              <li key={i} className="flex items-start gap-2"><i className="ti ti-point text-[#FF6FA3] text-sm mt-0.5" />{r}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Skills gap for this job */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-6">
        <h3 className="text-[14px] font-black text-[#1A1535] mb-4" style={{ fontFamily:"'Sora',sans-serif" }}>Your Skill Match</h3>
        <div className="grid grid-cols-2 gap-2">
          {[{s:'HTML & CSS',have:true},{s:'JavaScript',have:true},{s:'React.js',have:false},{s:'TypeScript',have:false},{s:'Git',have:true},{s:'REST APIs',have:true}].map((sk,i)=>(
            <div key={i} className={`flex items-center gap-2 p-2.5 rounded-xl ${sk.have?'bg-[#E3FBF7]':'bg-[#FFF0F6]'}`}>
              <i className={`ti ${sk.have?'ti-circle-check text-[#00C9A7]':'ti-circle-x text-[#FF6FA3]'} text-sm`} />
              <span className="text-[11px] font-semibold text-[#1A1535]">{sk.s}</span>
            </div>
          ))}
        </div>
        <button onClick={() => navigate('/gap-analyser')}
          className="w-full mt-4 py-2.5 rounded-2xl text-[12px] font-bold border border-[#D5CFFF] cursor-pointer hover:bg-[#F2F0FF] transition-colors"
          style={{ background:'#fff', color:'#9B8FFF', fontFamily:'inherit' }}>
          Bridge Remaining Gaps →
        </button>
      </div>
    </div>
  );
}