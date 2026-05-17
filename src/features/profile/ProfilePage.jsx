import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, Select, message } from 'antd';
import { useApp } from '../../config/AppContext';
import { courses, certificates, achievements } from '../../services/MockData';
import ScoreRing from '../../componnets/ui/ScoreRing';

const degrees = ['B.Sc. Computer Science','B.Tech / B.E.','B.Com','B.A.','M.Tech','MBA','MCA','Diploma'];

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, setUser } = useApp();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name:user.name, city:user.city, degree:user.degree, targetRole:user.targetRole });

  const save = () => {
    setUser(u => ({ ...u, ...form }));
    setEditing(false);
    message.success('Profile updated!');
  };

  return (
    <div className="flex flex-col gap-5">

      {/* Profile hero card */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div className="w-20 h-20 rounded-3xl bg-[#FFD6E8] flex items-center justify-center text-[#FF6FA3] font-black text-2xl">
              {user.initials}
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#00C9A7] border-2 border-white flex items-center justify-center">
              <i className="ti ti-check text-white text-[10px]" />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            {editing ? (
              <Input value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} size="large"
                className="mb-2" style={{ borderRadius:10, fontSize:18, fontWeight:800, fontFamily:'inherit' }} />
            ) : (
              <h2 className="text-[20px] font-black text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>{user.name}</h2>
            )}
            <p className="text-[12px] text-[#8E84A8]">{user.targetRole} · {user.city}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#FFF0F6] text-[#FF6FA3]">Level {user.level}</span>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#F2F0FF] text-[#9B8FFF]">{user.xp.toLocaleString()} XP</span>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#FFF5E0] text-[#FFB347]">{user.streak}🔥 streak</span>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#E3FBF7] text-[#00C9A7]">{user.plan} Plan</span>
            </div>
          </div>

          {/* Skill ring */}
          <ScoreRing percent={72} size={80} strokeWidth={7} color="#FF6FA3" sublabel="match" />

          <div className="flex gap-2 md:flex-col">
            {editing ? (
              <>
                <button onClick={save} className="px-4 py-2 rounded-xl text-[11px] font-bold text-white border-0 cursor-pointer hover:opacity-90" style={{ background:'#FF6FA3', fontFamily:'inherit' }}>Save</button>
                <button onClick={() => setEditing(false)} className="px-4 py-2 rounded-xl text-[11px] font-bold border border-[#EDE8FF] cursor-pointer hover:bg-[#FAF8FF]" style={{ background:'#fff', color:'#8E84A8', fontFamily:'inherit' }}>Cancel</button>
              </>
            ) : (
              <button onClick={() => setEditing(true)} className="px-4 py-2 rounded-xl text-[11px] font-bold border border-[#D5CFFF] cursor-pointer hover:bg-[#F2F0FF] transition-colors" style={{ background:'#fff', color:'#9B8FFF', fontFamily:'inherit' }}>
                <i className="ti ti-edit mr-1" />Edit
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[{v:courses.filter(c=>c.enrolled).length,l:'Enrolled',i:'ti-books',c:'#9B8FFF',bg:'#F2F0FF'},{v:certificates.length,l:'Certs',i:'ti-certificate',c:'#00C9A7',bg:'#E3FBF7'},{v:user.streak,l:'Day Streak',i:'ti-flame',c:'#FFB347',bg:'#FFF5E0'},{v:`#${user.rank}`,l:'Rank',i:'ti-trophy',c:'#FF6FA3',bg:'#FFF0F6'}].map(s=>(
          <div key={s.l} className="bg-white border border-[#EDE8FF] rounded-2xl p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background:s.bg }}>
              <i className={`${s.i} text-base`} style={{ color:s.c }} />
            </div>
            <div><div className="text-[18px] font-black text-[#1A1535]">{s.v}</div><div className="text-[10px] text-[#8E84A8] font-semibold">{s.l}</div></div>
          </div>
        ))}
      </div>

      {/* Edit details */}
      {editing && (
        <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider block mb-1.5">City</label>
            <Input value={form.city} onChange={e=>setForm(f=>({...f,city:e.target.value}))} size="large" style={{ borderRadius:10 }} />
          </div>
          <div>
            <label className="text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider block mb-1.5">Degree</label>
            <Select value={form.degree} onChange={v=>setForm(f=>({...f,degree:v}))} size="large" style={{ width:'100%' }}
              options={degrees.map(d=>({value:d,label:d}))} />
          </div>
        </div>
      )}

      {/* Achievements */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5">
        <h3 className="text-[14px] font-black text-[#1A1535] mb-4" style={{ fontFamily:"'Sora',sans-serif" }}>Achievements</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {achievements.map((a,i) => (
            <div key={i} className="flex items-center gap-2.5 p-3 rounded-2xl" style={{ background:a.bg }}>
              <i className={`${a.icon} text-lg`} style={{ color:a.color }} />
              <span className="text-[11px] font-bold text-[#1A1535]">{a.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[{i:'ti-certificate',label:'My Certificates',path:'/certificates',c:'#00C9A7',bg:'#E3FBF7'},{i:'ti-settings',label:'Settings',path:'/settings',c:'#9B8FFF',bg:'#F2F0FF'},{i:'ti-crown',label:'Upgrade Plan',path:'/pricing',c:'#FFB347',bg:'#FFF5E0'}].map(item => (
          <button key={item.path} onClick={() => navigate(item.path)}
            className="flex items-center gap-3 p-4 bg-white border border-[#EDE8FF] rounded-2xl cursor-pointer hover:shadow-sm transition-all hover:-translate-y-0.5"
            style={{ fontFamily:'inherit' }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background:item.bg }}>
              <i className={`${item.i} text-base`} style={{ color:item.c }} />
            </div>
            <span className="text-[13px] font-bold text-[#1A1535]">{item.label}</span>
            <i className="ti ti-chevron-right text-[#8E84A8] text-sm ml-auto" />
          </button>
        ))}
      </div>
    </div>
  );
}