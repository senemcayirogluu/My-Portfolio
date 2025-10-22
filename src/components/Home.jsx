import React, { useEffect, useState } from 'react'
import { useI18nData } from "../i18n/i18n";

function Home() {
    const { vision, aboutMe, softSkills } = useI18nData();

    return (
        <>
            <div className='flex flex-col sm:flex-row items-start m-35 max-w-7xl mx-auto gap-10 p-8'>

                <img src={vision.icon} alt="web icon" className='absolute w-80 h-80 object-cover opacity-15 -z-10 pt-6 right-20 sm:right-35' />

                <div className='sm:mr-15'>
                    <img
                        src={vision.image}
                        alt={vision.alt}
                        className='w-50 h-50 rounded-full object-cover'
                    />
                </div>

                <div className='flex flex-col justify-center mt-5'>
                    <h1 className='text-[#bfbd2d] text-2xl font-bold mb-5'>{vision.title}</h1>
                    <p className='max-w-md text-[#081836] text-lg'>
                        {vision.description}
                    </p>

                    <a href="#footer" className='border-2 rounded-tr-xl p-3 bg-gradient-to-r from-[#cd0c0c] to-[#bfbd2d] hover:text-white self-start mt-15'>{vision.button}</a>
                </div>

            </div>

            <div className='bg-gray-500 w-full flex flex-col items-center text-center rounded-l p-10' id='aboutMe'>
                <h1 className='bg-gradient-to-r from-[#cd0c0c] to-[#f8f660] bg-clip-text text-transparent transition-all duration-150 hover hover:text-[#bfbd2d] text-2xl text-center font-bold mt-2 mb-3'>{aboutMe.title}</h1>
                <p className='max-w-md text-[#eeeeee] mt-5 text-lg'>{aboutMe.description}</p>
            </div>

            <div className='w-full flex flex-col p-10'>
                <h1 className='text-[#bfbd2d] text-2xl text-center font-bold p-10 mb-20'>{softSkills.length > 0 ? (softSkills[0].name.includes("Teamwork") ? "Soft Skills" : "Kişisel Özellikler") : ""}</h1>
                <div className="relative flex flex-wrap justify-center items-center gap-15 mb-30 animate-bounce hover:animate-none">
                    {softSkills.map((skill, index) => (
                        <div key={skill.id} className='relative flex flex-col items-center'>
                            <div className="w-5 h-5 bg-[#f8f660] border-2 border-[#cd0c0c] rounded-full"></div>
                            <p className="text-[#081836] mt-2 text-md font-medium">{skill.name}</p>
                            {index !== softSkills.length - 1 && (
                                <div className="absolute top-2 left-full w-10 h-[2px] bg-gradient-to-r from-[#cd0c0c] to-[#f8f660]"></div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

        </>
    )
}

export default Home
