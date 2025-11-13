import React from 'react'
import air2 from '../assets/air2.jpg'
import air3 from '../assets/air3.jpg'
import air4 from '../assets/air4.jpeg'
import air5 from '../assets/air5.jpg'
import air6 from '../assets/air6.jpg'
import air7 from '../assets/air7.jpeg'
import air8 from '../assets/air8.jpg'
import qatar from '../assets/qatar.jpeg'
import emirate from '../assets/emirate.jpg'
import etihad from '../assets/etihad.png'
import air9 from '../assets/air9.jpg'
import air10 from '../assets/air10.jpg'
import air11 from '../assets/air11.jpg'
import Slider from 'react-slick'
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
const FourthSection = () => {
  const buttons = ["Trekking Adventure", "Air Exploration", "Culturel Insights Tour", "Sunrise View"]

  const settings = {
    dots: false,
    infinite: true,
    speed: 4000,            // long transition duration
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,       // no delay between slides
    cssEase: "linear",      // constant motion
    arrows: false,
    pauseOnHover: false,    // optional
    responsive: [
      {
        breakpoint: 1280,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };


  return (
    <div className='MainContainer md:flex flex-col items-center w-full h-screen mt-14'>
      <div className='TopContainer flex flex-col items-center justify-center w-full gap-5'>
        <h1 className="font-Poppins md:text-6xl text-3xl text-center md:text-center w-full md:w-[80%] font-medium leading-snug">
          Our tour package guarantees a smooth and unforgettable adventure.
        </h1>
        <div className='TopBoxButtons w-auto flex items-center justify-center md:gap-5 gap-2 flex-wrap'>
          {
            buttons.map((item, index) => (
              <button key={index}
                className='font-Poppins md:px-5 px-3 py-2 text-xs md:text-sm bg-gray-100 border border-gray-300 text-gray-400 rounded-full cursor-pointer hover:bg-[#eee067] transition duration-300 hover:text-white ease-in-out'>{item}</button>
            ))
          }
        </div>
      </div>

      {/* bottom container */}
      <div className='BottomContainer w-full'>
        <Slider {...settings} className='mt-10'>
          {/* 1 */}
          <div className='md:w-[320px] md:h-[410px] w-[220px] h-[310px] rounded-[30px] overflow-hidden mt-10'>
            <img src={air2} className='w-full h-full object-cover' />
          </div>
          {/* 2 */}
          <div className='md:w-[320px] md:h-[410px] w-[220px] h-[310px]  rounded-[30px] overflow-hidden'>
            <img src={air8} className='w-full h-full object-cover' />
          </div>
          {/* 3 */}
          <div className='md:w-[320px] md:h-80 w-[220px] h-[220px] rounded-[30px] overflow-hidden'>
            <img src={emirate} className='w-full h-full object-cover' />
          </div>
          {/* 4 */}
          <div className='md:w-[320px] md:h-[410px] w-[220px] h-[310px]  rounded-[30px] overflow-hidden mt-10'>
            <img src={etihad} className='w-full h-full object-cover' />
          </div>
          {/* 5 */}
          <div className='md:w-[320px] md:h-[410px] w-[220px] h-[310px]  rounded-[30px] overflow-hidden'>
            <img src={air6} className='w-full h-full object-cover' />
          </div>
          {/* 6 */}
          <div className='md:w-[320px] md:h-80 w-[220px] h-[220px] rounded-[30px] overflow-hidden mt-10'>
            <img src={qatar} className='w-full h-full object-cover' />
          </div>
          {/* 7 */}
          <div className='md:w-[320px] md:h-[410px] w-[220px] h-[310px]  rounded-[30px] overflow-hidden'>
            <img src={air10} className='w-full h-full object-cover' />
          </div>
          {/* 8 */}
          <div className='md:w-[320px] md:h-[410px] w-[220px] h-[310px]  rounded-[30px] overflow-hidden'>
            <img src={air9} className='w-full h-full object-cover' />
          </div>
          {/* 9 */}
          <div className='md:w-[320px] md:h-[410px] w-[220px] h-[310px]  rounded-[30px] overflow-hidden mt-10'>
            <img src={air4} className='w-full h-full object-cover' />
          </div>
          {/* 10 */}
          <div className='md:w-[320px] md:h-80 w-[220px] h-[220px] rounded-[30px] overflow-hidden'>
            <img src={air11} className='w-full h-full object-cover' />
          </div>
          {/* 11 */}
          <div className='md:w-[320px] md:h-[410px] w-[220px] h-[310px]  rounded-[30px] overflow-hidden'>
            <img src={air3} className='w-full h-full object-cover' />
          </div>
          {/* 12 */}
          <div className='md:w-[320px] md:h-[410px] w-[220px] h-[310px]  rounded-[30px] overflow-hidden'>
            <img src={etihad} className='w-full h-full object-cover' />
          </div>
        </Slider>
      </div>
    </div>
  )
}

export default FourthSection