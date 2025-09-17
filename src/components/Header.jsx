import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Header() {
    const [openNavigation, setOpenNavigation] = useState(false);

    const toggleNavigation = () => {
        setOpenNavigation(prevOpenNavigation => !prevOpenNavigation);
    };

    return (
        <div className='text-xl font-medium  text-white
        bg-gray-500 p-8 flex items-center justify-between rounded-l fixed top-0 w-full z-10'>

            <Link to="/">
                <h3 className="text-[#081836] font-sans text-3xl font-bold">
                    Senem Çayıroğlu
                </h3>
            </Link>

            <div className="flex items-center font-mono">

                <nav className={`flex flex-col sm:flex-row sm:items-center sm:mr-4
                ${openNavigation ? 'block' : 'hidden'} sm:flex`}>
                    <div className="max-w-xs mr-5">
                        <Link to="/skill">yetenek</Link>
                    </div>
                    <div className="max-w-xs mr-5">
                        <Link to="/education">eğitim</Link>
                    </div>
                    <div className="max-w-xs mr-5">
                        <Link to="/experience">deneyim</Link>
                    </div>
                    <div className="max-w-xs mr-5">
                        <Link to="/project">proje</Link>
                    </div>
                    <div className="max-w-xs">
                        <Link to="/resume">özgeçmiş</Link>
                    </div>
                </nav>

                <img
                    className='sm:hidden w-10 h-10 cursor-pointer'
                    src='/src/assets/icons/main_menu.png'
                    alt='main menu icon'
                    onClick={toggleNavigation}
                />
            </div>
        </div>
    )
}

export default Header
