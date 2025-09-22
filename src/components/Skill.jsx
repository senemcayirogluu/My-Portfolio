import React from 'react'

function Skill() {
  return (
    <>
      <h1 className='text-[#bfbd2d] text-center mt-40 font-bold'>Yetenekler</h1>
      <div className='m-10 flex'>
        <div className="w-full max-w-md space-y-4 mt-5 flex-1 text-[#081836]">
          <div className='mb-5'>
            <p className="text-sm font-medium">HTML</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-blue-500 h-3 rounded-full w-[85%]"></div>
            </div>
          </div>
          <div className='mb-5'>
            <p className="text-sm font-medium">CSS</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-neutral-500 h-3 rounded-full w-[80%]"></div>
            </div>
          </div>
          <div className='mb-5'> 
            <p className="text-sm font-medium">Tailwind CSS</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-amber-500 h-3 rounded-full w-[60%]"></div>
            </div>
          </div>
          <div className='mb-5'>
            <p className="text-sm font-medium">Bootstrap</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-emerald-500 h-3 rounded-full w-[65%]"></div>
            </div>
          </div>
          <div className='mb-5'>
            <p className="text-sm font-medium">JavaScript</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-fuchsia-500 h-3 rounded-full w-[70%]"></div>
            </div>
          </div>
          <div className='mb-5'>
            <p className="text-sm font-medium">TypeScript</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-sky-500 h-3 rounded-full w-[30%]"></div>
            </div>
          </div>
          <div className='mb-5'>
            <p className="text-sm font-medium">React</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-rose-500 h-3 rounded-full w-[85%]"></div>
            </div>
          </div>
          <div className='mb-5'>
            <p className="text-sm font-medium">Asp.Net Core</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-indigo-500 h-3 rounded-full w-[40%]"></div>
            </div>
          </div>
          <div className='mb-5'>
            <p className="text-sm font-medium">MSSQL</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-slate-500 h-3 rounded-full w-[80%]"></div>
            </div>
          </div>
          <div className='mb-5'>
            <p className="text-sm font-medium">PostgreSQL</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-orange-500 h-3 rounded-full w-[65%]"></div>
            </div>
          </div>
        </div>

        <div className='mt-10 max-w-md text-[#081836] text-lg flex-1 ml-10 font-medium font-serif'>
          <p>Genel olarak front-end alanında daha deneyimli olup, ağırlıklı olarak React ile proje geliştiriyorum. Bunun yanı sıra, back-end tarafında ASP.NET Core teknolojisiyle kendimi geliştirmeye devam ediyor ve full-stack becerilerimi güçlendirmeyi hedefliyorum. </p>
        </div>

      </div>
    </>
  )
}

export default Skill