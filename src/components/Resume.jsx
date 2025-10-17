import React from 'react'
import { useI18nData } from "../i18n/i18n";

function Resume() {
    const { resume } = useI18nData();
    
    return (
        <>
            <h1 className='text-[#bfbd2d] text-center mt-40 font-bold'>{resume.length > 0 ? (resume[0].description.includes("School") ? "Resume" : "Özgeçmiş") : ""}</h1>
            <div className='m-10 text-center text-[#081836] text-lg font-medium font-serif mb-30'>
                {resume.map((item) => (
                    <p key={item.id}>{item.description}</p>
                ))}
                <p className='mt-5 font-bold bg-gradient-to-r from-[#cd0c0c] to-[#f8f660] bg-clip-text text-transparent'>{resume.length > 0 ? (resume[0].description.includes("School") ? "You can contact me for more information." : "Daha fazla bilgi için iletişime geçebilirsiniz.") : ""}</p>
            </div>
        </>
    )
}

export default Resume