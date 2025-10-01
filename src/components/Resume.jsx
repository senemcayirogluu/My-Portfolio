import React from 'react'
import { resume } from '../../public/constants/data'

function Resume() {
    return (
        <>
            <h1 className='text-[#bfbd2d] text-center mt-40 font-bold'>Özgeçmiş</h1>
            <div className='m-10 text-center text-[#081836] text-lg font-medium font-serif mb-30'>
                {resume.map((item) => (
                    <p key={item.id}>{item.description}</p>
                ))}
                <p className='mt-5 font-bold'>Daha fazla bilgi için iletişime geçebilirsiniz.</p>
            </div>
        </>
    )
}

export default Resume