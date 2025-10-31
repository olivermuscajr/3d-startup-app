import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenuButton = () => {
        setIsMenuOpen(!isMenuOpen);
        const mobileMenu = document.getElementById('mobile-menu');
        mobileMenu.classList.toggle("hidden")
    };

    return (
        <header className='flex justify-between items-center py-4 px-4 lg:px-20'>
            <h1 data-aos="fade-down"
                data-aos-easing="ease"
                data-aos-duration="500" className='text-3xl md:text-4xl lg:text-5xl font-light m-0'>
                MCODE
            </h1>

            <nav className='hidden md:flex items-center gap-12'>
                <a data-aos="fade-down"
                    data-aos-easing="ease"
                    data-aos-duration="500" className='text-base tracking-wider transition-colors hover:text-gray-300' href="#">COMPANY</a>
                <a data-aos="fade-down"
                    data-aos-easing="ease"
                    data-aos-duration="1000" className='text-base tracking-wider transition-colors hover:text-gray-300' href="#">FEATURES</a>
                <a data-aos="fade-down"
                    data-aos-easing="ease"
                    data-aos-duration="1500" className='text-base tracking-wider transition-colors hover:text-gray-300' href="#">RESOURCES</a>
                <a data-aos="fade-down"
                    data-aos-easing="ease"
                    data-aos-duration="2000" className='text-base tracking-wider transition-colors hover:text-gray-300' href="#">DOCS</a>
            </nav>

            <button data-aos="fade-down"
                data-aos-easing="ease"
                data-aos-offset="200"
                data-aos-duration="1000" className='hidden md:block bg-[#a7a7a7] text-black py-3 px-8 rounded-full border-none font-medium transition-all ease-out duration-500 hover:bg-white cursor-pointer'>
                Sign In
            </button>

            {/* Mobile Menu Button - Visibility only on Mobile */}
            <button
                onClick={toggleMenuButton}
                className="md:hidden cursor-pointer z-50 relative"
            >
                <div
                    className={`transition-transform duration-500 ease-in-out ${isMenuOpen ? "rotate-180 scale-0 opacity-0" : "scale-100 opacity-100"
                        } absolute`}
                >
                    <Menu className="size-8" />
                </div>
                <div
                    className={`transition-transform duration-500 ease-in-out ${isMenuOpen ? "scale-100 opacity-100 rotate-180" : "scale-0 opacity-0"
                        }`}
                >
                    <X className="size-8" />
                </div>
            </button>

            <div id="mobile-menu" className="hidden fixed top-16 left-0 right-0 bottom-0 bg-black bg-opacity-70 backdrop-blur-md z-20 transition-all duration-500">
                <nav className="flex flex-col gap-6 items-center">
                    <a className='text-base tracking-wider cursor-pointer hover:text-gray-300 hover:-translate-y-2 transition-all' href="#">COMPANY</a>
                    <a className='text-base tracking-wider transition-colors hover:text-gray-300' href="#">FEATURES</a>
                    <a className='text-base tracking-wider transition-colors hover:text-gray-300' href="#">RESOURCES</a>
                    <a className='text-base tracking-wider transition-colors hover:text-gray-300' href="#">DOCS</a>
                </nav>
            </div>
        </header>
    )
}

export default Header
