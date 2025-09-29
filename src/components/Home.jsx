import React from 'react'

function Home() {
    return (
        <>
            <div className='flex flex-col sm:flex-row items-start m-35'>

                <div className='sm:mr-15'>
                    <img
                        src="/src/assets/photos/cv_foto.jpeg"
                        alt="senem_photo"
                        className='w-50 h-50 rounded-full object-cover'
                    />
                </div>

                <div className='flex flex-col justify-center mt-5'>
                    <h1 className='text-[#bfbd2d] text-2xl font-bold mb-5'>Vizyon</h1>
                    <p className='max-w-md text-[#081836]'>
                        Yenilikçi ve etkili yazılım çözümleri üreterek, teknoloji alanında sürekli öğrenen ve katkı sağlayan bir profesyonel olmak.
                    </p>
                </div>

            </div>

            <div className='bg-gray-500 w-full flex flex-col items-center text-center rounded-l p-10'>
                <h1 className='text-[#081836] text-2xl text-center font-bold mt-2'>Hakkımda</h1>
                <p className='max-w-md text-[#eeeeee] m-5'>Ben, yazılım geliştirme alanında güçlü bir tutkuya sahip bir geliştiriciyim. Kariyerime front-end ve back-end teknolojilerine odaklanarak başladım ve şu anda React ve ASP.NET Core ile modern, ölçeklenebilir web uygulamaları geliştirmeye yönelik çalışıyorum. Kullanıcı deneyimini ön planda tutarken aynı zamanda güvenilir ve verimli sistemler tasarlamayı hedefliyorum. Takım çalışmasına uyum sağlayan, problem çözme becerilerini ön plana çıkaran ve kendini sürekli geliştirmeyi ilke edinmiş bir yazılımcıyım.</p>
            </div>

            <div>
                <h1 className='text-[#bfbd2d] text-2xl text-center font-bold p-10'>Kişisel Özellikler</h1>
                <ul className='list-disc grid grid-cols-1 md:grid-cols-4 gap-20 text-[#081836] m-10 space-y-2'>
                    <li>Takım Çalışması</li>
                    <li>İletişim Becerileri</li>
                    <li>Eleştirel Düşünme</li>
                    <li>Öğrenmeye Açıklık</li>
                    <li>Motivasyon</li>
                    <li>Uyumluluk</li>
                    <li>Sorumluluk</li>
                </ul>
            </div>

        </>
    )
}

export default Home
