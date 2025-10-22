import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext';

function Header() {
    const [openNavigation, setOpenNavigation] = useState(false);
    const { toggleLanguage, language } = useLanguage();
    const [navbarScrolled, setNavbarScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setNavbarScrolled(true);
            } else {
                setNavbarScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const toggleNavigation = () => {
        setOpenNavigation(prevOpenNavigation => !prevOpenNavigation);
    };

    const handleClick = () => {
        if (!openNavigation) return;
        setOpenNavigation(false);
    };

    return (
        <div className={`text-xl font-medium  text-white
        bg-gray-500 p-8 flex items-center justify-between rounded-l fixed top-0 w-full z-10 left-0 transition-all duration-500 ${navbarScrolled ? "bg-gray-500 shadow-lg backdrop-blur-md" : "bg-gray-500/80 shadow-lg backdrop-blur-md"}`}>

            <Link to="/">
                <h3 className="font-sans text-2xl font-bold bg-gradient-to-r from-[#cd0c0c] to-[#f8f660] bg-clip-text text-transparent">
                    {language === "tr" ? "Merhaba, ben Senem!" : "Hi, I'm Senem!"}
                </h3>
            </Link>

            <div className="flex items-center font-mono">

                <div className={`mr-4 ${openNavigation ? 'hidden' : 'flex'} sm:flex`}>
                    <button onClick={toggleLanguage} className="rounded cursor-pointer flex items-start"><img src="/icons/translate_icon.png" alt="translate" className='w-6 h-6 mr-2' /> {language === "tr" ? "English" : "Türkçe"}</button>
                </div>

                <nav
                    onClick={handleClick}
                    className={`block relative ${openNavigation ? 'lg:flex' : 'hidden'
                        } sm:flex`}
                >
                    <div className="max-w-xs mr-5">
                        <Link to="/skill">{language === "en" ? "skill" : "yetenek"}</Link>
                    </div>
                    <div className="max-w-xs mr-5">
                        <Link to="/education">{language === "en" ? "education" : "eğitim"}</Link>
                    </div>
                    <div className="max-w-xs mr-5">
                        <Link to="/experience">{language === "en" ? "experience" : "deneyim"}</Link>
                    </div>
                    <div className="max-w-xs mr-5">
                        <Link to="/project">{language === "en" ? "project" : "proje"}</Link>
                    </div>
                    <div className="max-w-xs mr-5">
                        <Link to="/resume">{language === "en" ? "resume" : "özgeçmiş"}</Link>
                    </div>
                </nav>

                <img
                    className='lg:hidden w-10 h-10 cursor-pointer'
                    src='/public/icons/main_menu.png'
                    alt='main menu icon'
                    onClick={toggleNavigation}
                />
            </div>
        </div>
    )
}

export default Header
