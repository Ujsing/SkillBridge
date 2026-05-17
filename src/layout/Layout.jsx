// import { Outlet } from "react-router-dom";
// import Sidebar from "./Sidebar";
// import Topbar from "./Topbar";
// import BottomNav from "./BottomNav";
// import { useState } from "react";

// export default function Layout() {
//   const [sidebaropen, setsidebaropen] = useState(false);

//   return (
//     <div className=" headd h-screen bg-[#FAF8FF] flex">

//       {/* Desktop Sidebar */}
//       <div className="hidden lg:block">
//         <Sidebar />
//       </div>

//       {/* Mobile Sidebar */}
//       {sidebaropen && (
//         <>
//           <div
//             className="fixed inset-0 bg-black/40 z-40 lg:hidden"
//             onClick={() => setsidebaropen(false)}
//           />

//           <div className="fixed left-0 top-0 z-50 lg:hidden">
//             <Sidebar mobile />
//           </div>
//         </>
//       )}

//       {/* Right Section */}
//       <div className="flex-1 flex flex-col overflow-hidden">

//         {/* Topbar */}
//         <Topbar setSidebarOpen={setsidebaropen} />

//         {/* Main Content */}
//         <main className="
//           flex-1
//           overflow-y-auto
//           scrollbar-hide
//           p-4 md:p-6
//           pb-24 lg:pb-6
//         ">
//           <Outlet />
//         </main>

//       </div>

//       {/* Mobile Bottom Nav */}
//       <div className="lg:hidden">
//         <BottomNav />
//       </div>

//     </div>
//   );
// }

import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import BottomNav from './BottomNav';

const pageMeta = {
  '/':               { title:'Dashboard',     subtitle:'Welcome back, Priya 👋' },
  '/gap-analyser':   { title:'Gap Analyzer',  subtitle:'See how your skills match your target role' },
  '/explore-skills': { title:'Explore Skills',subtitle:'230+ courses across 12 tracks' },
  '/job-matches':    { title:'Job Matches',   subtitle:'Jobs that match your skill profile' },
  '/mentors':        { title:'Mentors',       subtitle:'Book 1-on-1 sessions with industry experts' },
  '/certificates':   { title:'Certificates',  subtitle:'Your earned certificates' },
  '/leader-board':   { title:'Leaderboard',   subtitle:'Top learners this week' },
  '/profile':        { title:'My Profile',    subtitle:'Manage your account' },
  '/settings':       { title:'Settings',      subtitle:'Customize your experience' },
  '/pricing':        { title:'Plans & Pricing',subtitle:'Choose the right plan for you' },
};

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();
  const meta = pageMeta[pathname] || { title: 'SkillBridge', subtitle: '' };

  return (
    <div className="h-screen bg-[#FAF8FF] flex overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex flex-shrink-0 h-full">
        <Sidebar />
      </div>

      {/* Mobile Sidebar overlay */}
      {sidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
          <div className="fixed left-0 top-0 bottom-0 z-50 lg:hidden animate-fade-in">
            <Sidebar mobile />
          </div>
        </>
      )}

      {/* Right section */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar setSidebarOpen={setSidebarOpen} pageTitle={meta.title} pageSubtitle={meta.subtitle} />
        <main className="flex-1 overflow-y-auto scrollbar-hide p-4 md:p-6 pb-24 lg:pb-6">
          <div className="max-full animate-fade-up">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="lg:hidden"><BottomNav /></div>
    </div>
  );
}