import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Input, message } from 'antd';
import { pricingPlans } from '../../services/MockData';

export default function PaymentPage() {
  const { planId } = useParams();
  const navigate   = useNavigate();
  const plan       = pricingPlans.find(p => p.id === planId) || pricingPlans[1];
  const [method,   setMethod]  = useState('upi');
  const [loading,  setLoading] = useState(false);
  const [upiId,    setUpiId]   = useState('');

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); message.success('🎉 Payment successful! Welcome to Pro!'); navigate('/'); }, 1800);
  };

  return (
    <div className="max-w-lg mx-auto flex flex-col gap-5">
      <button onClick={() => navigate('/pricing')}
        className="flex items-center gap-1.5 text-[#8E84A8] hover:text-[#1A1535] cursor-pointer border-0 bg-transparent w-fit"
        style={{ fontFamily:'inherit' }}>
        <i className="ti ti-arrow-left" /><span className="text-[12px] font-semibold">Back</span>
      </button>

      {/* Order summary */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5">
        <h3 className="text-[14px] font-black text-[#1A1535] mb-4" style={{ fontFamily:"'Sora',sans-serif" }}>Order Summary</h3>
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-[13px] font-bold text-[#1A1535]">SkillBridge {plan.name} Plan</div>
            <div className="text-[11px] text-[#8E84A8]">Monthly · Auto-renews</div>
          </div>
          <div className="text-[16px] font-black" style={{ color:plan.color }}>₹{plan.price}/mo</div>
        </div>
        <div className="border-t border-[#EDE8FF] pt-3 flex justify-between">
          <span className="text-[12px] font-bold text-[#1A1535]">Total today</span>
          <span className="text-[16px] font-black text-[#1A1535]">₹{plan.price}</span>
        </div>
        <div className="mt-2 text-center text-[10px] text-[#8E84A8]">✓ Cancel anytime · ✓ Secure payment · ✓ 7-day refund</div>
      </div>

      {/* Payment method */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5">
        <h3 className="text-[14px] font-black text-[#1A1535] mb-4" style={{ fontFamily:"'Sora',sans-serif" }}>Payment Method</h3>
        <div className="flex flex-col gap-2 mb-4">
          {[{id:'upi',label:'UPI',icon:'ti-brand-paypal'},{id:'card',label:'Credit / Debit Card',icon:'ti-credit-card'},{id:'netbanking',label:'Net Banking',icon:'ti-building-bank'}].map(m => (
            <button key={m.id} onClick={() => setMethod(m.id)}
              className="flex items-center gap-3 p-3.5 rounded-xl border text-left cursor-pointer transition-all"
              style={{ background:method===m.id?'#FFF0F6':'#FAF8FF', borderColor:method===m.id?'#FF6FA3':'#EDE8FF', fontFamily:'inherit' }}>
              <i className={`${m.icon} text-lg`} style={{ color:method===m.id?'#FF6FA3':'#8E84A8' }} />
              <span className="text-[12px] font-semibold" style={{ color:method===m.id?'#FF6FA3':'#1A1535' }}>{m.label}</span>
              <span className="ml-auto w-4 h-4 rounded-full border-2 flex items-center justify-center"
                style={{ borderColor:method===m.id?'#FF6FA3':'#EDE8FF', background:method===m.id?'#FF6FA3':'transparent' }}>
                {method===m.id && <span className="w-2 h-2 rounded-full bg-white" />}
              </span>
            </button>
          ))}
        </div>

        {method === 'upi' && (
          <div>
            <label className="text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider block mb-1.5">UPI ID</label>
            <Input placeholder="yourname@upi" value={upiId} onChange={e=>setUpiId(e.target.value)} size="large"
              style={{ borderRadius:10, fontFamily:'inherit' }} />
          </div>
        )}
        {method === 'card' && (
          <div className="flex flex-col gap-3">
            <Input placeholder="Card Number" size="large" style={{ borderRadius:10, fontFamily:'inherit' }} />
            <div className="flex gap-3">
              <Input placeholder="MM/YY" size="large" style={{ borderRadius:10, fontFamily:'inherit' }} />
              <Input placeholder="CVV" size="large" style={{ borderRadius:10, fontFamily:'inherit' }} />
            </div>
          </div>
        )}
      </div>

      <button onClick={handlePay} disabled={loading}
        className="w-full py-4 rounded-3xl text-[14px] font-black text-white border-0 cursor-pointer hover:opacity-90 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
        style={{ background:'linear-gradient(135deg,#FF6FA3,#9B8FFF)', fontFamily:'inherit', boxShadow:'0 6px 20px rgba(255,111,163,0.35)' }}>
        {loading && <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />}
        Pay ₹{plan.price} Securely →
      </button>

      <div className="flex items-center justify-center gap-4 text-[10px] text-[#8E84A8]">
        <span><i className="ti ti-lock mr-1" />256-bit SSL</span>
        <span><i className="ti ti-shield-check mr-1" />Secure</span>
        <span><i className="ti ti-refresh mr-1" />7-day refund</span>
      </div>
    </div>
  );
}