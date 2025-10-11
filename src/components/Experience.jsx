import React from 'react'
import { useI18nData } from "../i18n/i18n";

function Experience() {
    const { experiences } = useI18nData();

    return (
        <>
            <h1 className='text-[#bfbd2d] text-center mt-40 font-bold'>{experiences.length > 0 ? (experiences[0].subtitle.includes("Internship") ? "Experiences" : "Deneyimler") : ""}</h1>
            <div className='m-10 grid grid-cols-1 md:grid-cols-2 gap-20 justify-items-center'>
                {experiences.map((experience) => (
                    <div className='max-w-xl text-[#081836] text-lg font-medium font-serif' key={experience.id}>
                        <h2 className='text-2xl font-bold mb-5 text-[#081836]'>{experience.title} - {experience.location}</h2>
                        <p className='mb-3 text-[#081836]'>{experience.subtitle}, {experience.date}</p>
                        <p>{experience.description}</p>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Experience