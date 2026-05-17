import { Progress } from 'antd';
import { useNavigate } from 'react-router-dom';

const variantMap = {
  pink:   { tag: { bg:'#FFF0F6', color:'#FF6FA3' }, progress: '#FF6FA3', border: '#FFD6E8'  },
  purple: { tag: { bg:'#F2F0FF', color:'#9B8FFF' }, progress: '#9B8FFF', border: '#D5CFFF'  },
  mint:   { tag: { bg:'#E3FBF7', color:'#00C9A7' }, progress: '#00C9A7', border: '#9FE8DC'  },
  amber:  { tag: { bg:'#FFF5E0', color:'#FFB347' }, progress: '#FFB347', border: '#FFDC99'  },
};

export default function SkillCard({ course }) {
  const navigate = useNavigate();
  const v = variantMap[course.levelVariant] || variantMap.pink;
  const isEnrolled = course.enrolled;

  return (
    <div
      onClick={() => navigate(`/lesson/${course.id}`)}
      className="bg-white rounded-2xl p-3 flex flex-col gap-2 cursor-pointer transition-all duration-200
        hover:shadow-[0_4px_16px_rgba(155,143,255,0.14)] hover:-translate-y-0.5"
      style={{ border: `1px solid ${isEnrolled ? v.border : '#EDE8FF'}` }}
    >
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: course.iconBg }}>
          <i className={`${course.icon} text-xl`} style={{ color: course.iconColor }} />
        </div>
        {isEnrolled && (
          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full" style={{ background:'#F2F0FF', color:'#9B8FFF' }}>Enrolled</span>
        )}
        {!isEnrolled && !course.free && (
          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full" style={{ background:'#F2F0FF', color:'#9B8FFF' }}>Pro</span>
        )}
      </div>

      <div>
        <div className="text-[12px] font-bold text-[#1A1535] leading-snug">{course.title}</div>
        <div className="text-[10px] text-[#8E84A8] mt-0.5">{course.lessons} lessons · {course.duration}</div>
      </div>

      {isEnrolled && course.progress > 0 && (
        <div>
          <Progress percent={course.progress} size="small" showInfo={false}
            strokeColor={v.progress} trailColor="#EDE8FF" />
          <div className="flex justify-between mt-0.5">
            <span className="text-[10px] font-semibold" style={{ color: v.progress }}>{course.progress}% done</span>
            <span className="text-[10px] text-[#8E84A8]">⭐ {course.rating}</span>
          </div>
        </div>
      )}

      {!isEnrolled && (
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
            style={{ background: v.tag.bg, color: v.tag.color }}>{course.level}</span>
          <span className="text-[10px] text-[#8E84A8]">⭐ {course.rating}</span>
        </div>
      )}

      {!isEnrolled && (
        <button
          className="w-full text-center py-1.5 rounded-xl text-[11px] font-bold border-0 cursor-pointer transition-colors"
          style={{ background: course.free ? '#FF6FA3' : '#F2F0FF', color: course.free ? '#fff' : '#9B8FFF', fontFamily:'inherit' }}
        >
          {course.free ? 'Enroll Free' : 'Upgrade to Pro'}
        </button>
      )}
    </div>
  );
}