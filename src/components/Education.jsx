import React from 'react'

function Education() {
    return (
        <>
            <h1 className='text-[#bfbd2d] text-center mt-40 font-bold'>Eğitim</h1>
            <div className='m-10 grid grid-cols-1 md:grid-cols-2 gap-20 justify-items-center mb-30'>
                <div className='max-w-xl text-[#081836] text-lg font-medium font-serif'>
                    <h2 className='text-2xl font-bold mb-5 text-[#081836]'>Tekirdağ Namık Kemal Üniversitesi</h2>
                    <p className='mb-3 text-[#081836]'>Bilgisayar Mühendisliği, 2021 - 2025</p>
                    <p>Tekirdağ Namık Kemal Üniversitesi Bilgisayar Mühendisliği bölümünden 3,31 ortalama ile mezun oldum.</p>
                </div>

                 <div className='max-w-xl text-[#081836] text-lg font-medium font-serif'>
                    <h2 className='text-2xl font-bold mb-5 text-[#081836]'>Büyükçekmece Atatürk Anadolu Lisesi</h2>
                    <p className='mb-3 text-[#081836]'>2017 - 2021</p>
                    <p>Büyükçekmece Atatürk Anadolu Lisesi 2017-2021 tarihleri arasında mezun oldum.</p>
                </div>
            </div>
        </>
    )
}

export default Education