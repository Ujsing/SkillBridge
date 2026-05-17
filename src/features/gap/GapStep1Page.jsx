import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const roles = [
  { id:'frontend', label:'Frontend Developer', icon:'ti-brand-javascript', color:'#FFB347', bg:'#FFF5E0' },
  { id:'backend',  label:'Backend Developer',  icon:'ti-server',           color:'#00C9A7', bg:'#E3FBF7' },
  { id:'fullstack',label:'Full Stack Dev',     icon:'ti-stack-2',          color:'#9B8FFF', bg:'#F2F0FF' },
  { id:'datascience',label:'Data Scientist',   icon:'ti-chart-bar',        color:'#FF6FA3', bg:'#FFF0F6' },
  { id:'uiux',     label:'UI/UX Designer',     icon:'ti-palette',          color:'#0B74B8', bg:'#E8F4FF' },
  { id:'devops',   label:'DevOps Engineer',    icon:'ti-brand-docker',     color:'#0DB7ED', bg:'#E0F6FF' },
  { id:'mobile',   label:'Mobile Developer',   icon:'ti-device-mobile',    color:'#E535AB', bg:'#FFE8F7' },
  { id:'pm',       label:'Product Manager',    icon:'ti-layout-dashboard', color:'#FFB347', bg:'#FFF5E0' },
];

export default function GapStep1Page() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState('frontend');

  return (
    <div className="max-w-xl mx-auto flex flex-col gap-5">
      {/* Progress */}
      <div>
        <div className="flex gap-1.5 mb-2">
          <div className="flex-1 h-1.5 rounded-full bg-[#FF6FA3]" />
          <div className="flex-1 h-1.5 rounded-full bg-[#EDE8FF]" />
          <div className="flex-1 h-1.5 rounded-full bg-[#EDE8FF]" />
        </div>
        <p className="text-[10px] text-[#8E84A8] font-semibold">Step 1 of 3</p>
      </div>

      <div>
        <h2 className="text-[20px] font-black text-[#1A1535] mb-1" style={{ fontFamily:"'Sora',sans-serif" }}>
          What's your target role?
        </h2>
        <p className="text-[12px] text-[#8E84A8]">We'll analyze the skill requirements for your chosen role.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {roles.map(role => (
          <button key={role.id} onClick={() => setSelected(role.id)}
            className="flex items-center gap-3 p-4 rounded-2xl border-2 text-left cursor-pointer transition-all"
            style={{
              background: selected === role.id ? role.bg : '#fff',
              borderColor: selected === role.id ? role.color : '#EDE8FF',
              fontFamily: 'inherit',
            }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: role.bg }}>
              <i className={`${role.icon} text-lg`} style={{ color: role.color }} />
            </div>
            <span className="text-[12px] font-bold" style={{ color: selected === role.id ? role.color : '#1A1535' }}>
              {role.label}
            </span>
          </button>
        ))}
      </div>

      <button onClick={() => navigate('/gap-analyser')}
        className="w-full py-3.5 rounded-2xl text-[13px] font-black text-white border-0 cursor-pointer hover:opacity-90 transition-all"
        style={{ background:'#FF6FA3', fontFamily:'inherit', boxShadow:'0 4px 14px rgba(255,111,163,0.3)' }}>
        Continue → Analyze Skills
      </button>
    </div>
  );
}