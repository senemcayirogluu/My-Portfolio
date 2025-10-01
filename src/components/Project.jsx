import React from 'react'
import { projects } from '../../public/constants/data'

function Project() {
  return (
    <>
      <h1 className='text-[#bfbd2d] text-center mt-40 font-bold'>Projeler</h1>
      <div className='m-10 grid grid-cols-1 md:grid-cols-2 gap-20 text-[#081836] text-lg font-medium font-serif'>
        {projects.map((project, id) => (
          <li key={id}>
            <h5 className='font-bold'>{project.title}</h5>
            <p>{project.description}</p>
            <a target='_blank' href={project.link}><p className='underline hover:text-[#bfbd2d] text-[#081836] cursor-pointer'>{project.linkBtn}</p></a>
          </li>
        ))}
        <>
          <a target='_blank' href='https://github.com/senemcayirogluu'><p className='hover:underline hover:text-[#bfbd2d] text-[#081836] cursor-pointer'>Daha fazlasına buraya tıklayarak Github üzerinden ulaşın!</p></a>
        </>
      </div>
    </>
  )
}

export default Project