import React from 'react'
import { useI18nData } from "../i18n/i18n";

function Education() {
    const { educations } = useI18nData();

    return (
        <>
            <h1 className='text-[#bfbd2d] text-center mt-40 font-bold'>{educations.length > 0 ? (educations[0].title.includes("University") ? "Education Information" : "Eğitim Bilgileri") : ""}</h1>
            <div className='m-20 grid grid-cols-1 md:grid-cols-3 gap-5 justify-items-center mb-30'>
                {educations.map((education, index) => (
                    <>
                        <div className='max-w-xl text-[#081836] text-lg font-medium font-serif border-3 border-[#f8f660] hover:border-[#cd0c0c] rounded-2xl p-5 shadow-md animate-pulse hover:animate-none' key={education.id}>
                            <h2 className='text-2xl font-bold mb-5 text-[#081836]'>{education.title}</h2>
                            <p className='mb-3 text-[#081836]'>{education.subtitle} {education.date}</p>
                            <p>{education.description}</p>
                        </div>
                        {index < educations.length - 1 && (
                                <div key={index} className="w-20 h-[5px] bg-gradient-to-r from-[#cd0c0c] to-[#f8f660] animate-pulse m-20"></div>
                        )} 
                    </>
                ))}
            </div>
        </>
    )
}

export default Education 