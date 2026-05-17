import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { quizQuestions, courses } from '../../services/MockData';

export default function QuizPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === id) || courses[0];
  const [current,  setCurrent]  = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers,  setAnswers]  = useState([]);
  const [done,     setDone]     = useState(false);

  const q = quizQuestions[current];
  const isLast = current === quizQuestions.length - 1;

  const handleSelect = (i) => {
    if (selected !== null) return;
    setSelected(i);
  };

  const handleNext = () => {
    const newAnswers = [...answers, { q: current, selected, correct: selected === q.answer }];
    setAnswers(newAnswers);
    if (isLast) { setDone(true); return; }
    setTimeout(() => { setCurrent(c => c+1); setSelected(null); }, 400);
  };

  const score = answers.filter(a => a.correct).length;

  if (done) {
    const pct = Math.round((score / quizQuestions.length) * 100);
    return (
      <div className="max-w-md mx-auto text-center py-8">
        <div className="bg-white border border-[#EDE8FF] rounded-3xl p-8">
          <div className={`w-24 h-24 rounded-full mx-auto mb-5 flex items-center justify-center text-4xl font-black`}
            style={{ background: pct>=70?'#E3FBF7':'#FFF5E0', color: pct>=70?'#00C9A7':'#FFB347' }}>
            {pct}%
          </div>
          <h2 className="text-[20px] font-black text-[#1A1535] mb-2" style={{ fontFamily:"'Sora',sans-serif" }}>
            {pct >= 80 ? 'Excellent! 🎉' : pct >= 60 ? 'Good job! 👍' : 'Keep practicing 💪'}
          </h2>
          <p className="text-[12px] text-[#8E84A8] mb-6">You got {score} out of {quizQuestions.length} correct</p>
          <div className="flex flex-col gap-2">
            <button onClick={() => navigate(`/lesson/${course.id}`)}
              className="w-full py-3 rounded-2xl text-[13px] font-bold text-white border-0 cursor-pointer hover:opacity-90"
              style={{ background:'#FF6FA3', fontFamily:'inherit' }}>Continue Learning →</button>
            <button onClick={() => { setCurrent(0); setSelected(null); setAnswers([]); setDone(false); }}
              className="w-full py-3 rounded-2xl text-[13px] font-bold border border-[#D5CFFF] text-[#9B8FFF] cursor-pointer hover:bg-[#F2F0FF] transition-colors"
              style={{ background:'#fff', fontFamily:'inherit' }}>Retry Quiz</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(`/lesson/${course.id}`)}
          className="w-9 h-9 rounded-xl border border-[#EDE8FF] flex items-center justify-center cursor-pointer hover:bg-[#FAF8FF]"
          style={{ background:'#fff', fontFamily:'inherit' }}>
          <i className="ti ti-arrow-left text-[#8E84A8]" />
        </button>
        <div className="flex-1">
          <div className="text-[13px] font-bold text-[#1A1535]">Quiz — {course.title}</div>
          <div className="text-[11px] text-[#8E84A8]">Question {current+1} of {quizQuestions.length}</div>
        </div>
        <span className="text-[12px] font-bold text-[#FF6FA3]">{Math.round(((current)/quizQuestions.length)*100)}%</span>
      </div>

      {/* Progress */}
      <div className="flex gap-1.5 mb-6">
        {quizQuestions.map((_,i) => (
          <div key={i} className="flex-1 h-1.5 rounded-full transition-all"
            style={{ background: i < current ? '#00C9A7' : i === current ? '#FF6FA3' : '#EDE8FF' }} />
        ))}
      </div>

      {/* Question card */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-6 mb-4">
        <div className="text-[14px] font-bold text-[#1A1535] mb-6 leading-relaxed">{q.q}</div>
        <div className="flex flex-col gap-2.5">
          {q.options.map((opt, i) => {
            let style = { background:'#FAF8FF', borderColor:'#EDE8FF', color:'#1A1535' };
            if (selected !== null) {
              if (i === q.answer)  style = { background:'#E3FBF7', borderColor:'#00C9A7', color:'#00C9A7' };
              else if (i === selected && i !== q.answer) style = { background:'#FFF0F0', borderColor:'#E05252', color:'#E05252' };
            } else if (selected === i) {
              style = { background:'#FFF0F6', borderColor:'#FF6FA3', color:'#FF6FA3' };
            }
            return (
              <button key={i} onClick={() => handleSelect(i)}
                className="flex items-center gap-3 px-4 py-3.5 rounded-2xl border-2 text-left cursor-pointer transition-all"
                style={{ ...style, fontFamily:'inherit' }}>
                <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-[11px] font-bold flex-shrink-0"
                  style={{ borderColor: style.borderColor, color: style.color }}>
                  {selected !== null && i === q.answer ? '✓' : selected !== null && i === selected && i !== q.answer ? '✗' : String.fromCharCode(65+i)}
                </span>
                <span className="text-[12px] font-semibold">{opt}</span>
              </button>
            );
          })}
        </div>
      </div>

      <button onClick={handleNext} disabled={selected === null}
        className="w-full py-3.5 rounded-2xl text-[13px] font-bold text-white border-0 cursor-pointer disabled:opacity-40 transition-all hover:opacity-90"
        style={{ background: selected!==null?'#FF6FA3':'#EDE8FF', color: selected!==null?'#fff':'#8E84A8', fontFamily:'inherit' }}>
        {isLast ? 'Finish Quiz' : 'Next Question →'}
      </button>
    </div>
  );
}