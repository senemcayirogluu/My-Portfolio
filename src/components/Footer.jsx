import React from 'react'

function Footer() {
  return (
    <footer className='bg-gray-500 text-white p-8 w-full'>
      <div className='max-w-7xl mx-auto flex flex-col sm:flex-row sm:flex-wrap sm:justify-between gap-4'>

        <a href="https://www.linkedin.com/in/senem-%C3%A7ay%C4%B1ro%C4%9Flu-811099297/" target="_blank" className='flex items-center gap-2 hover:underline'><img src="/src/assets/icons/linkedin.png" alt="linkedin" className='w-6 h-6' />Linkedin</a>

        <a href="https://github.com/senemcayirogluu" target="_blank" className='flex items-center gap-2 hover:underline'><img src="/src/assets/icons/github.png" alt="github" className='w-6 h-6' />GitHub</a>

        <div className='flex items-center gap-2'><img src="/src/assets/icons/email.png" alt="email" className='w-6 h-6' />senemcayiroglu@gmail.com</div>
        <div className='flex items-center gap-2'><img src="/src/assets/icons/telephone.png" alt="telephone" className='w-6 h-6' />+90 539 465 02 52</div>
        <div className='flex items-center gap-2'><img src="/src/assets/icons/gps.png" alt="gps" className='w-6 h-6' />İstanbul/Türkiye</div>

        <a href="/public/senem_cayiroglu_cv.pdf" download="Senem-Cayiroglu-CV.pdf" className='border-2 border-white rounded-lg p-2 hover:bg-white hover:text-gray-500 self-start sm:self-center'>Özgeçmişi indir</a>

      </div>
    </footer>
  )
}

export default Footer
