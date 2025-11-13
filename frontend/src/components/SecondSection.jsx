import React from 'react'

const SecondSection = () => {
    return (
        <div className='MainContainer flex flex-col items-center gap-10 md:w-[60%] w-full mx-auto py-10'>

            <button className='font-Poppins md:px-5 px-3 py-2 text-xs md:text-sm bg-gray-100 border border-gray-300 text-gray-400 rounded-full cursor-pointer hover:bg-gray-400 transition duration-300 hover:text-white ease-in-out'>Cheap flights on SkyEase</button>

            <h1 className='font-Poppins md:text-4xl text-lg text-center w-[95%]'>SkyEase makes finding and booking cheap flights simple and fast. We offer great <span className='bg-[#cae6ff] px-4 py-1 rounded-full inline-block md:translate-x-3 -rotate-6'>Discounts</span> on
                <span className='text-[#84bff4]'> one-way, return, international, and multi-city trips.</span></h1>
        </div>
    )
}

export default SecondSection