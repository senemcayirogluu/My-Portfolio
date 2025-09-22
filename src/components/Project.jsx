import React from 'react'

function Project() {
  return (
    <>
      <h1 className='text-[#bfbd2d] text-center mt-40 font-bold'>Projeler</h1>
      <div className='m-10 grid grid-cols-1 md:grid-cols-2 gap-20 text-[#081836] text-lg font-medium font-serif'>
        <li>
          <h5 className='font-bold'>Book Trading</h5>
          <p>İkinci el kitap satışı ve takası web sitesi. Bu projede React, Java, Spring Boot, PostgreSQL, MongoDB, Docker teknolojileri kullanıldı. Burada React ile projenin front-end kısmı ben tarafından geliştirildi, burada hiçbir hazır görsel, bootstrap/mui vb. kullanılmadı. Detaylı bilgiye Github linkinden ulaşabilirsiniz.</p>
          <a target='_blank' href='https://github.com/AybukeNr/BookTrading/tree/origin'><p className='underline hover:text-[#bfbd2d] text-[#081836] cursor-pointer'>Book Trading Github Linki</p></a>
        </li>
        <li>
          <h5 className='font-bold'>Asp.Net Core 8 - SignalR</h5>
          <p>Burada back-end'e odaklanıldı. Admin paneli ve web sitesi hazır template alınarak yapıldı. SignalR kullanılarak anlık veriler çekildi. CRUD işlemleri gerçekleştirildi. Mail gönderme ve QR kode işlemleri de projeye eklendi. Detaylı bilgiye Github linkinden ulaşabilirsiniz.</p>
          <a target='_blank' href='https://github.com/senemcayirogluu/SignalRProject'><p className='underline hover:text-[#bfbd2d] text-[#081836] cursor-pointer'>SignalR Github Linki</p></a>
        </li>
        <li>
          <h5 className='font-bold'>Budget Managment</h5>
          <p>React ile Typescript kullanılarak geliştirildi. Bu projede i18next kütüphanesi kullanılarak dil özelliği eklendi. Date-picker ile tarih seçimi yapıldı. Detaylı bilgiye Github linkinden ulaşabilirsiniz.</p>
          <a target='_blank' href='https://github.com/senemcayirogluu/Budget-Management'><p className='underline hover:text-[#bfbd2d] text-[#081836] cursor-pointer'>Budget Managment Github Linki</p></a>
        </li>
        <>
          <a target='_blank' href='https://github.com/senemcayirogluu'><p className='hover:underline hover:text-[#bfbd2d] text-[#081836] cursor-pointer'>Daha fazlasına buraya tıklayarak Github üzerinden ulaşın!</p></a>
        </>
      </div>
    </>
  )
}

export default Project