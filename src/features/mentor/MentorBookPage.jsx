import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { message } from 'antd';
import { mentors } from '../../services/MockData';

const slots = ['10:00 AM','11:00 AM','2:00 PM','3:00 PM','4:00 PM','5:00 PM'];
const days   = ['Mon, Jun 3','Tue, Jun 4','Wed, Jun 5','Thu, Jun 6','Fri, Jun 7'];
const topics = ['Career guidance','Code review','Interview prep','Project feedback','Resume review'];

export default function MentorBookPage() {
  const { id }  = useParams();
  const navigate = useNavigate();
  const mentor   = mentors.find(m => m.id === Number(id)) || mentors[0];
  const [day,    setDay]    = useState(null);
  const [slot,   setSlot]   = useState(null);
  const [topic,  setTopic]  = useState('');
  const [loading,setLoading]= useState(false);

  const canBook = day && slot && topic;

  const handleBook = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); message.success('Session booked! 🎉 Check your email for details.'); navigate('/mentors'); }, 1500);
  };

  return (
    <div className="max-w-lg mx-auto flex flex-col gap-5">
      <button onClick={() => navigate('/mentors')}
        className="flex items-center gap-1.5 text-[#8E84A8] hover:text-[#1A1535] cursor-pointer border-0 bg-transparent w-fit"
        style={{ fontFamily:'inherit' }}>
        <i className="ti ti-arrow-left" /><span className="text-[12px] font-semibold">Back to Mentors</span>
      </button>

      {/* Mentor header */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5 flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl flex-shrink-0"
          style={{ background:mentor.bg, color:mentor.color }}>{mentor.initials}</div>
        <div className="flex-1">
          <div className="text-[15px] font-black text-[#1A1535]">{mentor.name}</div>
          <div className="text-[12px] text-[#8E84A8]">{mentor.role} · {mentor.company}</div>
          <div className="flex items-center gap-1 mt-1">
            <i className="ti ti-star-filled text-[#FFB347] text-xs" />
            <span className="text-[11px] font-bold text-[#1A1535]">{mentor.rating}</span>
            <span className="text-[10px] text-[#8E84A8]">({mentor.reviews} reviews) · {mentor.rate}</span>
          </div>
        </div>
      </div>

      {/* Day picker */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5">
        <h3 className="text-[13px] font-black text-[#1A1535] mb-3" style={{ fontFamily:"'Sora',sans-serif" }}>Pick a Day</h3>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {days.map(d => (
            <button key={d} onClick={() => setDay(d)}
              className="flex-shrink-0 px-4 py-2.5 rounded-xl text-[11px] font-semibold border cursor-pointer transition-all"
              style={{ background:day===d?'#FF6FA3':'#fff', borderColor:day===d?'#FF6FA3':'#EDE8FF', color:day===d?'#fff':'#8E84A8', fontFamily:'inherit' }}>
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Time slot */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5">
        <h3 className="text-[13px] font-black text-[#1A1535] mb-3" style={{ fontFamily:"'Sora',sans-serif" }}>Pick a Time</h3>
        <div className="grid grid-cols-3 gap-2">
          {slots.map(s => (
            <button key={s} onClick={() => setSlot(s)}
              className="py-2.5 rounded-xl text-[11px] font-semibold border cursor-pointer transition-all"
              style={{ background:slot===s?'#FF6FA3':'#fff', borderColor:slot===s?'#FF6FA3':'#EDE8FF', color:slot===s?'#fff':'#8E84A8', fontFamily:'inherit' }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Topic */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5">
        <h3 className="text-[13px] font-black text-[#1A1535] mb-3" style={{ fontFamily:"'Sora',sans-serif" }}>Session Topic</h3>
        <div className="flex flex-col gap-2">
          {topics.map(t => (
            <button key={t} onClick={() => setTopic(t)}
              className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-left border text-[12px] font-semibold cursor-pointer transition-all"
              style={{ background:topic===t?'#FFF0F6':'#FAF8FF', borderColor:topic===t?'#FF6FA3':'#EDE8FF', color:topic===t?'#FF6FA3':'#1A1535', fontFamily:'inherit' }}>
              <span className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                style={{ borderColor:topic===t?'#FF6FA3':'#EDE8FF', background:topic===t?'#FF6FA3':'transparent' }}>
                {topic===t && <span className="w-2 h-2 rounded-full bg-white" />}
              </span>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Summary + book */}
      {canBook && (
        <div className="bg-[#E3FBF7] border border-[#9FE8DC] rounded-2xl p-4">
          <div className="text-[11px] font-semibold text-[#00C9A7]">📅 {day} at {slot} · {topic} · {mentor.rate}</div>
        </div>
      )}

      <button onClick={handleBook} disabled={!canBook || loading}
        className="w-full py-3.5 rounded-2xl text-[13px] font-bold text-white border-0 cursor-pointer disabled:opacity-40 hover:opacity-90 transition-all flex items-center justify-center gap-2"
        style={{ background:'#FF6FA3', fontFamily:'inherit', boxShadow:'0 4px 14px rgba(255,111,163,0.3)' }}>
        {loading && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
        Confirm Booking →
      </button>
    </div>
  );
}