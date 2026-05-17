import { useNavigate } from 'react-router-dom';
export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#FAF8FF] flex items-center justify-center">
      <div className="text-center px-4">
        <div className="w-20 h-20 bg-[#FF6FA3] rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-[0_8px_30px_rgba(255,111,163,0.4)]">
          <i className="ti ti-bolt text-white text-4xl" />
        </div>
        <h1 className="font-black text-4xl text-[#1A1535] mb-2" style={{ fontFamily:"'Sora',sans-serif" }}>Skill<span className="text-[#FF6FA3]">Bridge</span></h1>
        <p className="text-[#8E84A8] text-lg mb-8">Your career, powered by learning</p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => navigate('/login')}
            className="px-8 py-3.5 rounded-2xl bg-[#FF6FA3] text-white font-black text-[14px] border-0 cursor-pointer hover:opacity-90"
            style={{ fontFamily:'inherit' }}>Get Started →</button>
          <button onClick={() => navigate('/')}
            className="px-8 py-3.5 rounded-2xl border border-[#D5CFFF] text-[#9B8FFF] font-black text-[14px] cursor-pointer hover:bg-[#F2F0FF] transition-colors"
            style={{ background:'#fff', fontFamily:'inherit' }}>View Demo</button>
        </div>
      </div>
    </div>
  );
}