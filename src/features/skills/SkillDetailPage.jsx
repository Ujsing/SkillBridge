import { useNavigate, useParams } from 'react-router-dom';
import { Progress } from 'antd';
import { courses, reactLessons } from '../../services/MockData';

export default function SkillDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === id) || courses[0];
  const lessons = reactLessons; // use as generic lesson list

  const variantMap = {
    pink:   { bar:'#FF6FA3', bg:'#FFF0F6', tag:'text-[#FF6FA3] bg-[#FFF0F6]' },
    purple: { bar:'#9B8FFF', bg:'#F2F0FF', tag:'text-[#9B8FFF] bg-[#F2F0FF]' },
    mint:   { bar:'#00C9A7', bg:'#E3FBF7', tag:'text-[#00C9A7] bg-[#E3FBF7]' },
    amber:  { bar:'#FFB347', bg:'#FFF5E0', tag:'text-[#FFB347] bg-[#FFF5E0]' },
  };
  const v = variantMap[course.levelVariant] || variantMap.pink;

  return (
    <div className="flex flex-col gap-5 max-w-2xl">
      {/* Back */}
      <button onClick={() => navigate('/explore-skills')}
        className="flex items-center gap-1.5 text-[#8E84A8] hover:text-[#1A1535] cursor-pointer border-0 bg-transparent w-fit"
        style={{ fontFamily:'inherit' }}>
        <i className="ti ti-arrow-left text-lg" /><span className="text-[12px] font-semibold">Back to Courses</span>
      </button>

      {/* Hero */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background:course.iconBg }}>
            <i className={`${course.icon} text-3xl`} style={{ color:course.iconColor }} />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-[20px] font-black text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>{course.title}</h1>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${v.tag}`}>{course.level}</span>
              <span className="text-[11px] text-[#8E84A8]"><i className="ti ti-books text-xs mr-1" />{course.lessons} lessons</span>
              <span className="text-[11px] text-[#8E84A8]"><i className="ti ti-clock text-xs mr-1" />{course.duration}</span>
              <span className="text-[11px] text-[#8E84A8]"><i className="ti ti-star-filled text-[#FFB347] text-xs mr-1" />{course.rating}</span>
            </div>
            {course.enrolled && course.progress > 0 && (
              <div className="mt-3">
                <Progress percent={course.progress} size="small" showInfo={false}
                  strokeColor={v.bar} trailColor="#EDE8FF" />
                <div className="text-[10px] font-semibold mt-1" style={{ color:v.bar }}>{course.progress}% complete</div>
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="flex gap-3 mt-5">
          <button onClick={() => navigate(`/lesson/${course.id}`)}
            className="flex-1 py-3 rounded-2xl text-[13px] font-bold text-white border-0 cursor-pointer hover:opacity-90 transition-all"
            style={{ background:'#FF6FA3', fontFamily:'inherit', boxShadow:'0 4px 14px rgba(255,111,163,0.3)' }}>
            {course.enrolled ? 'Continue Learning →' : course.free ? 'Start Free →' : 'Upgrade to Pro'}
          </button>
          <button onClick={() => navigate(`/quiz/${course.id}`)}
            className="px-5 py-3 rounded-2xl text-[13px] font-bold border border-[#D5CFFF] cursor-pointer hover:bg-[#F2F0FF] transition-colors"
            style={{ background:'#fff', color:'#9B8FFF', fontFamily:'inherit' }}>
            Take Quiz
          </button>
        </div>
      </div>

      {/* About */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-6">
        <h3 className="text-[14px] font-black text-[#1A1535] mb-3" style={{ fontFamily:"'Sora',sans-serif" }}>About this Course</h3>
        <p className="text-[12px] text-[#1A1535] leading-relaxed">
          Master <strong>{course.title}</strong> with hands-on projects, quizzes, and a verified certificate. 
          This course is designed for {course.level.toLowerCase()} learners and covers real-world use cases 
          used at top product companies across India.
        </p>
        <div className="grid grid-cols-2 gap-3 mt-4">
          {[{i:'ti-certificate',l:'Verified Certificate',c:'#00C9A7',bg:'#E3FBF7'},{i:'ti-device-mobile',l:'Mobile Friendly',c:'#9B8FFF',bg:'#F2F0FF'},{i:'ti-clock',l:'Self-paced',c:'#FFB347',bg:'#FFF5E0'},{i:'ti-headset',l:'Community Support',c:'#FF6FA3',bg:'#FFF0F6'}].map(item=>(
            <div key={item.l} className="flex items-center gap-2.5 p-3 rounded-xl" style={{ background:item.bg }}>
              <i className={`${item.i} text-sm flex-shrink-0`} style={{ color:item.c }} />
              <span className="text-[11px] font-semibold text-[#1A1535]">{item.l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Lesson list */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-6">
        <h3 className="text-[14px] font-black text-[#1A1535] mb-4" style={{ fontFamily:"'Sora',sans-serif" }}>
          Course Content <span className="text-[#8E84A8] font-semibold text-[12px]">({lessons.length} lessons)</span>
        </h3>
        <div className="flex flex-col gap-1">
          {lessons.map((l) => (
            <div key={l.id}
              onClick={() => navigate(`/lesson/${course.id}`)}
              className="flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer hover:bg-[#FAF8FF] transition-colors border-l-2"
              style={{ borderLeftColor: l.completed ? '#00C9A7' : l.active ? '#FF6FA3' : 'transparent' }}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-black
                ${l.completed ? 'bg-[#00C9A7] text-white' : l.active ? 'bg-[#FF6FA3] text-white' : 'bg-[#EDE8FF] text-[#8E84A8]'}`}>
                {l.completed ? <i className="ti ti-check" style={{ fontSize:10 }} /> : l.id}
              </div>
              <span className={`flex-1 text-[12px] font-semibold ${l.completed ? 'text-[#8E84A8] line-through' : l.active ? 'text-[#FF6FA3]' : 'text-[#1A1535]'}`}>
                {l.title}
              </span>
              <span className="text-[10px] text-[#8E84A8]">{l.duration}</span>
              {l.completed && <i className="ti ti-circle-check text-[#00C9A7] text-sm" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}