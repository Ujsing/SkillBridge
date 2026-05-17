import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, Select } from 'antd';
import { useApp } from '../config/AppContext';

const degrees = ['B.Sc. Computer Science','B.Tech / B.E.','B.Com','B.A.','M.Tech','MBA','MCA','Diploma','12th / HSC','10th / SSC'];
const languages = ['English','हिन्दी','தமிழ்','తెలుగు','ಕನ್ನಡ','বাংলা'];
const roles = ['Frontend Developer','Backend Developer','Full Stack Developer','Data Scientist','UI/UX Designer','Product Manager','DevOps Engineer','Mobile Developer'];

export default function ProfileSetupPage() {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name:'Priya Sharma', degree:'B.Sc. Computer Science', city:'Bengaluru', language:'English', targetRole:'Frontend Developer', experience:'0-1 years' });

  const next = () => {
    if (step === 0) setStep(1);
    else { setUser(u => ({ ...u, ...form })); navigate('/'); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#E3FBF7] px-4 py-8">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-[28px] overflow-hidden shadow-[0_20px_60px_rgba(26,21,53,0.12)]">
          <div className="bg-[#E3FBF7] px-8 pt-6 pb-5">
            <h1 className="font-black text-[18px] text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>Skill<span className="text-[#FF6FA3]">Bridge</span></h1>
          </div>
          <div className="px-8 py-6">
            {/* Steps */}
            <div className="flex gap-1.5 mb-5">
              {[0,1,2].map(i => (
                <div key={i} className="flex-1 h-1 rounded-full transition-all" style={{ background: i <= step + 1 ? '#FF6FA3' : '#EDE8FF' }} />
              ))}
            </div>
            <h2 className="text-[20px] font-black text-[#1A1535] mb-1" style={{ fontFamily:"'Sora',sans-serif" }}>
              {step === 0 ? 'Set up your profile' : 'Your goals'}
            </h2>
            <p className="text-[11px] text-[#8E84A8] mb-5">Step {step+2} of 3 — {step===0?'Tell us about you':'Where do you want to go?'}</p>

            {step === 0 ? (
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider block mb-1.5">Full Name</label>
                  <Input value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} size="large"
                    style={{ borderColor:'#FF6FA3', background:'#FFF0F6', borderRadius:10, fontWeight:600, fontFamily:'inherit' }} />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider block mb-1.5">Highest Degree</label>
                  <Select value={form.degree} onChange={v=>setForm(f=>({...f,degree:v}))} size="large" style={{ width:'100%' }}
                    options={degrees.map(d=>({value:d,label:d}))} />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider block mb-1.5">City</label>
                  <Input value={form.city} onChange={e=>setForm(f=>({...f,city:e.target.value}))} size="large" style={{ borderRadius:10, fontFamily:'inherit' }} />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider block mb-1.5">Preferred Language</label>
                  <div className="flex flex-wrap gap-2">
                    {languages.map(l => (
                      <button key={l} onClick={() => setForm(f=>({...f,language:l}))}
                        className="px-3 py-1.5 rounded-xl text-[11px] font-semibold border cursor-pointer transition-all"
                        style={{ background:form.language===l?'#FFF0F6':'#fff', borderColor:form.language===l?'#FF6FA3':'#EDE8FF', color:form.language===l?'#FF6FA3':'#8E84A8', fontFamily:'inherit' }}>
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider block mb-1.5">Target Role</label>
                  <Select value={form.targetRole} onChange={v=>setForm(f=>({...f,targetRole:v}))} size="large" style={{ width:'100%' }}
                    options={roles.map(r=>({value:r,label:r}))} />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider block mb-1.5">Experience Level</label>
                  <div className="flex flex-col gap-2">
                    {['0-1 years','1-3 years','3-5 years','5+ years'].map(exp => (
                      <button key={exp} onClick={() => setForm(f=>({...f,experience:exp}))}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl border text-[12px] font-semibold cursor-pointer transition-all text-left"
                        style={{ background:form.experience===exp?'#FFF0F6':'#fff', borderColor:form.experience===exp?'#FF6FA3':'#EDE8FF', color:form.experience===exp?'#FF6FA3':'#1A1535', fontFamily:'inherit' }}>
                        <span className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                          style={{ borderColor:form.experience===exp?'#FF6FA3':'#EDE8FF', background:form.experience===exp?'#FF6FA3':'transparent' }}>
                          {form.experience===exp && <span className="w-2 h-2 rounded-full bg-white" />}
                        </span>
                        {exp}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <button onClick={next}
              className="w-full py-3.5 mt-6 rounded-2xl text-[14px] font-black text-white border-0 cursor-pointer hover:opacity-90 active:scale-95 transition-all"
              style={{ background:'#FF6FA3', fontFamily:'inherit', boxShadow:'0 4px 16px rgba(255,111,163,0.3)' }}>
              {step === 0 ? 'Continue →' : 'Start Learning 🚀'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}