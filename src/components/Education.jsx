import React from 'react'

function Education() {
    return (
        <>
            <h1 className='text-[#bfbd2d] text-center mt-40 font-bold'>Education</h1>
            <div className='m-10 flex flex-col items-start gap-20'>
                <div className='max-w-xl text-[#081836] text-lg font-medium font-serif'>
                    <h2 className='text-2xl font-bold mb-5'>Tekirdağ Namık Kemal Üniversitesi</h2>
                    <p className='mb-3'>Bilgisayar Mühendisliği, 2021 - 2025</p>
                    <p>Tekirdağ Namık Kemal Üniversitesi Bilgisayar Mühendisliği bölümünden 3,31 ortalama ile mezun oldu.</p>
                </div>

                 <div className='max-w-xl text-[#081836] text-lg font-medium font-serif'>
                    <h2 className='text-2xl font-bold mb-5'>Büyükçekmece Atatürk Anadolu Lisesi</h2>
                    <p className='mb-3'>2017 - 2021</p>
                    <p>Büyükçekmece Atatürk Anadolu Lisesi 2017-2021 tarihleri arasında mezun oldu.</p>
                </div>
            </div>
        </>
    )
}

export default Education