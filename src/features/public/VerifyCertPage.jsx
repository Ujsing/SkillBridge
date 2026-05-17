import { useParams, useNavigate } from 'react-router-dom';
import { certificates } from '../../services/MockData';

export default function VerifyCertPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const cert = certificates.find(c => c.credentialId === id) || certificates[0];
  const isValid = !!cert;

  return (
    <div className="min-h-screen bg-[#FAF8FF] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#FF6FA3] flex items-center justify-center mx-auto mb-3 shadow-[0_4px_16px_rgba(255,111,163,0.35)]">
            <i className="ti ti-bolt text-white text-2xl" />
          </div>
          <h1 className="text-[20px] font-black text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>
            Skill<span className="text-[#FF6FA3]">Bridge</span> Certificate Verification
          </h1>
          <p className="text-[12px] text-[#8E84A8] mt-1">Credential ID: <code className="font-bold text-[#9B8FFF]">{id}</code></p>
        </div>

        {/* Result card */}
        <div className="bg-white border border-[#EDE8FF] rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(26,21,53,0.08)]">
          {/* Status bar */}
          <div className={`py-3 px-6 text-center text-[12px] font-bold text-white flex items-center justify-center gap-2`}
            style={{ background: isValid ? '#00C9A7' : '#E05252' }}>
            <i className={`ti ${isValid ? 'ti-circle-check' : 'ti-circle-x'} text-base`} />
            {isValid ? 'Certificate Verified ✓' : 'Certificate Not Found ✗'}
          </div>

          {isValid ? (
            <div className="p-8 text-center" style={{ background:'linear-gradient(135deg,#F2F0FF 0%,#FFF0F6 100%)' }}>
              <div className="text-[9px] font-bold text-[#8E84A8] uppercase tracking-widest mb-2">Certificate of Completion</div>
              <div className="text-[18px] font-black text-[#1A1535] mb-1" style={{ fontFamily:"'Sora',sans-serif" }}>Priya Sharma</div>
              <div className="text-[12px] text-[#8E84A8] mb-2">successfully completed</div>
              <div className="text-[16px] font-black text-[#9B8FFF] mb-4">{cert.title}</div>

              <div className="flex justify-center gap-6 mb-5">
                {[['ISSUED', cert.issuedDate], ['SCORE', `${cert.score}%`], ['GRADE', cert.grade]].map(([k,v]) => (
                  <div key={k} className="text-center">
                    <div className="text-[9px] text-[#8E84A8]">{k}</div>
                    <div className="text-[12px] font-bold text-[#1A1535]">{v}</div>
                  </div>
                ))}
              </div>

              <div className="bg-[#E3FBF7] rounded-2xl p-3 text-center">
                <i className="ti ti-shield-check text-[#00C9A7] text-lg block mb-1" />
                <div className="text-[11px] font-bold text-[#00C9A7]">Authenticity Confirmed</div>
                <div className="text-[10px] text-[#8E84A8] mt-0.5">This certificate was issued by SkillBridge and is genuine</div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center">
              <i className="ti ti-file-x text-5xl text-[#EDE8FF] block mb-3" />
              <p className="text-[13px] font-semibold text-[#8E84A8]">No certificate found with this credential ID.</p>
              <p className="text-[11px] text-[#8E84A8] mt-1">Please check the ID and try again.</p>
            </div>
          )}

          <div className="px-6 py-4 border-t border-[#EDE8FF] text-center">
            <p className="text-[10px] text-[#8E84A8]">
              Verified on {new Date().toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })} ·{' '}
              <span className="text-[#FF6FA3] cursor-pointer font-bold hover:underline" onClick={() => navigate('/')}>
                skillbridge.in
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}