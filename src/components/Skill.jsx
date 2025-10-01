import React from 'react'
import { skills } from '../constants/data'

function Skill() {
  return (
    <>
      <h1 className='text-[#bfbd2d] text-center mt-40 font-bold'>Yetenekler</h1>
      <div className='m-10 flex'>
        <div className="w-full max-w-md space-y-4 mt-5 flex-1 text-[#081836]">
          {skills.map((skill) => (
            <div className='mb-5' key={skill.id}>
              <p className="text-sm font-medium">{skill.name}</p>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className={`bg-${skill.color}-500 h-3 rounded-full w-[${skill.percentage}%]`}></div>
              </div>
            </div>
          ))}
        </div>

        <div className='mt-10 max-w-md text-[#081836] text-lg flex-1 ml-10 font-medium font-serif'>
          <p>Genel olarak front-end alanında daha deneyimli olup, ağırlıklı olarak React ile proje geliştiriyorum. Bunun yanı sıra, back-end tarafında ASP.NET Core teknolojisiyle kendimi geliştirmeye devam ediyor ve full-stack becerilerimi güçlendirmeyi hedefliyorum. </p>
        </div>

      </div>
    </>
  )
}

export default Skill