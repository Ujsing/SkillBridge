import { useState } from 'react';
import { Select, message } from 'antd';
import { useApp } from '../../config/AppContext';

const SECTIONS = ['Account','Notifications','Appearance','Privacy','Danger Zone'];

const Toggle = ({ on, onToggle }) => (
  <div className={`toggle ${on ? 'on' : 'off'}`} onClick={onToggle} role="switch" aria-checked={on}>
    <div className="toggle-thumb" />
  </div>
);

const themes = [
  { id:'light',  name:'Light',  bg:'#FAF8FF', accent:'#FF6FA3', panel:'#FFFFFF' },
  { id:'dark',   name:'Dark',   bg:'#1A1535', accent:'#FF6FA3', panel:'#2D2756' },
  { id:'cherry', name:'Cherry', bg:'#FFF0F6', accent:'#FF4D94', panel:'#FFFFFF' },
];

export default function SettingsPage() {
  const { user, setUser, language, setLanguage, notifications, setNotifications, theme, setTheme } = useApp();
  const [section, setSection] = useState('Account');

  const Row = ({ icon, iconColor, iconBg, label, desc, right }) => (
    <div className="flex items-center gap-3 py-3 border-b border-[#EDE8FF] last:border-0">
      {icon && (
        <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background:iconBg }}>
          <i className={`${icon} text-sm`} style={{ color:iconColor }} />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="text-[12px] font-bold text-[#1A1535]">{label}</div>
        {desc && <div className="text-[10px] text-[#8E84A8]">{desc}</div>}
      </div>
      <div className="flex-shrink-0">{right}</div>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row gap-5 max-w-3xl">

      {/* Left panel - sections */}
      <div className="lg:w-40 flex-shrink-0">
        <div className="bg-white border border-[#EDE8FF] rounded-3xl overflow-hidden">
          {SECTIONS.map(s => (
            <button key={s} onClick={() => setSection(s)}
              className="w-full flex items-center gap-2 px-4 py-3 text-left border-0 cursor-pointer transition-all border-b border-[#EDE8FF] last:border-0 text-[12px] font-semibold"
              style={{
                background: section === s ? '#FFF0F6' : 'transparent',
                color: section === s ? '#FF6FA3' : s === 'Danger Zone' ? '#E05252' : '#8E84A8',
                fontFamily:'inherit',
              }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Right panel - content */}
      <div className="flex-1 bg-white border border-[#EDE8FF] rounded-3xl p-6">

        {section === 'Account' && (
          <>
            <h3 className="text-[15px] font-black text-[#1A1535] mb-5" style={{ fontFamily:"'Sora',sans-serif" }}>Account Settings</h3>
            {/* Avatar */}
            <div className="flex items-center gap-4 mb-5 pb-5 border-b border-[#EDE8FF]">
              <div className="w-16 h-16 rounded-3xl bg-[#FFD6E8] flex items-center justify-center text-[#FF6FA3] font-black text-xl">{user.initials}</div>
              <div>
                <div className="text-[13px] font-bold text-[#1A1535]">{user.name}</div>
                <div className="text-[11px] text-[#8E84A8] mb-2">Level {user.level} · {user.plan} Plan</div>
                <button className="text-[10px] font-bold text-[#9B8FFF] border border-[#D5CFFF] px-3 py-1 rounded-xl cursor-pointer hover:bg-[#F2F0FF] transition-colors"
                  style={{ background:'#fff', fontFamily:'inherit' }}>Change Photo</button>
              </div>
            </div>
            <Row icon="ti-user" iconColor="#FF6FA3" iconBg="#FFF0F6" label="Full Name" desc={user.name}
              right={<button className="text-[10px] font-bold text-[#9B8FFF] cursor-pointer border-0 bg-transparent hover:underline" style={{ fontFamily:'inherit' }}>Edit</button>} />
            <Row icon="ti-phone" iconColor="#9B8FFF" iconBg="#F2F0FF" label="Mobile" desc={`+91 ${user.phone}`}
              right={<button className="text-[10px] font-bold text-[#9B8FFF] cursor-pointer border-0 bg-transparent hover:underline" style={{ fontFamily:'inherit' }}>Change</button>} />
            <Row icon="ti-map-pin" iconColor="#00C9A7" iconBg="#E3FBF7" label="City" desc={user.city}
              right={<button className="text-[10px] font-bold text-[#9B8FFF] cursor-pointer border-0 bg-transparent hover:underline" style={{ fontFamily:'inherit' }}>Edit</button>} />
            <Row icon="ti-school" iconColor="#FFB347" iconBg="#FFF5E0" label="Degree" desc={user.degree}
              right={<button className="text-[10px] font-bold text-[#9B8FFF] cursor-pointer border-0 bg-transparent hover:underline" style={{ fontFamily:'inherit' }}>Edit</button>} />
            <Row icon="ti-language" iconColor="#9B8FFF" iconBg="#F2F0FF" label="Language"
              right={
                <Select value={language} onChange={v => { setLanguage(v); message.success('Language updated!'); }} size="small"
                  options={['English','हिन्दी','தமிழ்','తెలుగు'].map(l=>({value:l,label:l}))} style={{ width:100 }} />
              } />
          </>
        )}

        {section === 'Notifications' && (
          <>
            <h3 className="text-[15px] font-black text-[#1A1535] mb-5" style={{ fontFamily:"'Sora',sans-serif" }}>Notifications</h3>
            <Row icon="ti-flame" iconColor="#FFB347" iconBg="#FFF5E0" label="Streak Reminders" desc="Daily reminder to maintain your streak"
              right={<Toggle on={notifications.streak} onToggle={() => setNotifications(n=>({...n,streak:!n.streak}))} />} />
            <Row icon="ti-briefcase" iconColor="#9B8FFF" iconBg="#F2F0FF" label="Job Matches" desc="New jobs matching your profile"
              right={<Toggle on={notifications.jobs} onToggle={() => setNotifications(n=>({...n,jobs:!n.jobs}))} />} />
            <Row icon="ti-books" iconColor="#00C9A7" iconBg="#E3FBF7" label="Course Updates" desc="New lessons and course announcements"
              right={<Toggle on={notifications.courses} onToggle={() => setNotifications(n=>({...n,courses:!n.courses}))} />} />
            <Row icon="ti-mail" iconColor="#FF6FA3" iconBg="#FFF0F6" label="Email Digest" desc="Weekly learning summary"
              right={<Toggle on={true} onToggle={() => message.info('Coming soon')} />} />
          </>
        )}

        {section === 'Appearance' && (
          <>
            <h3 className="text-[15px] font-black text-[#1A1535] mb-5" style={{ fontFamily:"'Sora',sans-serif" }}>Appearance</h3>
            <div className="mb-5">
              <div className="text-[11px] font-bold text-[#8E84A8] uppercase tracking-wider mb-3">Theme</div>
              <div className="grid grid-cols-3 gap-3">
                {themes.map(t => (
                  <button key={t.id} onClick={() => { setTheme(t.id); message.success(`${t.name} theme applied!`); }}
                    className="p-0 rounded-2xl overflow-hidden border-2 cursor-pointer transition-all hover:scale-105"
                    style={{ borderColor: theme === t.id ? '#FF6FA3' : '#EDE8FF', fontFamily:'inherit' }}>
                    {/* Theme preview */}
                    <div className="h-16 relative" style={{ background:t.bg }}>
                      <div className="absolute left-2 top-2 bottom-2 w-6 rounded-xl" style={{ background:t.panel }} />
                      <div className="absolute right-2 top-2 left-10 bottom-6 rounded-xl" style={{ background:t.panel }} />
                      <div className="absolute right-2 bottom-2 left-10 h-3 rounded-lg" style={{ background:t.accent }} />
                    </div>
                    <div className="py-1.5 text-center text-[10px] font-bold bg-white" style={{ color: theme===t.id?'#FF6FA3':'#8E84A8' }}>
                      {t.name} {theme===t.id && '✓'}
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <Row icon="ti-text-size" iconColor="#9B8FFF" iconBg="#F2F0FF" label="Font Size" desc="Default"
              right={<Select defaultValue="Default" size="small" options={['Small','Default','Large'].map(v=>({value:v,label:v}))} style={{ width:90 }} />} />
          </>
        )}

        {section === 'Privacy' && (
          <>
            <h3 className="text-[15px] font-black text-[#1A1535] mb-5" style={{ fontFamily:"'Sora',sans-serif" }}>Privacy</h3>
            <Row icon="ti-eye" iconColor="#9B8FFF" iconBg="#F2F0FF" label="Profile Visibility" desc="Visible to employers"
              right={<Toggle on={true} onToggle={() => {}} />} />
            <Row icon="ti-chart-bar" iconColor="#00C9A7" iconBg="#E3FBF7" label="Show on Leaderboard" desc="Your rank is visible to others"
              right={<Toggle on={true} onToggle={() => {}} />} />
            <Row icon="ti-certificate" iconColor="#FF6FA3" iconBg="#FFF0F6" label="Public Certificates" desc="Anyone can verify your certs"
              right={<Toggle on={true} onToggle={() => {}} />} />
            <Row icon="ti-download" iconColor="#FFB347" iconBg="#FFF5E0" label="Download My Data"
              right={<button className="text-[10px] font-bold text-[#9B8FFF] border border-[#D5CFFF] px-3 py-1 rounded-xl cursor-pointer hover:bg-[#F2F0FF]" style={{ background:'#fff', fontFamily:'inherit' }}>Download</button>} />
          </>
        )}

        {section === 'Danger Zone' && (
          <>
            <h3 className="text-[15px] font-black text-[#E05252] mb-5" style={{ fontFamily:"'Sora',sans-serif" }}>Danger Zone</h3>
            <div className="flex flex-col gap-3">
              {[{l:'Log out of all devices',d:'Terminates all active sessions',btn:'Log Out All',c:'#FFB347'},{l:'Delete Account',d:'Permanently deletes all your data. This cannot be undone.',btn:'Delete Account',c:'#E05252'}].map(item=>(
                <div key={item.l} className="p-4 rounded-2xl border border-red-100 bg-red-50 flex items-start gap-3">
                  <div className="flex-1">
                    <div className="text-[12px] font-bold text-[#1A1535]">{item.l}</div>
                    <div className="text-[10px] text-[#8E84A8] mt-0.5">{item.d}</div>
                  </div>
                  <button onClick={() => message.warning(`${item.btn} — are you sure? (demo only)`)}
                    className="flex-shrink-0 px-3 py-1.5 rounded-xl text-[11px] font-bold border-0 cursor-pointer hover:opacity-80"
                    style={{ background:item.c, color:'#fff', fontFamily:'inherit' }}>{item.btn}</button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}