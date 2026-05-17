import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Tabs, Slider, message } from 'antd';
import { courses, reactLessons } from '../../services/MockData';

export default function LessonPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course   = courses.find(c => c.id === id) || courses.find(c => c.enrolled) || courses[0];
  const lessons  = reactLessons;

  const [activeLesson, setActiveLesson] = useState(lessons.find(l => l.active) || lessons[4]);
  const [playing,      setPlaying]      = useState(false);
  const [progress,     setProgress]     = useState(36);
  const [tab,          setTab]          = useState('notes');

  const completedCount = lessons.filter(l => l.completed).length;
  const totalPct       = Math.round((completedCount / lessons.length) * 100);

  const goTo = (delta) => {
    const idx = lessons.findIndex(l => l.id === activeLesson.id);
    const next = lessons[idx + delta];
    if (next) setActiveLesson(next);
  };

  return (
    <div className="-mx-4 md:-mx-6 -mt-4 md:-mt-6 flex flex-col h-[calc(100vh-64px)]">

      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 md:px-6 py-3 bg-white border-b border-[#EDE8FF] flex-shrink-0">
        <button onClick={() => navigate('/explore-skills')}
          className="flex items-center gap-1.5 text-[#8E84A8] hover:text-[#1A1535] cursor-pointer border-0 bg-transparent transition-colors"
          style={{ fontFamily:'inherit' }}>
          <i className="ti ti-arrow-left text-lg" /><span className="text-[12px] font-semibold hidden sm:inline">Back</span>
        </button>
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-bold text-[#1A1535] truncate">{course.title}</div>
          <div className="text-[10px] text-[#8E84A8]">Lesson {activeLesson.id} of {lessons.length}</div>
        </div>
        {/* Progress ring */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <svg width="36" height="36" style={{ transform:'rotate(-90deg)' }}>
            <circle cx="18" cy="18" r="14" fill="none" stroke="#EDE8FF" strokeWidth="4" />
            <circle cx="18" cy="18" r="14" fill="none" stroke="#FF6FA3" strokeWidth="4"
              strokeDasharray={`${(totalPct/100)*88} 88`} strokeLinecap="round" />
          </svg>
          <span className="text-[11px] font-bold text-[#1A1535]">{totalPct}%</span>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">

        {/* Lesson sidebar */}
        <div className="hidden md:flex flex-col w-52 bg-white border-r border-[#EDE8FF] overflow-y-auto scrollbar-hide flex-shrink-0">
          <div className="p-3">
            <div className="text-[10px] font-bold text-[#8E84A8] uppercase tracking-wider px-1 mb-2">Content</div>
            {lessons.map(l => {
              const isActive = l.id === activeLesson.id;
              return (
                <button key={l.id} onClick={() => setActiveLesson(l)}
                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-left border-0 cursor-pointer mb-0.5 transition-all
                    ${isActive ? 'bg-[#FFF0F6]' : 'bg-transparent hover:bg-[#FAF8FF]'}`}
                  style={{ fontFamily:'inherit' }}>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-[9px] font-black
                    ${l.completed ? 'bg-[#00C9A7] text-white' : isActive ? 'bg-[#FF6FA3] text-white' : 'bg-[#EDE8FF] text-[#8E84A8]'}`}>
                    {l.completed ? <i className="ti ti-check" style={{ fontSize:9 }} /> : l.id}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`text-[10px] font-semibold truncate ${isActive ? 'text-[#FF6FA3]' : l.completed ? 'text-[#8E84A8]' : 'text-[#1A1535]'}`}>{l.title}</div>
                    <div className="text-[9px] text-[#8E84A8]">{l.duration}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Video + content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Video */}
          <div className="relative bg-[#12102A] flex-shrink-0" style={{ aspectRatio:'16/9', maxHeight:320 }}>
            <div className="absolute inset-0 flex items-center justify-center"
              style={{ background:'linear-gradient(135deg,#1A1535 0%,#2D2756 100%)' }}>
              <div className="text-center">
                <i className={`${course.icon} text-6xl`} style={{ color:course.iconColor, opacity:0.6 }} />
                <div className="text-white font-bold text-sm mt-3">{activeLesson.title}</div>
              </div>
            </div>
            {/* Play */}
            <button onClick={() => setPlaying(!playing)}
              className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-white/90 hover:bg-white hover:scale-110 flex items-center justify-center border-0 cursor-pointer transition-all shadow-[0_4px_20px_rgba(255,111,163,0.4)]"
              style={{ fontFamily:'inherit', maxWidth:64, maxHeight:64 }}>
              <i className={`ti ${playing ? 'ti-player-pause' : 'ti-player-play'} text-[#FF6FA3] text-2xl`} style={{ marginLeft: playing ? 0 : 2 }} />
            </button>
            {/* Controls bar */}
            <div className="absolute bottom-0 left-0 right-0 px-4 pb-2 pt-6"
              style={{ background:'linear-gradient(transparent,rgba(0,0,0,0.6))' }}>
              <Slider value={progress} onChange={setProgress}
                trackStyle={{ background:'#FF6FA3' }} handleStyle={{ borderColor:'#FF6FA3', background:'#FF6FA3' }}
                railStyle={{ background:'rgba(255,255,255,0.2)' }}
                tooltip={{ formatter: v => `${v}%` }} />
              <div className="flex items-center gap-2 -mt-1">
                <span className="text-white/70 text-[10px]">
                  {String(Math.floor(progress*0.08)).padStart(2,'0')}:{String(Math.floor((progress*0.08%1)*60)).padStart(2,'0')} / {activeLesson.duration}
                </span>
                <div className="flex-1" />
                <button className="text-white/70 hover:text-white border-0 bg-transparent cursor-pointer" style={{ fontFamily:'inherit' }}><i className="ti ti-volume-2 text-sm" /></button>
                <button className="text-white/70 hover:text-white border-0 bg-transparent cursor-pointer" style={{ fontFamily:'inherit' }}><i className="ti ti-maximize text-sm" /></button>
              </div>
            </div>
          </div>

          {/* Tabs area */}
          <div className="flex-1 overflow-y-auto p-4 md:p-5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-[15px] font-black text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>{activeLesson.title}</h2>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-[11px] text-[#8E84A8]"><i className="ti ti-clock text-xs mr-1" />{activeLesson.duration}</span>
                  <span className="text-[11px] text-[#8E84A8]"><i className="ti ti-books text-xs mr-1" />{course.title}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="w-8 h-8 rounded-xl border border-[#EDE8FF] flex items-center justify-center cursor-pointer hover:bg-[#FFF0F6] transition-colors" style={{ background:'#fff', fontFamily:'inherit' }}><i className="ti ti-bookmark text-[#8E84A8] text-sm" /></button>
                <button className="w-8 h-8 rounded-xl border border-[#EDE8FF] flex items-center justify-center cursor-pointer hover:bg-[#FFF0F6] transition-colors" style={{ background:'#fff', fontFamily:'inherit' }}><i className="ti ti-share text-[#8E84A8] text-sm" /></button>
              </div>
            </div>

            <Tabs activeKey={tab} onChange={setTab} items={[
              { key:'notes', label:<span className="text-[12px] font-semibold">Notes</span>, children:(
                <div className="text-[12px] text-[#1A1535] leading-relaxed space-y-3">
                  <p>This lesson covers <strong>{activeLesson.title}</strong> — one of the most important concepts in {course.title}.</p>
                  <div className="bg-[#12102A] rounded-2xl p-4 font-mono text-[11px] text-green-400 overflow-x-auto">
                    <div className="text-[#8E84A8] mb-2">{'// Example code'}</div>
                    <div><span className="text-[#9B8FFF]">import</span>{' { useState, useEffect } '}<span className="text-[#9B8FFF]">from</span> <span className="text-[#FFB347]">'react'</span></div>
                    <div className="mt-2"><span className="text-[#9B8FFF]">function</span> <span className="text-[#FF6FA3]">MyComponent</span>() {'{'}</div>
                    <div className="ml-4"><span className="text-[#9B8FFF]">const</span> [data, setData] = <span className="text-[#FF6FA3]">useState</span>(null)</div>
                    <div className="ml-4"><span className="text-[#9B8FFF]">return</span> <span className="text-[#FFB347]">{'<div>'}</span>Hello World<span className="text-[#FFB347]">{'</div>'}</span></div>
                    <div>{'}'}</div>
                  </div>
                  <p>Key concepts: component lifecycle, state management, side effects, and performance optimization patterns.</p>
                </div>
              )},
              { key:'resources', label:<span className="text-[12px] font-semibold">Resources</span>, children:(
                <div className="flex flex-col gap-2">
                  {['Official React Docs','MDN Web Docs','CodeSandbox Template','Practice Exercise'].map((r,i) => (
                    <a key={i} href="#" className="flex items-center gap-3 p-3 bg-[#FAF8FF] rounded-xl hover:bg-[#F2F0FF] transition-colors no-underline">
                      <i className="ti ti-link text-[#9B8FFF] text-sm" />
                      <span className="text-[12px] font-semibold text-[#1A1535]">{r}</span>
                      <i className="ti ti-external-link text-[#8E84A8] text-xs ml-auto" />
                    </a>
                  ))}
                </div>
              )},
              { key:'quiz', label:<span className="text-[12px] font-semibold">Quiz</span>, children:(
                <div>
                  <div className="bg-[#FFF0F6] rounded-2xl p-4 mb-3">
                    <div className="text-[12px] font-bold text-[#1A1535] mb-3">Q1. What is the correct way to update state in React?</div>
                    {['Directly mutate state variable','Call setState() / state setter','Use document.getElementById','Reload the page'].map((opt,i) => (
                      <div key={i} onClick={() => i===1 && message.success('✅ Correct!')}
                        className="flex items-center gap-2.5 py-2 px-3 rounded-xl mb-1.5 cursor-pointer hover:bg-white transition-colors">
                        <span className="w-5 h-5 rounded-full border-2 border-[#EDE8FF] flex items-center justify-center text-[9px] font-bold text-[#8E84A8]">{String.fromCharCode(65+i)}</span>
                        <span className="text-[12px] text-[#1A1535]">{opt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )},
            ]} />

            {/* Nav buttons */}
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[#EDE8FF]">
              <button onClick={() => goTo(-1)} disabled={activeLesson.id===1}
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl border border-[#EDE8FF] text-[12px] font-semibold text-[#1A1535] cursor-pointer hover:bg-[#FAF8FF] disabled:opacity-40 transition-all"
                style={{ background:'#fff', fontFamily:'inherit' }}>
                <i className="ti ti-arrow-left text-sm" /> Prev
              </button>
              <div className="flex-1 text-center text-[11px] text-[#8E84A8] font-semibold">{activeLesson.id} / {lessons.length}</div>
              <button onClick={() => { goTo(1); message.success('Lesson complete! +50 XP 🎉'); }}
                disabled={activeLesson.id===lessons.length}
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-[12px] font-bold text-white border-0 cursor-pointer hover:opacity-90 disabled:opacity-40 transition-all"
                style={{ background:'#FF6FA3', fontFamily:'inherit', boxShadow:'0 4px 14px rgba(255,111,163,0.3)' }}>
                Next <i className="ti ti-arrow-right text-sm" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}