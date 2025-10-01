import React from 'react'
import { vision, aboutMe, softSkills } from '../../public/constants/data'

function Home() {
    return (
        <>
            <div className='flex flex-col sm:flex-row items-start m-35'>

                <div className='sm:mr-15'>
                    <img
                        src={vision.image}
                        alt={vision.alt}
                        className='w-50 h-50 rounded-full object-cover'
                    />
                </div>

                <div className='flex flex-col justify-center mt-5'>
                    <h1 className='text-[#bfbd2d] text-2xl font-bold mb-5'>{vision.title}</h1>
                    <p className='max-w-md text-[#081836]'>
                        {vision.description}
                    </p>
                </div>

            </div>

            <div className='bg-gray-500 w-full flex flex-col items-center text-center rounded-l p-10' id='aboutMe'>
                <h1 className='text-[#081836] text-2xl text-center font-bold mt-2'>{aboutMe.title}</h1>
                <p className='max-w-md text-[#eeeeee] m-5'>{aboutMe.description}</p>
            </div>

            <div className='w-full flex flex-col p-10'>
                <h1 className='text-[#bfbd2d] text-2xl text-center font-bold p-10'>Kişisel Özellikler</h1>
                <ul className='list-disc grid grid-cols-3 md:grid-cols-4 gap-20 text-[#081836] m-10 space-y-2'>
                    {softSkills.map((skill) => (
                        <li key={skill.id}>{skill.name}</li>
                    ))}
                </ul>
            </div>

        </>
    )
}

export default Home
