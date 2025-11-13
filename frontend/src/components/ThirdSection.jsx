import React from 'react'
import { ArrowUpRight } from 'lucide-react';
import int1 from '../assets/int1.jpg'
import int2 from '../assets/int2.jpeg'
import int3 from '../assets/int3.jpg'

const ThirdSection = () => {
    return (
        <div className='MainContainer md:flex md:flex-col w-full h-auto mt-10'>
            <div className="topBox w-full flex flex-col md:flex-row items-center justify-between h-auto gap-8 py-5">
                <h1 className="font-Poppins md:text-6xl text-3xl text-center md:text-left w-full md:w-[60%] font-medium leading-snug">
                    Your primary flight deals begin to feel left out.
                </h1>

                <div className="topRightBox flex flex-col md:items-start items-center gap-5 md:text-left text-center w-full md:w-[20%]">
                    <div className="ButtonDiv flex items-center gap-1">
                        <button className="bg-[#eee067] px-8 py-3 rounded-full text-lg font-Poppins hover:bg-[#e7d52e] transition duration-300 ease-out cursor-pointer">Explore</button>
                        <button className="bg-[#eee067] p-2 rounded-full text-lg font-Poppins hover:bg-[#e7d52e] transition duration-300 ease-out cursor-pointer">
                            <ArrowUpRight strokeWidth={1} color="#000000" className="w-8 h-8" />
                        </button>
                    </div>

                    <p className="font-Poppins md:text-lg text-sm w-full">
                        Find the best flight deals and travel experiences at unbeatable prices.
                    </p>
                </div>
            </div>

            {/* ------------------------- bottom box ------------------------ */}
            <div className="bottomBox md:flex md:flex-row flex flex-col items-center gap-4 w-full h-full py-10 ">
                <div className="imagebox md:w-[50%] w-full md:h-full rounded-[30px] overflow-hidden">
                    <img src={int2} className='w-full h-full object-cover' />
                </div>
                <div className="imagebox md:w-[25%] w-full md:h-full rounded-[30px] overflow-hidden">
                    <img src={int1} className='w-full h-full object-cover' />
                </div>
                <div className="imagebox md:w-[25%] w-full md:h-full rounded-[30px] overflow-hidden">
                    <img src={int3} className='w-full h-full object-cover' />
                </div>
            </div>

        </div>
    )
}

export default ThirdSection