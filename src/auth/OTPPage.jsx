import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useApp } from "../config/AppContext";

export default function OTPPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { login } = useApp();
  const phone = state?.phone || "98765 43210";
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const refs = useRef([]);

  useEffect(() => {
    refs.current[0]?.focus();
    const t = setInterval(() => setTimer((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  const handleChange = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[i] = val;
    setOtp(next);
    if (val && i < 5) refs.current[i + 1]?.focus();
  };
  const handleKey = (i, e) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) refs.current[i - 1]?.focus();
  };

  const filled = otp.filter(Boolean).length;

  const verify = () => {
    if (filled < 6) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      login();
      navigate("/setup");
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF0F6] px-4 py-8">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-[28px] overflow-hidden shadow-[0_20px_60px_rgba(26,21,53,0.12)]">
          <div className="bg-[#FFF0F6] px-8 pt-6 pb-5">
            <button
              onClick={() => navigate("/login")}
              className="flex items-center gap-1.5 text-[#8E84A8] hover:text-[#1A1535] mb-4 cursor-pointer border-0 bg-transparent"
              style={{ fontFamily: "inherit" }}
            >
              <i className="ti ti-arrow-left text-lg" />
              <span className="text-[12px] font-semibold">Back</span>
            </button>
            <div className="w-12 h-12 bg-[#FFF0F6] border-2 border-[#FFD6E8] rounded-2xl flex items-center justify-center">
              <i className="ti ti-device-mobile-message text-2xl text-[#FF6FA3]" />
            </div>
          </div>
          <div className="px-8 py-7">
            <h2
              className="text-[20px] font-black text-[#1A1535] mb-1"
              style={{ fontFamily: "'Sora',sans-serif" }}
            >
              Verify OTP
            </h2>
            <p className="text-[12px] text-[#8E84A8] mb-6">
              6-digit code sent to{" "}
              <strong className="text-[#1A1535]">+91 {phone}</strong>
            </p>

            <div className="flex gap-0.5 mb-2">
              {otp.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => (refs.current[i] = el)}
                  type="tel"
                  inputMode="numeric"
                  maxLength={1}
                  value={d}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKey(i, e)}
                  className={`
  w-11 h-12
  rounded-xl
  border-2
  text-center
  text-lg
  font-bold
  outline-none
  transition-all
  bg-white
  text-[#1A1535]
  border-[#EDE8FF]
  focus:border-[#FF6FA3]
  ${d ? "border-[#FF6FA3]" : ""}
`}
                />
              ))}
            </div>

            <button
              onClick={verify}
              disabled={filled < 6 || loading}
              className="w-full py-3.5 rounded-2xl text-[14px] font-black text-white border-0 cursor-pointer transition-all flex items-center justify-center gap-2"
              style={{
                background: filled === 6 ? "#FF6FA3" : "#EDE8FF",
                color: filled === 6 ? "#fff" : "#8E84A8",
                fontFamily: "inherit",
              }}
            >
              {loading && (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              )}
              Verify & Continue →
            </button>

            <p className="text-center text-[11px] text-[#8E84A8] mt-5">
              Didn't receive it?{" "}
              {timer > 0 ? (
                <span className="text-[#FF6FA3] font-bold">
                  Resend in 00:{String(timer).padStart(2, "0")}
                </span>
              ) : (
                <span
                  className="text-[#FF6FA3] font-bold cursor-pointer hover:underline"
                  onClick={() => setTimer(30)}
                >
                  Resend OTP
                </span>
              )}
            </p>
          </div>
        </div>
        <div className="mt-4 bg-white border border-[#EDE8FF] rounded-2xl px-4 py-3 text-center">
          <p className="text-[10px] text-[#8E84A8]">
            <span className="font-bold text-[#9B8FFF]">Demo:</span> Enter any 6
            digits to proceed
          </p>
        </div>
      </div>
    </div>
  );
}
