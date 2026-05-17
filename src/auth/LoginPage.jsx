import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, message } from 'antd';

export default function LoginPage() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = () => {
    if (phone.length < 10) { message.error('Enter a valid 10-digit number'); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); navigate('/otp', { state: { phone } }); }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F2F0FF] px-4 py-8">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-[28px] overflow-hidden shadow-[0_20px_60px_rgba(26,21,53,0.12)]">
          {/* Header */}
          <div className="bg-[#FFF0F6] px-8 pt-8 pb-6 text-center">
            <div className="w-16 h-16 bg-[#FF6FA3] rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-[0_8px_20px_rgba(255,111,163,0.35)]">
              <i className="ti ti-bolt text-white text-3xl" />
            </div>
            <h1 className="font-black text-2xl text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>
              Skill<span className="text-[#FF6FA3]">Bridge</span>
            </h1>
            <p className="text-[12px] text-[#8E84A8] mt-1">Your career, powered by learning</p>
          </div>

          <div className="px-8 py-7">
            <h2 className="text-[18px] font-black text-[#1A1535] mb-1" style={{ fontFamily:"'Sora',sans-serif" }}>Welcome back!</h2>
            <p className="text-[12px] text-[#8E84A8] mb-6">Enter your mobile number to continue</p>

            <label className="text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider block mb-2">Mobile Number</label>
            <div className="flex gap-2 mb-5">
              <div className="flex-shrink-0 border-2 border-[#FF6FA3] rounded-xl px-3 flex items-center bg-[#FFF0F6]">
                <span className="text-[13px] font-bold text-[#FF6FA3]">+91</span>
              </div>
              <Input
                placeholder="98765 43210" value={phone} size="large"
                onChange={e => setPhone(e.target.value.replace(/\D/g,'').slice(0,10))}
                onPressEnter={handleSend}
                style={{ borderRadius:10, borderColor: phone ? '#FF6FA3' : '#EDE8FF', fontFamily:'inherit', fontSize:14, fontWeight:600 }}
              />
            </div>

            <button onClick={handleSend} disabled={loading}
              className="w-full py-3.5 rounded-2xl text-[14px] font-black text-white border-0 cursor-pointer transition-all hover:opacity-90 active:scale-95 flex items-center justify-center gap-2"
              style={{ background:'#FF6FA3', fontFamily:'inherit', boxShadow:'0 4px 16px rgba(255,111,163,0.35)' }}>
              {loading && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              Send OTP →
            </button>

            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-[#EDE8FF]" />
              <span className="text-[11px] text-[#8E84A8]">or continue with</span>
              <div className="flex-1 h-px bg-[#EDE8FF]" />
            </div>

            <button onClick={() => navigate('/')}
              className="w-full flex items-center justify-center gap-2 border border-[#D5CFFF] rounded-xl py-3 text-[12px] font-semibold text-[#1A1535] bg-white cursor-pointer hover:bg-[#FAF8FF] transition-colors"
              style={{ fontFamily:'inherit' }}>
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>

            <p className="text-center text-[11px] text-[#8E84A8] mt-5">
              New here? <span className="text-[#FF6FA3] font-bold cursor-pointer hover:underline" onClick={() => navigate('/setup')}>Create account</span>
            </p>
          </div>
        </div>
        <p className="text-center text-[10px] text-[#8E84A8] mt-4 opacity-60">By continuing, you agree to our Terms & Privacy Policy</p>
      </div>
    </div>
  );
}