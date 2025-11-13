import React from 'react'
import Navbar from '../components/Navbar'
import Banner from '../components/Banner'
import SecondSection from '../components/SecondSection'
import ThirdSection from '../components/ThirdSection'
import FourthSection from '../components/FourthSection'

const Home = () => {
    return (
        <div className='md:px-10 px-4'>
            <Navbar />
            <Banner />
            <SecondSection/>
            <ThirdSection/>
            <FourthSection/>
        </div>
    )
}

export default Home