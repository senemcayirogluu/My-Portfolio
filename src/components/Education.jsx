import React from 'react'
import { educations } from '../../public/constants/data'

function Education() {
    return (
        <>
            <h1 className='text-[#bfbd2d] text-center mt-40 font-bold'>Eğitim</h1>
            <div className='m-10 grid grid-cols-1 md:grid-cols-2 gap-20 justify-items-center mb-30'>{educations.map((education) => (
                <div className='max-w-xl text-[#081836] text-lg font-medium font-serif' key={education.id}>
                    <h2 className='text-2xl font-bold mb-5 text-[#081836]'>{education.title}</h2>
                    <p className='mb-3 text-[#081836]'>{education.subtitle} {education.date}</p>
                    <p>{education.description}</p>
                </div>
            ))}
            </div>
        </>
    )
}

export default Education