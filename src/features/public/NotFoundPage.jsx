import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#FAF8FF] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-24 h-24 rounded-3xl bg-[#FFF0F6] flex items-center justify-center mx-auto mb-6">
        <i className="ti ti-mood-sad text-[#FF6FA3] text-5xl" />
      </div>
      <h1 className="text-[80px] font-black text-[#EDE8FF] leading-none" style={{ fontFamily:"'Sora',sans-serif" }}>404</h1>
      <h2 className="text-[22px] font-black text-[#1A1535] mt-2 mb-2" style={{ fontFamily:"'Sora',sans-serif" }}>Page Not Found</h2>
      <p className="text-[13px] text-[#8E84A8] mb-8 max-w-sm">Looks like this page went on a learning break. Let's get you back on track.</p>
      <div className="flex gap-3 flex-wrap justify-center">
        <button onClick={() => navigate('/')}
          className="px-6 py-3 rounded-2xl text-[13px] font-bold text-white border-0 cursor-pointer hover:opacity-90 transition-all"
          style={{ background:'#FF6FA3', fontFamily:'inherit', boxShadow:'0 4px 14px rgba(255,111,163,0.3)' }}>
          <i className="ti ti-home mr-2" />Go to Dashboard
        </button>
        <button onClick={() => navigate(-1)}
          className="px-6 py-3 rounded-2xl text-[13px] font-bold border border-[#D5CFFF] cursor-pointer hover:bg-[#F2F0FF] transition-colors"
          style={{ background:'#fff', color:'#9B8FFF', fontFamily:'inherit' }}>
          <i className="ti ti-arrow-left mr-2" />Go Back
        </button>
      </div>
    </div>
  );
}