import React from 'react'
import { useI18nData } from "../i18n/i18n";

function Footer() {
  const { footerLinks, footerContacts, footerCV } = useI18nData();

  return (
    <footer className='bg-gray-500 text-white p-8 w-full' id='footer'>
      <div className='max-w-7xl mx-auto flex flex-col sm:flex-row sm:flex-wrap sm:justify-between gap-4'>

        {footerLinks.map((footerLink) => (

          <a href={footerLink.link} target="_blank" className='flex items-center gap-2 hover:underline' key={footerLink.id}><img src={footerLink.icon} alt={footerLink.alt} className='w-6 h-6' />{footerLink.name}</a>

        ))}

        {footerContacts.map((footerContact) => (

          <div className='flex items-center gap-2' key={footerContact.id}><img src={footerContact.icon} alt={footerContact.alt} className='w-6 h-6' />{footerContact.value}</div>

        ))}

        <a href={footerCV.link} download="Senem-Cayiroglu-CV.pdf" className='border-2 rounded-lg p-2 bg-gradient-to-r from-[#cd0c0c] to-[#bfbd2d] hover:text-white self-start sm:self-center'>{footerCV.text}</a>

      </div>
      <hr className='mt-10 mb-5 border-white'/>
      <p className='text-[#bfbd2d] text-center'> Copyright © {new Date().getFullYear()}. {footerCV.description}</p>
    </footer>
  )
}

export default Footer
