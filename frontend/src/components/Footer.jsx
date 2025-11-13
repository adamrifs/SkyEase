import React from 'react'
import { Plane } from 'lucide-react';
const Footer = () => {
    return (
        <footer className="bg-black text-white p-6 sm:p-10 rounded-[30px] max-w-full mx-auto mb-6 font-Poppins mt-8">

            {/* Top Section */}
            <div className="mb-8 md:mb-12">
                {/* Adjusted text size for small screens (text-3xl sm:text-5xl) */}
                <h1 className="text-3xl sm:text-5xl font-bold mb-2">
                    Popular with travelers from <span className="text-gray-400">United States</span>
                </h1>
                <p className="text-gray-400 text-base sm:text-lg">
                    Join us for an unforgettable Mount Bromo adventure
                </p>
            </div>

            {/* Divider Line */}
            <hr className="border-gray-700 mb-8 md:mb-12" />

            {/* Middle Section: Logo, Links, and Info */}
            <div className="flex flex-col md:flex-row justify-between mb-10 md:mb-16">

                {/* Left Column: Logo & Description (Adjusted width to w-full md:w-1/3 lg:w-1/4) */}
                <div className="w-full md:w-1/3 lg:w-1/4 mb-8 md:mb-0">
                    <div className="flex items-center space-x-2 mb-4">
                        <div className="bg-yellow-500 p-2 rounded-full">
                            <Plane className="text-black text-xl" />
                        </div>
                        <span className="text-xl font-bold">SkyEase</span>
                    </div>
                    <p className="text-gray-400 mb-2 max-w-xs text-sm"> {/* Reduced text size */}
                        This guide explains how Thour Flights meets your daily flight needs.
                    </p>
                    <a href="#" className="text-white font-semibold hover:text-yellow-500 transition duration-300 text-sm">
                        More About us
                    </a>
                </div>

                {/* Right Columns: Navigation Links (KEY CHANGE: added flex-wrap and adjusted spacing) */}
                <div className="flex flex-wrap md:flex-nowrap gap-4 md:space-x-8 lg:space-x-12 text-base md:text-lg text-gray-400 font-semibold">
                    <a href="#" className="hover:text-white transition duration-300 whitespace-nowrap">Home</a>
                    <a href="#" className="hover:text-white transition duration-300 whitespace-nowrap">Flight Details</a>
                    <a href="#" className="hover:text-white transition duration-300 whitespace-nowrap">TravelPlan</a>
                    <a href="#" className="hover:text-white transition duration-300 whitespace-nowrap">Package</a>
                    <a href="#" className="hover:text-white transition duration-300 whitespace-nowrap">FAQ</a>
                </div>
            </div>

            {/* Bottom Section: Contact, Company, Location (using Grid) */}
            {/* KEY CHANGE: grid-cols-1 for mobile, md:grid-cols-3 for tablet/desktop */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 text-gray-400">

                {/* Contact Us */}
                <div>
                    <h4 className="text-white text-lg font-bold mb-4">Contact Us</h4>
                    <p>+1 92 9993 4955</p>
                    <p>hello@olack.agency</p>
                </div>

                {/* Company & Legals */}
                <div>
                    <h4 className="text-white text-lg font-bold mb-4">Company & Legals</h4>
                    <ul className="space-y-1">
                        <li><a href="#" className="hover:text-white">About Us</a></li>
                        <li><a href="#" className="hover:text-white">Term of Services</a></li>
                        <li><a href="#" className="hover:text-white">License</a></li>
                    </ul>
                </div>

                {/* Location */}
                <div>
                    <h4 className="text-white text-lg font-bold mb-4">Location</h4>
                    <address className="not-italic">
                        Mount Bromo Sunrise Tours <br />
                        Jl. Raya Bromo No 123 <br />
                        Probolinggo, East Java, Indonesia 67254
                    </address>
                </div>
            </div>

            {/* Copyright */}
            <div className="mt-8 md:mt-12 text-gray-500 text-sm">
                2026 Developed by <span className='text-red-600 text-lg'>A</span>dam
            </div>
        </footer>
    )
}

export default Footer