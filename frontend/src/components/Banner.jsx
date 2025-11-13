import React, { useState } from 'react'
import airplane from '../assets/airplane.jpg'
import { ArrowUpRight } from 'lucide-react';
import { Search } from "lucide-react";

const Banner = () => {

    const [tripType, setTripType] = useState("oneway");

    return (
        <div className='BannerMainContainer w-full relative overflow-hidden rounded-tl-[40px] rounded-tr-[40px]    '>
            <div className='BannerImageContainer w-full h-[75vh] md:h-screen rounded-[40px] overflow-hidden'>
                <img src={airplane} className='w-full h-full object-cover' />
                <div className='GradientLayer absolute top-0 left-0 w-full h-[50%] bg-linear-to-b from-[#86bcde] to-[#ffffff]/0'></div>
            </div>


            {/* heading and functionalites selection */}

            <div className='BannerSubDiv absolute top-0 md:top-auto md:bottom-5 w-full h-[180px] md:flex  items-center justify-between px-10'>

                <div className='leftBox md:w-[30%] w-full pt-10 md:pt-0 h-full flex flex-col items-start gap-5'>
                    <p className='font-Poppins md:text-lg text-white'>Find and book the best flights quickly.
                        Compare prices, select your airline, and book with confidence-all in one place</p>
                    <div className='ButtonDiv flex items-center gap-1'>
                        <button className='bg-[#eee067] px-8 py-3 rounded-full text-lg font-Poppins hover:bg-[#e7d52e] transition duration-300 ease-out cursor-pointer'>Booking Now</button>
                        <button className='bg-[#eee067] p-2 rounded-full text-lg font-Poppins hover:bg-[#e7d52e] transition duration-300 ease-out cursor-pointer'>
                            <ArrowUpRight strokeWidth={1} color="#000000" className='w-8 h-8 ' />
                        </button>
                    </div>
                </div>

                <div className="RightBox w-[70%] max-w-4xl bg-white rounded-[30px] shadow-lg p-6 md:flex hidden flex-col gap-5 font-poppins">

                    {/* Trip Type Tabs */}
                    <div className="flex gap-3">
                        {["One Way", "Round", "Multi City"].map((type) => (
                            <button
                                key={type}
                                onClick={() => setTripType(type)}
                                className={`px-4 py-2 text-sm font-medium rounded-full transition ${tripType === type
                                    ? "bg-[#fdf3b0] text-black"
                                    : "bg-transparent hover:bg-gray-100"
                                    }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>

                    {/* Input Fields Section */}
                    <div className="flex flex-wrap md:flex-nowrap items-center gap-3">
                        {/* Leaving From */}
                        <div className="flex-1 bg-white border border-gray-300 rounded-2xl px-4 py-3">
                            <p className="text-sm text-gray-500">Leaving From</p>
                            <p className="font-semibold text-gray-900">Tokyo, Japan</p>
                        </div>

                        {/* Going To */}
                        <div className="flex-1 bg-white border border-gray-300 rounded-2xl px-4 py-3">
                            <p className="text-sm text-gray-500">Going To</p>
                            <p className="font-semibold text-gray-900">Berlin, Germany</p>
                        </div>

                        {/* Dates */}
                        <div className="flex-1 bg-white border border-gray-300 rounded-2xl px-4 py-3">
                            <p className="text-sm text-gray-500">Dates</p>
                            <p className="font-semibold text-gray-900">Oct 11, 2025</p>
                        </div>

                        {/* Class */}
                        <div className="flex-1 bg-white border border-gray-300 rounded-2xl px-4 py-3">
                            <p className="text-sm text-gray-500">Class</p>
                            <p className="font-semibold text-gray-900">Business</p>
                        </div>

                        {/* Search Button */}
                        <button className="bg-[#f5d94c] rounded-2xl px-6 py-4 flex items-center justify-center hover:bg-[#f4ce31] transition">
                            <Search size={22} />
                        </button>
                    </div>
                </div>
            </div>

            {/* mobile right box  */}
            <div className="RightBox w-[90%] max-w-md bg-white rounded-[30px] shadow-lg p-6 flex flex-col gap-5 font-poppins mx-auto mt-4 md:hidden">

                {/* Trip Type Tabs */}
                <div className="flex items-center justify-between bg-gray-100 rounded-full p-1">
                    {["One Way", "Round", "Multi City"].map((type) => (
                        <button
                            key={type}
                            onClick={() => setTripType(type)}
                            className={`flex-1 text-sm md:text-base font-medium rounded-full py-2 transition ${tripType === type
                                    ? "bg-[#fdf3b0] text-black"
                                    : "text-gray-600 hover:bg-gray-200"
                                }`}
                        >
                            {type}
                        </button>
                    ))}
                </div>

                {/* Input Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Leaving From */}
                    <div className="bg-white border border-gray-300 rounded-2xl px-4 py-3">
                        <p className="text-sm text-gray-500">Leaving From</p>
                        <div className="flex justify-between items-center">
                            <p className="font-semibold text-gray-900">Tokyo, Japan</p>
                            <span className="text-gray-400 text-xs">▼</span>
                        </div>
                    </div>

                    {/* Going To */}
                    <div className="bg-white border border-gray-300 rounded-2xl px-4 py-3">
                        <p className="text-sm text-gray-500">Going To</p>
                        <div className="flex justify-between items-center">
                            <p className="font-semibold text-gray-900">Berlin, Germany</p>
                            <span className="text-gray-400 text-xs">▼</span>
                        </div>
                    </div>

                    {/* Dates */}
                    <div className="bg-white border border-gray-300 rounded-2xl px-4 py-3">
                        <p className="text-sm text-gray-500">Dates</p>
                        <div className="flex justify-between items-center">
                            <p className="font-semibold text-gray-900">Oct 11, 2025</p>
                            <span className="text-gray-400 text-xs">▼</span>
                        </div>
                    </div>

                    {/* Class */}
                    <div className="bg-white border border-gray-300 rounded-2xl px-4 py-3">
                        <p className="text-sm text-gray-500">Class</p>
                        <div className="flex justify-between items-center">
                            <p className="font-semibold text-gray-900">Business</p>
                            <span className="text-gray-400 text-xs">▼</span>
                        </div>
                    </div>
                </div>

                {/* Search Button */}
                <button className="bg-[#f5d94c] w-full rounded-full py-4 flex items-center justify-center hover:bg-[#f4ce31] transition">
                    <Search size={22} />
                </button>
            </div>

        </div>
    )
}

export default Banner