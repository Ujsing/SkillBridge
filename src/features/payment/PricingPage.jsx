import { useNavigate } from 'react-router-dom';
import { pricingPlans } from '../../services/MockData';

export default function PricingPage() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-[24px] font-black text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>Simple, Transparent Pricing</h2>
        <p className="text-[13px] text-[#8E84A8] mt-2">Start free. Upgrade when you're ready.</p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {pricingPlans.map(plan => (
          <div key={plan.id} className="bg-white rounded-3xl overflow-hidden transition-all hover:-translate-y-1"
            style={{ border: plan.popular ? `2px solid ${plan.color}` : '1px solid #EDE8FF', boxShadow: plan.popular ? `0 8px 30px ${plan.color}30` : '0 2px 8px rgba(26,21,53,0.06)' }}>
            {plan.popular && (
              <div className="text-center py-2 text-[10px] font-black text-white tracking-wider" style={{ background:plan.color }}>
                MOST POPULAR
              </div>
            )}
            <div className="p-6">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center mb-4" style={{ background:plan.bg }}>
                <i className={`ti ${plan.id==='free'?'ti-sparkles':plan.id==='pro'?'ti-rocket':'ti-crown'} text-xl`} style={{ color:plan.color }} />
              </div>
              <div className="text-[14px] font-black text-[#1A1535] mb-1">{plan.name}</div>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl font-black" style={{ color:plan.color }}>
                  {plan.price === 0 ? 'Free' : `₹${plan.price}`}
                </span>
                {plan.price > 0 && <span className="text-[12px] text-[#8E84A8]">{plan.period}</span>}
              </div>
              <div className="flex flex-col gap-2 mb-6">
                {plan.features.map((f,i) => (
                  <div key={i} className="flex items-center gap-2">
                    <i className="ti ti-circle-check text-sm flex-shrink-0" style={{ color:plan.color }} />
                    <span className="text-[11px] text-[#1A1535] font-semibold">{f}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => plan.price > 0 ? navigate(`/payment/${plan.id}`) : null}
                disabled={plan.id === 'free'}
                className="w-full py-3 rounded-2xl text-[12px] font-bold border-0 cursor-pointer transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ background: plan.id==='free'?'#EDE8FF':plan.color, color: plan.id==='free'?'#8E84A8':'#fff', fontFamily:'inherit' }}>
                {plan.cta}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-6">
        <h3 className="text-[14px] font-black text-[#1A1535] mb-4" style={{ fontFamily:"'Sora',sans-serif" }}>Common Questions</h3>
        <div className="flex flex-col gap-3">
          {[['Can I switch plans anytime?','Yes, upgrade or downgrade at any time. Changes apply on your next billing cycle.'],['Is there a free trial for Pro?','Yes! New users get a 7-day free trial of Pro. No credit card required.'],['How are mentor sessions billed?','Pro includes 1 session/month. Additional sessions can be booked at the mentor\'s rate.']].map(([q,a],i) => (
            <div key={i} className="p-4 bg-[#FAF8FF] rounded-2xl">
              <div className="text-[12px] font-bold text-[#1A1535] mb-1">{q}</div>
              <div className="text-[11px] text-[#8E84A8]">{a}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
