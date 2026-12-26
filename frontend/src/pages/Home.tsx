import React from 'react'
import { Link } from 'react-router-dom'
import { useRef } from 'react';
import ShopByCategory from '../components/bikes/ShopByCategory';
import Brands from '../components/bikes/Brands';
import { BadgeCheck, PersonCycling, DiagramSankey, CircleArrowUpRightExit } from 'lucide-react'

const Home = () => {


    return (
        <>
            <div className="relative w-full h-screen overflow-hidden">

                {/* Background Video */}
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src="https://server.boatridersports.in/media/home_slider_videos/WhatsApp_Video_2026-01-26_at_1.48.58_PM.mp4" type="video/mp4" />
                </video>

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/50"></div>

                {/* Content */}
                <div className="relative z-10 lg:w-1/2 w-full h-full flex flex-col justify-center p-10 lg:pl-20">

                    <span className="text-xl font-semibold text-gray-100">
                        CINEMATIC EXPERIENCE
                    </span>

                    <span className="text-7xl font-extrabold tracking-tight text-white">
                        RIDE BEYOND <br />
                        LIMITS
                    </span>

                    <br />

                    <p className="text-xl font-semibold tracking-tight text-white">
                        Experience the thrill of the open road with our premium collection of performance bikes. Engineered for speed, designed for comfort.
                    </p>

                    <div className="pt-12">
                        <Link to="/">
                            <span className="rounded-full bg-white px-7 py-4 font-bold text-black">
                                Shop Now
                            </span>
                        </Link>

                        <Link to="/">
                            <span className="px-4 font-semibold text-white">
                                OUR STORY
                            </span>
                        </Link>
                    </div>

                </div>
            </div>


            {/* image carousal */}
            <ShopByCategory />
            <hr className="border-t-2 border-dashed border-gray-200 " />
            <br />
            <Brands />
            {/* why choose us */}
            <section className='bg-black'>
                <div className='lg:flex '>
                    <div className="lg:w-1/2 w-full  flex flex-col justify-center  lg:pr-10 lg:pl-40  pl-20 p-15">
                        <span className='font-semibold text-gray-500 tracking-widest'>WHY CHOOSE US</span>

                        <span className="text-5xl font-extrabold tracking-tight text-white">
                            EXPERT CARE AND RELIABLE SERVICE
                            FOR EVERY RIDE YOU TAKE!
                        </span>
                        <br />
                        <span className="text-xl font-light tracking-tighter  text-gray-500 tracking-wideset">
                            Boatrider is a trusted distributor and retail shop of premium bicycles, offering world-class brands, high-performance models, and expert service for cycling enthusiasts and professionals alike.
                        </span>

                        <div >

                            <div className="mx-auto flex max-w-7xl items-center gap-4  py-5 ">

                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-500">
                                    <PersonCycling size={29} className="text-white" />
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-white">
                                        Premium Bikes Brands
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-400">
                                        Curated selection of world-class, high-performance bicycles.
                                    </p>
                                </div>

                            </div>
                            <div className="mx-auto flex max-w-7xl items-center gap-4  py-5 ">

                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-400">
                                    <DiagramSankey size={29} className="text-white" />
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-white">
                                        Authorized Distributor
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-400">
                                        Genuine products backed by official manufacturer warranties.
                                    </p>
                                </div>

                            </div>
                            <div className="mx-auto flex max-w-7xl items-center gap-4  py-5 ">

                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-pink-700">
                                    <CircleArrowUpRightExit size={29} className="text-white" />
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-white">
                                        Expert Guidance
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-400">
                                        Professional advice to match riders with perfect bicycles.
                                    </p>
                                </div>

                            </div>
                            <div className="mx-auto flex max-w-7xl items-center gap-4  py-5 ">

                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-500">
                                    <BadgeCheck size={29} className="text-white" />
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-white">
                                        Trusted Retail Experience
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-400">
                                        Quality, reliability, and customer satisfaction guaranteed.
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>
                    <div className='hidden lg:flex lg:w-1/2 p-20 ' >
                        <div className="w-full lg:flex lg:items-stretch overflow-hidden">
                            <img
                                src="https://boatridersports.in/1000x667px%20home%20page%20why%20us.jpg.jpeg"
                                alt="Banner"
                                className="w-fullh-full object-cover rounded-xl"

                            />
                        </div>
                    </div>
                </div>

            </section>
        </>
    )
}

export default Home