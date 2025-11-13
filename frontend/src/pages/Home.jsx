import React from 'react'
import Navbar from '../components/Navbar'
import Banner from '../components/Banner'
import SecondSection from '../components/SecondSection'
import ThirdSection from '../components/ThirdSection'
import FourthSection from '../components/FourthSection'
import FifthSection from '../components/FifthSection'
import Footer from '../components/Footer'

const Home = () => {
    return (
        <div className='md:px-10 px-4'>
            <Navbar />
            <Banner />
            <SecondSection/>
            <ThirdSection/>
            <FourthSection/>
            <FifthSection/>
            <Footer/>
        </div>
    )
}

export default Home