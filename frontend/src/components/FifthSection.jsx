import React from 'react'
import pic1 from '../assets/pic1.jpeg'
import pic2 from '../assets/pic2.webp'
import pic3 from '../assets/pic3.jpg'
import pic4 from '../assets/pic4.jpg'
import pic5 from '../assets/pic5.webp'

const FifthSection = () => {

    const buttons = ["Nepal", "Switzerland", "Dubai", "Sweden"]

    return (
        <div className='MainContainer md:flex flex-col items-center w-full h-auto mt-14'>
            <div className="TopContainer flex flex-col items-center justify-center w-full gap-5">
                <h1 className="font-Poppins md:text-6xl text-3xl text-center md:text-center w-full md:w-[80%] font-medium leading-snug">
                    Top visited places.
                </h1>
                <p className='font-Poppins md:text-lg text-sm w-[70%] text-center'>This guide explains how Thour Flights meets your daily flight needs by offering a range of convenient options tailored to your busy schedule.</p>
                <div className='TopBoxButtons w-auto flex items-center justify-center md:gap-5 gap-2 flex-wrap'>
                    {
                        buttons.map((item, index) => (
                            <button key={index}
                                className='font-Poppins md:px-5 px-3 py-2 text-xs md:text-sm bg-gray-100 border border-gray-300 text-gray-400 rounded-full cursor-pointer hover:bg-[#eee067] transition duration-300 hover:text-white ease-in-out'>{item}</button>
                        ))
                    }
                </div>
            </div>

            <div className="BottomContainer flex flex-col md:flex-row items-center justify-center w-full md:h-[700px] h-auto gap-6 md:gap-4 p-4 md:p-6 mt-10">
                {/* Left Image */}
                <div className="leftbox relative w-full md:w-[700px] h-[350px] md:h-full overflow-hidden rounded-[30px]">
                    <img src={pic1} className="w-full h-full object-cover" />
                    {/* <div className='GradientLayer absolute top-0 left-0 w-full h-full bg-linear-to-r from-[#86bcde]/30 to-[#ffffff]/0'></div> */}
                </div>

                {/* Right Grid */}
                <div className="rightbox w-full md:w-[700px] h-auto md:h-[700px] flex flex-wrap items-center justify-center gap-4 md:gap-6 mt-4 md:mt-0 ">

                    <div className="rightimage w-[140px] h-[140px] sm:w-[180px] sm:h-[180px] md:w-[230px] md:h-[230px] lg:w-[300px] lg:h-[300px] overflow-hidden rounded-[20px]">
                        <img src={pic2} className="w-full h-full object-cover" />
                        {/* <div className='GradientLayer absolute top-0 left-0 w-full h-[50%] bg-linear-to-b from-[#86bcde] to-[#ffffff]/0'></div> */}
                    </div>

                    <div className="rightimage w-[140px] h-[140px] sm:w-[180px] sm:h-[180px] md:w-[230px] md:h-[230px] lg:w-[300px] lg:h-[300px] overflow-hidden rounded-[20px]">
                        <img src={pic3} className="w-full h-full object-cover" />
                    </div>

                    <div className="rightimage w-[140px] h-[140px] sm:w-[180px] sm:h-[180px] md:w-[230px] md:h-[230px] lg:w-[300px] lg:h-[300px] overflow-hidden rounded-[20px]">
                        <img src={pic4} className="w-full h-full object-cover" />
                    </div>

                    <div className="rightimage w-[140px] h-[140px] sm:w-[180px] sm:h-[180px] md:w-[230px] md:h-[230px] lg:w-[300px] lg:h-[300px] overflow-hidden rounded-[20px]">
                        <img src={pic5} className="w-full h-full object-cover" />
                    </div>
                </div>
            </div>

        </div>
    )
}

export default FifthSection