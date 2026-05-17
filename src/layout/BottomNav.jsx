import { NavLink } from 'react-router-dom';

const items = [
  { path:'/',               icon:'ti-home',       label:'Home'    },
  { path:'/explore-skills', icon:'ti-books',      label:'Explore' },
  { path:'/gap-analyser',   icon:'ti-chart-dots-3',label:'Gap'   },
  { path:'/job-matches',    icon:'ti-briefcase',  label:'Jobs'    },
  { path:'/profile',        icon:'ti-user',       label:'Profile' },
];

export default function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-[68px] bg-white/95 backdrop-blur-md border-t border-[#EDE8FF] flex justify-around items-center z-50 px-2">
      {items.map((item) => (
        <NavLink key={item.path} to={item.path} end={item.path === '/'}
          className={({ isActive }) => `
            relative flex flex-col items-center justify-center gap-0.5
            min-w-[58px] py-2 px-3 rounded-2xl transition-all duration-200
            ${isActive ? 'text-[#FF6FA3]' : 'text-[#8E84A8] hover:text-[#9B8FFF]'}
          `}
        >
          {({ isActive }) => (
            <>
              <i className={`${item.icon} text-[20px]`} />
              <span className="text-[10px] font-semibold">{item.label}</span>
              {isActive && <span className="absolute -bottom-1 w-1 h-1 rounded-full bg-[#FF6FA3]" />}
            </>
          )}
        </NavLink>
      ))}
    </div>
  );
}