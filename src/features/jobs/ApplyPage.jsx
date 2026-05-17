import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Input, message } from 'antd';
import { jobs } from '../../services/MockData';

export default function ApplyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find(j => j.id === Number(id)) || jobs[0];
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name:'Priya Sharma', email:'priya@email.com', phone:'98765 43210', why:'' });

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('Application submitted! 🎉');
      navigate('/job-matches');
    }, 1500);
  };

  return (
    <div className="max-w-lg mx-auto flex flex-col gap-5">
      <button onClick={() => navigate(`/jobs/${job.id}`)}
        className="flex items-center gap-1.5 text-[#8E84A8] hover:text-[#1A1535] cursor-pointer border-0 bg-transparent w-fit"
        style={{ fontFamily:'inherit' }}>
        <i className="ti ti-arrow-left" /><span className="text-[12px] font-semibold">Back</span>
      </button>

      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-6 flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg flex-shrink-0"
          style={{ background:job.logoBg, color:job.logoColor }}>{job.logo}</div>
        <div>
          <div className="text-[14px] font-black text-[#1A1535]">{job.title}</div>
          <div className="text-[12px] text-[#8E84A8]">{job.company} · {job.location}</div>
        </div>
      </div>

      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-6 flex flex-col gap-4">
        <h3 className="text-[15px] font-black text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>Your Application</h3>
        {[['Full Name','name','text'],['Email','email','email'],['Phone','phone','tel']].map(([lbl,key,type]) => (
          <div key={key}>
            <label className="text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider block mb-1.5">{lbl}</label>
            <Input value={form[key]} onChange={e => setForm(f=>({...f,[key]:e.target.value}))} type={type} size="large"
              style={{ borderRadius:10, fontFamily:'inherit' }} />
          </div>
        ))}
        <div>
          <label className="text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider block mb-1.5">Why this role?</label>
          <Input.TextArea value={form.why} onChange={e=>setForm(f=>({...f,why:e.target.value}))}
            placeholder="Tell them why you're a great fit…" rows={4}
            style={{ borderRadius:10, fontFamily:'inherit' }} />
        </div>

        <div className="bg-[#E3FBF7] rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <i className="ti ti-certificate text-[#00C9A7] text-sm" />
            <span className="text-[11px] font-bold text-[#00C9A7]">Auto-attached from your profile</span>
          </div>
          <div className="text-[11px] text-[#1A1535]">📎 Resume (from profile) · 📎 Python for Data Science Certificate</div>
        </div>

        <button onClick={handleSubmit} disabled={loading}
          className="w-full py-3.5 rounded-2xl text-[13px] font-bold text-white border-0 cursor-pointer hover:opacity-90 transition-all flex items-center justify-center gap-2"
          style={{ background:'#FF6FA3', fontFamily:'inherit', boxShadow:'0 4px 14px rgba(255,111,163,0.3)' }}>
          {loading && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
          Submit Application →
        </button>
      </div>
    </div>
  );
}