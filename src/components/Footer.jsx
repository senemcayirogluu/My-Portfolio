import React from 'react'

function Footer() {
  return (
    <div className='text-xl font-medium  text-white
        bg-gray-500 p-8 flex items-center justify-between rounded-l bottom-0 w-full z-10'>

        <p className='flex items-center gap-2'><a href="https://www.linkedin.com/in/senem-%C3%A7ay%C4%B1ro%C4%9Flu-811099297/" target="_blank" className='flex items-center gap-2'><img src="/src/assets/icons/linkedin.png" alt="linkedin" className='w-6 h-6'/>Linkedin</a></p>

        <p className='flex items-center gap-2'><a href="https://github.com/senemcayirogluu" target="_blank" className='flex items-center gap-2'><img src="/src/assets/icons/github.png" alt="github" className='w-6 h-6'/>GitHub</a></p>

        <p className='flex items-center gap-2'><img src="/src/assets/icons/email.png" alt="email" className='w-6 h-6'/>senemcayiroglu@gmail.com</p>
        <p className='flex items-center gap-2'><img src="/src/assets/icons/telephone.png" alt="telephone" className='w-6 h-6'/>0539 465 02 52</p>
        <p className='flex items-center gap-2'><img src="/src/assets/icons/gps.png" alt="gps" className='w-6 h-6'/>İstanbul/Türkiye</p>

        <a href="#" download="#" className='border-2 border-white rounded-lg p-2 hover:bg-white hover:text-gray-500'>Özgeçmişi indir</a>
    </div>
  )
}

export default Footer