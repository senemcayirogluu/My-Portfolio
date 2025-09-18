import React from 'react'

function Experience() {
    return (
        <>
            <h1 className='text-[#bfbd2d] text-center mt-40 font-bold'>Deneyimler</h1>
            <div className='m-10 grid grid-cols-1 md:grid-cols-2 gap-20 justify-items-center'>
                <div className='max-w-xl text-[#081836] text-lg font-medium font-serif'>
                    <h2 className='text-2xl font-bold mb-5 text-[#081836]'>Büyükçekmece Belediyesi - İstanbul</h2>
                    <p className='mb-3 text-[#081836]'>Bilgi İşlem Müdürlüğü, Temmuz 2024 - Eylül 2024</p>
                    <p>Zorunlu yaz stajımın bir kısmını gerçekleştirdim. Burada back-end alanında Asp.Net teknolojileri kullandım. CRUD işlemleri gerçekleştirdim. MSSQL veritabanı kullandım.</p>
                </div>

                <div className='max-w-xl text-[#081836] text-lg font-medium font-serif'>
                    <h2 className='text-2xl font-bold mb-5 text-[#081836]'>Pinsoft Bilişim Teknolojileri ve Danışmanlık -Tekirdağ</h2>
                    <p className='mb-3 text-[#081836]'>İME Stajı, Şubat 2025 - Haziran 2025</p>
                    <p>İşletmede mesleki eğitim olarak adlandırılan stajımı, üniversite son dönemimde gerçekleştirdim. Burada front-end alanında React kullanarak projeler geliştirdim.</p>
                </div>

                  <div className='max-w-xl text-[#081836] text-lg font-medium font-serif'>
                    <h2 className='text-2xl font-bold mb-5 text-[#081836]'>Pinsoft Bilişim Teknolojileri ve Danışmanlık -Tekirdağ</h2>
                    <p className='mb-3 text-[#081836]'>Yaz Stajı, Temmuz 2025 - Eylül 2025</p>
                    <p>Zorunlu yaz stajımın kalan kısmını tamamladım. Burada back-end alanında Asp.Net teknolojileri kullandım. CRUD işlemleri, SignalR ile dinamik veri işlemleri gerçekleştirdim. MSSQL veritabanı kullandım.</p>
                </div>
                
            </div>
        </>
    )
}

export default Experience