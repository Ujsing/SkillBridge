import { useNavigate } from 'react-router-dom';
import { Progress } from 'antd';
import { useApp } from '../../config/AppContext';
import { courses, achievements, jobs } from '../../services/MockData';
import StatCard from '../../componnets/cards/StatCard';
import ScoreRing from '../../componnets/ui/ScoreRing';
import JobCard from '../../componnets/cards/JobCard';

const enrolled = courses.filter(c => c.enrolled);

export default function DashboardPage() {
  const { user } = useApp();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-5">

      {/* STAT CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-3">
        <StatCard title="Day Streak"   value={`${user.streak}🔥`} icon="ti-flame"       iconBg="#FFF5E0" iconColor="#FFB347" badge="+8%" badgeVariant="mint" />
        <StatCard title="Total XP"     value={user.xp.toLocaleString()} icon="ti-bolt"  iconBg="#F2F0FF" iconColor="#9B8FFF" badge="+12%" badgeVariant="mint" />
        <StatCard title="Certificates" value="2"              icon="ti-certificate" iconBg="#E3FBF7" iconColor="#00C9A7" />
        <StatCard title="Rank"         value={`#${user.rank}`} icon="ti-trophy"     iconBg="#FFF0F6" iconColor="#FF6FA3" badge="↑5" badgeVariant="pink" />
      </div>

      {/* HERO BANNER */}
      <div className="relative rounded-3xl overflow-hidden p-5 md:p-6"
        style={{ background:'linear-gradient(135deg,#FF6FA3 0%,#9B8FFF 100%)' }}>
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/10 -translate-y-10 translate-x-10" />
        <div className="absolute bottom-0 left-32 w-24 h-24 rounded-full bg-white/10 translate-y-8" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="text-white/70 text-[11px] font-semibold mb-1">Your Learning Path</p>
            <h2 className="text-white text-xl font-black leading-tight" style={{ fontFamily:"'Sora',sans-serif" }}>{user.targetRole || 'Frontend Developer'}</h2>
            <p className="text-white/70 text-[12px] mt-1 mb-3">72% matched · 4 gaps remaining</p>
            <div className="flex items-center gap-2">
              <div className="h-2 rounded-full bg-white/30 w-40 md:w-56 overflow-hidden">
                <div className="h-2 rounded-full bg-white" style={{ width:'72%' }} />
              </div>
              <span className="text-white text-[12px] font-bold">72%</span>
            </div>
          </div>
          <button onClick={() => navigate('/gap-analyser')}
            className="flex-shrink-0 bg-white/20 hover:bg-white/30 text-white border-0 rounded-2xl px-5 py-2.5 text-[12px] font-bold cursor-pointer transition-all"
            style={{ fontFamily:'inherit', backdropFilter:'blur(8px)' }}>
            Analyze Gaps →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* CONTINUE LEARNING */}
        <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-black text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>Continue Learning</h3>
            <button onClick={() => navigate('/explore-skills')} className="text-[11px] font-bold text-[#FF6FA3] cursor-pointer border-0 bg-transparent hover:underline" style={{ fontFamily:'inherit' }}>See all →</button>
          </div>
          <div className="flex flex-col gap-3">
            {enrolled.map(course => (
              <div key={course.id} onClick={() => navigate(`/lesson/${course.id}`)}
                className="flex items-center gap-3 p-3 rounded-2xl border border-[#EDE8FF] cursor-pointer hover:bg-[#FAF8FF] transition-colors">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background:course.iconBg }}>
                  <i className={`${course.icon} text-xl`} style={{ color:course.iconColor }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-bold text-[#1A1535] truncate">{course.title}</div>
                  <div className="text-[10px] text-[#8E84A8]">Lesson {Math.ceil(course.progress / 100 * course.lessons)} of {course.lessons}</div>
                  <Progress percent={course.progress} size="small" showInfo={false} strokeColor="#9B8FFF" trailColor="#EDE8FF" style={{ marginTop:4 }} />
                </div>
                <span className="text-[10px] font-bold text-[#9B8FFF] flex-shrink-0">{course.progress}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* GAP ANALYSIS WIDGET */}
        <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-black text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>Gap Analysis</h3>
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#FFF0F6] text-[#FF6FA3]">Updated today</span>
          </div>
          <div className="flex items-center gap-6">
            <ScoreRing percent={72} size={90} strokeWidth={7} color="#FF6FA3" />
            <div>
              <h4 className="text-[16px] font-black text-[#1A1535]">Frontend Developer</h4>
              <p className="text-[12px] text-[#8E84A8] mt-1">4 skills to bridge the gap</p>
              <button onClick={() => navigate('/gap-analyser')}
                className="mt-3 px-4 py-2 rounded-full bg-[#FF6FA3] text-white text-[11px] font-bold border-0 cursor-pointer hover:opacity-90"
                style={{ fontFamily:'inherit' }}>View Details →</button>
            </div>
          </div>
          {/* Mini skill bars */}
          <div className="mt-4 flex flex-col gap-2">
            {[{name:'React.js',p:20,c:'#FF6FA3'},{name:'TypeScript',p:15,c:'#9B8FFF'},{name:'Testing',p:10,c:'#FFB347'}].map(s=>(
              <div key={s.name} className="flex items-center gap-3">
                <span className="text-[10px] font-semibold text-[#8E84A8] w-20 flex-shrink-0">{s.name}</span>
                <div className="flex-1 h-1.5 rounded-full bg-[#EDE8FF] overflow-hidden">
                  <div className="h-1.5 rounded-full" style={{ width:`${s.p}%`, background:s.c }} />
                </div>
                <span className="text-[10px] font-bold" style={{ color:s.c }}>{s.p}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* JOB MATCHES */}
      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[15px] font-black text-[#1A1535]" style={{ fontFamily:"'Sora',sans-serif" }}>Top Job Matches</h3>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#E3FBF7] text-[#00C9A7]">12 new</span>
            <button onClick={() => navigate('/job-matches')} className="text-[11px] font-bold text-[#FF6FA3] cursor-pointer border-0 bg-transparent hover:underline" style={{ fontFamily:'inherit' }}>See all →</button>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {jobs.slice(0,3).map(j => <JobCard key={j.id} job={j} />)}
        </div>
      </div>

      {/* ACHIEVEMENTS */}
      <div>
        <h3 className="text-[15px] font-black text-[#1A1535] mb-3" style={{ fontFamily:"'Sora',sans-serif" }}>Recent Achievements</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {achievements.map((a,i) => (
            <div key={i} className="bg-white border border-[#EDE8FF] rounded-2xl p-3 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background:a.bg }}>
                <i className={`${a.icon} text-base`} style={{ color:a.color }} />
              </div>
              <span className="text-[11px] font-bold text-[#1A1535]">{a.label}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
