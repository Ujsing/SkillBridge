import { useNavigate } from 'react-router-dom';
import { Popover, Badge } from 'antd';
import { BarsOutlined } from '@ant-design/icons';
import { useApp } from '../config/AppContext';
import { notifications } from '../services/MockData';

function NotifPanel() {
  return (
    <div className="w-72">
      <div className="font-bold text-[#1A1535] text-[13px] mb-3">Notifications</div>
      <div className="flex flex-col gap-2">
        {notifications.map(n => (
          <div key={n.id} className={`flex items-start gap-2.5 p-2.5 rounded-xl ${n.unread ? 'bg-[#FFF0F6]' : 'bg-[#FAF8FF]'}`}>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: n.iconBg }}>
              <i className={`${n.icon} text-sm`} style={{ color: n.iconColor }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[11px] font-bold text-[#1A1535]">{n.title}</div>
              <div className="text-[10px] text-[#8E84A8] leading-snug">{n.desc}</div>
              <div className="text-[9px] text-[#8E84A8] mt-0.5">{n.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Topbar({ setSidebarOpen, pageTitle = 'Dashboard', pageSubtitle = 'Welcome back 👋' }) {
  const { user } = useApp();
  const navigate = useNavigate();
  const unread = notifications.filter(n => n.unread).length;

  return (
    <header className="h-16 bg-white border-b border-[#EDE8FF] px-4 md:px-6 flex items-center justify-between sticky top-0 z-30 flex-shrink-0">
      <div className="flex items-center gap-4">
        <button onClick={() => setSidebarOpen(true)}
          className="lg:hidden w-9 h-9 rounded-xl border border-[#EDE8FF] flex items-center justify-center cursor-pointer bg-white hover:bg-[#FAF8FF] transition-colors"
          style={{ fontFamily:'inherit' }}>
          <BarsOutlined style={{ fontSize: 16, color: '#8E84A8' }} />
        </button>
        <div>
          <h1 className="text-[16px] font-black text-[#1A1535] leading-tight" style={{ fontFamily:"'Sora',sans-serif" }}>{pageTitle}</h1>
          <p className="text-[11px] text-[#8E84A8] hidden sm:block">{pageSubtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <Popover content={<NotifPanel />} trigger="click" placement="bottomRight">
          <button className="relative w-9 h-9 rounded-xl border border-[#EDE8FF] flex items-center justify-center cursor-pointer bg-white hover:bg-[#FFF0F6] transition-colors"
            style={{ fontFamily:'inherit' }}>
            <Badge count={unread} size="small" color="#FF6FA3" offset={[3,-3]}>
              <i className="ti ti-bell text-[#8E84A8] text-lg" />
            </Badge>
          </button>
        </Popover>

        <button
          onClick={() => navigate('/profile')}
          className="w-9 h-9 rounded-full bg-[#FFD6E8] flex items-center justify-center text-[#FF6FA3] font-black text-[12px] cursor-pointer border-0 hover:bg-[#FFCFE4] transition-colors"
          style={{ fontFamily:'inherit' }}>
          {user.initials}
        </button>
      </div>
    </header>
  );
}