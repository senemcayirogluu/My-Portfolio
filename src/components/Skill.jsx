import React from 'react'
import { useI18nData } from "../i18n/i18n";

function Skill() {
  const { skills, skillsDescription } = useI18nData();

  const colorMap = {
    blue: 'bg-blue-500',
    neutral: 'bg-neutral-500',
    amber: 'bg-amber-500',
    emerald: 'bg-emerald-500',
    fuchsia: 'bg-fuchsia-500',
    sky: 'bg-sky-500',
    rose: 'bg-rose-500',
    indigo: 'bg-indigo-500',
    slate: 'bg-slate-500',
    orange: 'bg-orange-500',
  };

  return (
    <>
      <h1 className='text-[#bfbd2d] text-center mt-40 font-bold'>{skillsDescription.description.length > 0 ? (skillsDescription.description.includes("develop") ? "Skills" : "Yetenekler") : ""}</h1>
      <div className='m-10 flex'>
        <div className="w-full max-w-md space-y-4 mt-5 flex-1 text-[#081836]">
          {skills.map((skill) => (
            <div className='mb-5' key={skill.id}>
              <p className="text-sm font-medium">{skill.name}</p>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className={`${colorMap[skill.color]} h-3 rounded-full ${skill.percentage}`}></div>
              </div>
            </div>
          ))}
        </div>

        <div className='mt-10 max-w-md text-[#081836] text-lg flex-1 ml-10 font-medium font-serif'>
          <p>{skillsDescription.description}</p>
        </div>

      </div>
    </>
  )
}

export default Skill

