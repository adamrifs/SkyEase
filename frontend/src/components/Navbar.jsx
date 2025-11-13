import React from 'react'
import logo from '../assets/logo.png'
import { ArrowUpRight } from 'lucide-react';
import { ChevronDown } from 'lucide-react';

const Navbar = () => {
    const navlinks = ["About Us", "On Demand JC", "Management"]
    return (
        <div className='NavbarMainContainer bg-[#86bcde] w-full h-20 md:rounded-full rounded-3xl  md:my-5 my-2 px-2 flex items-center justify-between'>
            {/* logo */}
            <div className='w-[210px] h-16 my-3 bg-white rounded-full flex items-center justify-between px-2 pr-4 cursor-pointer'>
                <div className='w-14 h-26 mt-1 hover:scale-90 transition duration-300'>
                    <img src={logo} className='w-full h-full object-cover' />
                </div>
                <h2 className='font-Poppins text-[22px] md:text-2xl font-medium'>SkyEase</h2>
            </div>

            {/* navlinks */}
            <div>
                <ul className='hidden md:flex items-center gap-6'>
                    {
                        navlinks.map((item, index) => (
                            <li key={index} className='text-white font-Poppins text-lg cursor-pointer hover:scale-90 transition duration-300'>{item}</li>
                        ))
                    }
                </ul>
            </div>

            {/* options */}
            <div className='flex items-center gap-6'>
                <h3 className='text-white font-Poppins text-lg hidden md:flex items-center cursor-pointer'><ArrowUpRight strokeWidth={1} className='w-8 h-8' />Booking Now</h3>
                <h3 className='text-white font-Poppins text-lg pr-4 flex items-center cursor-pointer'>ENG <ChevronDown strokeWidth={1} className='w-8 h-8' /></h3>
            </div>
        </div>
    )
}

export default Navbar