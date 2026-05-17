import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../config/AppContext';

const navMain = [
  { path:'/',              icon:'ti-home',          label:'Dashboard'     },
  { path:'/gap-analyser',  icon:'ti-chart-dots-3',  label:'Gap Analyzer'  },
  { path:'/explore-skills',icon:'ti-books',          label:'Explore Skills'},
  { path:'/job-matches',   icon:'ti-briefcase',      label:'Job Matches'   },
];
const navGrow = [
  { path:'/mentors',       icon:'ti-users',          label:'Mentors'       },
  { path:'/certificates',  icon:'ti-certificate',    label:'Certificates'  },
  { path:'/leader-board',  icon:'ti-trophy',         label:'Leaderboard',  soon:true },
];

function Item({ item }) {
  return (
    <NavLink
      to={item.path}
      end={item.path === '/'}
      className={({ isActive }) => `
        group flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-150
        ${isActive ? 'bg-[#FFF0F6] text-[#FF6FA3]' : 'text-[#8E84A8] hover:bg-[#F8F6FF] hover:text-[#9B8FFF]'}
        ${item.soon ? 'opacity-50 pointer-events-none' : ''}
      `}
    >
      <i className={`${item.icon} text-[16px] flex-shrink-0`} />
      <span className="flex-1">{item.label}</span>
      {item.soon && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#EDE8FF] text-[#8E84A8]">Soon</span>}
    </NavLink>
  );
}

export default function Sidebar({ mobile = false }) {
  const { user } = useApp();
  const navigate = useNavigate();

  return (
    <aside className={`flex flex-col h-full bg-white border-r border-[#EDE8FF]
      ${mobile ? 'w-[240px] h-screen' : 'w-[220px]'}`}>
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-[#F0EDF8] flex-shrink-0">
        <div className="w-9 h-9 rounded-2xl bg-[#FF6FA3] flex items-center justify-center text-white shadow-sm flex-shrink-0">
          <i className="ti ti-bolt text-lg" />
        </div>
        <h1 className="ml-3 font-black text-[20px] leading-none tracking-tight" style={{ fontFamily:"'Sora', sans-serif" }}>
          <span className="text-[#1A1535]">Skill</span><span className="text-[#FF6FA3]">Bridge</span>
        </h1>
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-3 py-4 flex flex-col gap-6">
        <div>
          <p className="text-[10px] font-bold tracking-[0.12em] text-[#8E84A8] mb-2 px-3 uppercase">Main</p>
          <div className="space-y-0.5">{navMain.map(i => <Item key={i.path} item={i} />)}</div>
        </div>
        <div>
          <p className="text-[10px] font-bold tracking-[0.12em] text-[#8E84A8] mb-2 px-3 uppercase">Grow</p>
          <div className="space-y-0.5">{navGrow.map(i => <Item key={i.path} item={i} />)}</div>
        </div>
      </div>

      {/* User */}
      <div className="border-t border-[#F0EDF8] p-3 flex-shrink-0">
        <div
          onClick={() => navigate('/profile')}
          className="flex items-center gap-3 p-2 rounded-2xl hover:bg-[#FAF8FF] cursor-pointer transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-[#FFD6E8] flex items-center justify-center text-[#FF6FA3] font-black text-[13px] flex-shrink-0">
            {user.initials}
          </div>
          <div className="min-w-0">
            <div className="text-[13px] font-bold text-[#1A1535] truncate">{user.name}</div>
            <div className="text-[11px] text-[#8E84A8]">Level {user.level} · {user.xp.toLocaleString()} XP</div>
          </div>
          <i className="ti ti-settings text-[#8E84A8] text-sm ml-auto flex-shrink-0" onClick={(e) => { e.stopPropagation(); navigate('/settings'); }} />
        </div>
      </div>
    </aside>
  );
}




