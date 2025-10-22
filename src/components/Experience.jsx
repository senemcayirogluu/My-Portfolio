import React from 'react'
import { useI18nData } from "../i18n/i18n";

function Experience() {
    const { experiences } = useI18nData();

    return (
        <>
            <h1 className='text-[#bfbd2d] text-center mt-40 font-bold'>{experiences.length > 0 ? (experiences[0].subtitle.includes("Internship") ? "Experiences" : "Deneyimler") : ""}</h1>
            <div className='m-10 grid grid-cols-1 md:grid-cols-2 gap-20 justify-items-center'>
                 <div class="absolute w-[700px] h-[700px] bg-gradient-to-tr from-[#cd0c0c] via-[#f8f660] to-[#bfbd2d] rounded-full blur-[200px] opacity-30"></div>
                {experiences.map((experience) => (
                    <div className='max-w-xl text-[#f8f660] text-lg font-medium font-serif transition-transform duration-300 hover:scale-105 relative overflow-hidden border-hidden rounded-3xl p-5 shadow-xl shadow-[#f8f660] hover:shadow-[#cd0c0c]' key={experience.id}>
                        <h2 className='text-2xl font-bold mb-5 text-[#081836]'>{experience.title} - {experience.location}</h2>
                        <p className='mb-3 text-[#081836]'>{experience.subtitle}, {experience.date}</p>
                        <p className='mb-3 text-[#081836]'>{experience.description}</p>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Experience