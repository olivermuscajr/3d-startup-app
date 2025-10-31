import { Gem, SquareArrowOutUpRight } from 'lucide-react';
import Spline from '@splinetool/react-spline';

const Section = () => {
    return (
        <main className="flex flex-col items-center justify-between lg:mt-20 lg:flex-row min-h-[calc(90vh-6rem)]">


            <div data-aos="fade-right"
                data-aos-easing="ease"
                data-aos-duration="1500" className="max-w-xl ml-[5%] mt-[80%] md:mt-[60%] lg:mt-0 gap-6 flex flex-col">
                <button className="md:w-fit flex items-center justify-center gap-3 border rounded-full border-white px-4 py-2">
                    <Gem className="size-5" />
                    <span>
                        INTRODUCING
                    </span>

                </button>
                <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wider'>
                    EMAIL FOR
                    <br />
                    DEVELOPERS
                </h1>
                <p className='text-base sm:text-lg tracking-wider text-gray-400 max-w-[25rem] lg:max-w-[30rem]'>
                    the best way to reach humans instead of spam folders, Deliver transactional and marketing emails at scale.
                </p>

                <div className="flex items-center gap-6 text-lg  ">
                    <a className='flex items-center gap-3 border rounded-full px-4 py-1 hover:bg-[#424242] duration-300 transition-all' href="#">Documentation <SquareArrowOutUpRight className='size-5' /></a>
                    <a className='bg-white text-black flex items-center gap-3 border rounded-full px-4 py-1 hover:bg-gray-300 duration-300 transition-all' href="#">Get Started <SquareArrowOutUpRight className='size-5' /></a>
                </div>
            </div>

            {/* Robot */}
            <Spline data-aos="fade-left"
                data-aos-easing="ease"
                data-aos-delay="300"
                data-aos-duration="1000" className='absolute lg:top-0 top-[-20%] bottom-0 lg:left-[25%] sm:left-[-2%] h-full -z-30' scene="https://prod.spline.design/wWbJbSOqdcBvslTS/scene.splinecode" />

        </main>
    )
}

export default Section