import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const skillAreas = [
  { id:'html',   label:'HTML & CSS',          icon:'ti-brand-html5'  },
  { id:'js',     label:'JavaScript',           icon:'ti-brand-javascript' },
  { id:'react',  label:'React / Vue / Angular',icon:'ti-brand-react'  },
  { id:'node',   label:'Node.js / Backend',    icon:'ti-brand-nodejs' },
  { id:'python', label:'Python',               icon:'ti-brand-python' },
  { id:'sql',    label:'SQL / Databases',      icon:'ti-database'     },
  { id:'git',    label:'Git / Version Control',icon:'ti-brand-git'    },
  { id:'design', label:'UI/UX / Figma',        icon:'ti-palette'      },
  { id:'cloud',  label:'Cloud / DevOps',       icon:'ti-cloud'        },
  { id:'ml',     label:'ML / AI basics',       icon:'ti-cpu'          },
];

const levels = ['Beginner','Familiar','Intermediate','Advanced'];

export default function GapStep2Page() {
  const navigate = useNavigate();
  const [ratings, setRatings] = useState({});

  const setRating = (id, level) => setRatings(r => ({ ...r, [id]: level }));
  const filledCount = Object.keys(ratings).length;

  return (
    <div className="max-w-xl mx-auto flex flex-col gap-5">
      <div>
        <div className="flex gap-1.5 mb-2">
          <div className="flex-1 h-1.5 rounded-full bg-[#FF6FA3]" />
          <div className="flex-1 h-1.5 rounded-full bg-[#FF6FA3]" />
          <div className="flex-1 h-1.5 rounded-full bg-[#EDE8FF]" />
        </div>
        <p className="text-[10px] text-[#8E84A8] font-semibold">Step 2 of 3</p>
      </div>

      <div>
        <h2 className="text-[20px] font-black text-[#1A1535] mb-1" style={{ fontFamily:"'Sora',sans-serif" }}>
          Rate your current skills
        </h2>
        <p className="text-[12px] text-[#8E84A8]">Be honest — this helps us create an accurate gap report.</p>
      </div>

      <div className="bg-white border border-[#EDE8FF] rounded-3xl p-4 flex flex-col gap-4">
        {skillAreas.map(skill => (
          <div key={skill.id}>
            <div className="flex items-center gap-2 mb-2">
              <i className={`${skill.icon} text-sm text-[#8E84A8]`} />
              <span className="text-[12px] font-bold text-[#1A1535]">{skill.label}</span>
              {ratings[skill.id] && (
                <span className="ml-auto text-[10px] font-bold text-[#FF6FA3]">{ratings[skill.id]}</span>
              )}
            </div>
            <div className="flex gap-2">
              {levels.map((lvl, i) => (
                <button key={lvl} onClick={() => setRating(skill.id, lvl)}
                  className="flex-1 py-1.5 rounded-lg text-[10px] font-bold border cursor-pointer transition-all"
                  style={{
                    background: ratings[skill.id] === lvl ? '#FF6FA3' : i <= levels.indexOf(ratings[skill.id]) ? '#FFF0F6' : '#FAF8FF',
                    borderColor: ratings[skill.id] === lvl ? '#FF6FA3' : '#EDE8FF',
                    color: ratings[skill.id] === lvl ? '#fff' : '#8E84A8',
                    fontFamily: 'inherit',
                  }}>
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button onClick={() => navigate('/gap-analyser')} disabled={filledCount < 3}
        className="w-full py-3.5 rounded-2xl text-[13px] font-black text-white border-0 cursor-pointer transition-all disabled:opacity-50"
        style={{ background:'#FF6FA3', fontFamily:'inherit', boxShadow:'0 4px 14px rgba(255,111,163,0.3)' }}>
        {filledCount < 3 ? `Rate at least 3 skills (${filledCount}/3)` : `Generate Gap Report →`}
      </button>
    </div>
  );
}