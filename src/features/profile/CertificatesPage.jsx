import { useState } from 'react';
import { Modal, message } from 'antd';
import { useApp } from '../../config/AppContext';
import { certificates, courses } from '../../services/MockData';
import CertCard from '../../componnets/cards/CertCard';

export default function CertificatesPage() {
  const { user } = useApp();
  const [viewing, setViewing] = useState(null);
  const inProgress = courses.filter(c => c.enrolled && c.progress > 0 && c.progress < 100);

  return (
    <div className="flex flex-col gap-5">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[{v:certificates.length,l:'Earned',c:'#FF6FA3',bg:'#FFF0F6'},{v:'94%',l:'Best Score',c:'#00C9A7',bg:'#E3FBF7'},{v:inProgress.length,l:'In Progress',c:'#9B8FFF',bg:'#F2F0FF'}].map(s=>(
          <div key={s.l} className="bg-white border border-[#EDE8FF] rounded-2xl p-4 text-center">
            <div className="text-2xl font-black" style={{ color:s.c }}>{s.v}</div>
            <div className="text-[10px] text-[#8E84A8] font-semibold mt-1">{s.l}</div>
          </div>
        ))}
      </div>

      {/* Certs grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certificates.map(c => <CertCard key={c.id} cert={c} onView={setViewing} />)}
      </div>

      {/* In progress */}
      {inProgress.length > 0 && (
        <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5">
          <h3 className="text-[14px] font-black text-[#1A1535] mb-4" style={{ fontFamily:"'Sora',sans-serif" }}>Earn More Certificates</h3>
          <div className="flex flex-col gap-3">
            {inProgress.map(c => (
              <div key={c.id} className="flex items-center gap-3 p-3 bg-[#FAF8FF] rounded-2xl">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background:c.iconBg }}>
                  <i className={`${c.icon} text-xl`} style={{ color:c.iconColor }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-bold text-[#1A1535] truncate">{c.title}</div>
                  <div className="h-1.5 rounded-full bg-[#EDE8FF] overflow-hidden mt-1">
                    <div className="h-1.5 rounded-full bg-[#9B8FFF]" style={{ width:`${c.progress}%` }} />
                  </div>
                  <div className="text-[9px] text-[#8E84A8] mt-0.5">{c.progress}% complete</div>
                </div>
                <span className="text-[10px] font-bold text-[#FF6FA3] flex-shrink-0">{100-c.progress}% left</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Full cert modal */}
      <Modal open={!!viewing} onCancel={() => setViewing(null)} footer={null} width={520} centered styles={{ body:{ padding:0 } }}>
        {viewing && (
          <div className="p-10 text-center" style={{ background:'linear-gradient(135deg,#F2F0FF 0%,#FFF0F6 100%)' }}>
            <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center mx-auto mb-5 shadow-sm">
              <i className="ti ti-bolt text-[#FF6FA3] text-3xl" />
            </div>
            <div className="text-[10px] font-bold text-[#8E84A8] uppercase tracking-widest mb-2">Certificate of Completion</div>
            <div className="text-2xl font-black text-[#1A1535] mb-1" style={{ fontFamily:"'Sora',sans-serif" }}>SkillBridge</div>
            <div className="text-[13px] text-[#8E84A8] mb-3">proudly certifies that</div>
            <div className="text-[20px] font-black text-[#9B8FFF] mb-1">{user.name}</div>
            <div className="text-[13px] text-[#8E84A8] mb-2">has successfully completed</div>
            <div className="text-[16px] font-black text-[#1A1535] mb-5">{viewing.title}</div>
            <div className="flex justify-center gap-6 mb-6">
              {[['ISSUED',viewing.issuedDate],['SCORE',`${viewing.score}%`],['GRADE',viewing.grade]].map(([k,v])=>(
                <div key={k}><div className="text-[9px] text-[#8E84A8]">{k}</div><div className="text-[12px] font-bold text-[#1A1535]">{v}</div></div>
              ))}
            </div>
            <div className="text-[9px] text-[#8E84A8] mb-6">Credential ID: {viewing.credentialId}</div>
            <div className="flex gap-3">
              <button onClick={() => message.success('Downloaded!')}
                className="flex-1 py-2.5 rounded-2xl text-[12px] font-bold text-white border-0 cursor-pointer hover:opacity-90"
                style={{ background:'#FF6FA3', fontFamily:'inherit' }}>
                <i className="ti ti-download mr-1.5" />Download PDF
              </button>
              <button onClick={() => message.success('Link copied!')}
                className="flex-1 py-2.5 rounded-2xl text-[12px] font-bold border-0 cursor-pointer hover:opacity-90"
                style={{ background:'#F2F0FF', color:'#9B8FFF', fontFamily:'inherit' }}>
                <i className="ti ti-share mr-1.5" />Share
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
