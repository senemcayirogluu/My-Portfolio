import React from 'react'
import { useI18nData } from "../i18n/i18n";

function Project() {
  const { projects } = useI18nData();

  return (
    <>
      <h1 className='text-[#bfbd2d] text-center mt-40 font-bold'>{projects.length > 0 ? (projects[0].description.includes("project") ? "Projects" : "Projeler") : ""}</h1>
      <div className='m-10 grid grid-cols-1 md:grid-cols-2 gap-20 text-[#081836] text-lg font-medium font-serif'>
        <div class="absolute left-0 bottom-0 w-0 h-0 border-b-[90vh] border-b-[#bfbd2d] border-r-[95vw] border-r-transparent opacity-20 -z-10"></div>

        {projects.map((project, id) => (
          <li key={id} className='transition-transform duration-300 hover:scale-105 relative overflow-hidden border-hidden rounded-lg p-6 bg-gradient-to-r from-[#f8f660] to-[#bfbd2d] shadow-lg shadow-gray-400/50 hover:shadow-gray-400/80 hover:border-2 hover:border-[#cd0c0c]'>
            <h5 className='font-bold'>{project.title}</h5>
            <p>{project.description}</p>
            <a target='_blank' href={project.link}><p className='underline hover:text-[#cd0c0c] text-[#081836] cursor-pointer'>{project.linkBtn}</p></a>
          </li>
        ))}
        <>
          <a target='_blank' href='https://github.com/senemcayirogluu'><p className='hover:underline hover:text-[#bfbd2d] bg-gradient-to-r from-[#cd0c0c] to-[#f8f660] bg-clip-text text-transparent cursor-pointer text-2xl font-bold m-10'>{projects.length > 0 ? (projects[0].description.includes("project") ? "Find out more on Github by clicking here!" : "Daha fazlasına buraya tıklayarak Github üzerinden ulaşın!") : ""}</p></a>
        </>
      </div>
    </>
  )
}

export default Project