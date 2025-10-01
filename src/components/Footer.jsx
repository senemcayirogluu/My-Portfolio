import React from 'react'
import { footerLinks, footerContacts } from '../../public/constants/data'

function Footer() {
  return (
    <footer className='bg-gray-500 text-white p-8 w-full'>
      <div className='max-w-7xl mx-auto flex flex-col sm:flex-row sm:flex-wrap sm:justify-between gap-4'>

        {footerLinks.map((footerLink) => (

          <a href={footerLink.link} target="_blank" className='flex items-center gap-2 hover:underline' key={footerLink.id}><img src={footerLink.icon} alt={footerLink.alt} className='w-6 h-6' />{footerLink.name}</a>

        ))}

        {footerContacts.map((footerContact) => (

          <div className='flex items-center gap-2' key={footerContact.id}><img src={footerContact.icon} alt={footerContact.alt} className='w-6 h-6' />{footerContact.value}</div>

        ))}

        <a href="/senem_cayiroglu_cv.pdf" download="Senem-Cayiroglu-CV.pdf" className='border-2 border-white rounded-lg p-2 hover:bg-white hover:text-gray-500 self-start sm:self-center'>Özgeçmişi indir</a>

      </div>
    </footer>
  )
}

export default Footer
