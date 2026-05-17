
import { message } from 'antd';
import { useApp } from '../../config/AppContext';

const gradeColor = { Distinction: '#00C9A7', Merit: '#9B8FFF', Pass: '#FFB347' };
const gradeBg    = { Distinction: '#E3FBF7', Merit: '#F2F0FF', Pass: '#FFF5E0' };

export default function CertCard({ cert, onView }) {
  const { user } = useApp();
  return (
    <div className="bg-white border border-[#EDE8FF] rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(26,21,53,0.06)]">
      {/* Preview */}
      <div className="relative p-6 text-center" style={{ background:'linear-gradient(135deg,#F2F0FF 0%,#FFF0F6 100%)', borderBottom:'1px solid #EDE8FF' }}>
        <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-sm">
          <i className="ti ti-bolt text-xl" style={{ color:'#FF6FA3' }} />
        </div>
        <div className="text-[9px] font-bold text-[#8E84A8] uppercase tracking-widest mb-1">Certificate of Completion</div>
        <div className="text-[13px] font-black text-[#1A1535] mb-0.5">{user.name}</div>
        <div className="text-[10px] text-[#8E84A8] mb-1">has successfully completed</div>
        <div className="text-[13px] font-bold text-[#9B8FFF]">{cert.title}</div>
        <div className="flex justify-center gap-4 mt-3">
          <div className="text-center"><div className="text-[9px] text-[#8E84A8]">ISSUED</div><div className="text-[10px] font-bold text-[#1A1535]">{cert.issuedDate}</div></div>
          <div className="w-px bg-[#EDE8FF]" />
          <div className="text-center"><div className="text-[9px] text-[#8E84A8]">SCORE</div><div className="text-[10px] font-bold text-[#FF6FA3]">{cert.score}%</div></div>
          <div className="w-px bg-[#EDE8FF]" />
          <div className="text-center"><div className="text-[9px] text-[#8E84A8]">GRADE</div>
            <div className="text-[10px] font-bold" style={{ color: gradeColor[cert.grade] }}>{cert.grade}</div>
          </div>
        </div>
        <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full border-2 border-[#FFB347] flex items-center justify-center" style={{ background:'#FFF5E0' }}>
          <i className="ti ti-award text-sm text-[#FFB347]" />
        </div>
      </div>
      {/* Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-[12px] font-bold text-[#1A1535]">{cert.title}</div>
            <div className="text-[9px] text-[#8E84A8] mt-0.5">ID: {cert.credentialId}</div>
          </div>
          <span className="text-[9px] font-bold px-2 py-1 rounded-full"
            style={{ background: gradeBg[cert.grade], color: gradeColor[cert.grade] }}>{cert.grade}</span>
        </div>
        <div className="flex gap-2">
          <button onClick={() => onView(cert)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-[11px] font-bold text-white border-0 cursor-pointer hover:opacity-90"
            style={{ background:'#FF6FA3', fontFamily:'inherit' }}>
            <i className="ti ti-eye text-sm" /> View
          </button>
          <button onClick={() => message.success('Downloaded!')}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-[11px] font-bold border-0 cursor-pointer hover:opacity-90"
            style={{ background:'#F2F0FF', color:'#9B8FFF', fontFamily:'inherit' }}>
            <i className="ti ti-download text-sm" /> Download
          </button>
          <button onClick={() => message.success('Link copied!')}
            className="w-9 flex items-center justify-center rounded-xl border border-[#EDE8FF] cursor-pointer hover:bg-[#E3FBF7] transition-colors"
            style={{ background:'#fff', fontFamily:'inherit' }}>
            <i className="ti ti-share text-sm text-[#8E84A8]" />
          </button>
        </div>
      </div>
    </div>
  );
}
