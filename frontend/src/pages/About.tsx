import React from 'react'
import { CircleCheck, Quote, ArrowRight, Heart, Users, Wrench } from 'lucide-react'

const About = () => {
    return (
        <div>
            <section className="relative w-full min-h-[650px] bg-cover bg-center overflow-hidden rounded-b-[50%_12%]"
                style={{
                    backgroundImage: "url('https://images.openai.com/static-rsc-4/zhxh6L4Yegzbytl8C0YpY8Ip_Zm_pEw88Uy2EsUJUFAiLIeVLqnmVRHvfK6ZG_kwN0_CZTvZZYkL2v6i2wDJ4q_DdHN7AKF-XaGGCBhupLKlyL3zE0wB_YJpmAljHgR9D81_rRlloyYcRs6TExD5GuZd0AfICsiJqoIKRfJkWE8qymOwBS-ezog6I1ZJwdsC?purpose=fullsize')",
                }}>
                <div className='w-full flex justify-center'>
                    <div className=" lg:w-1/2 w-full h-full pt-40 text-center p-10 lg:pl-20">


                        <span className="text-7xl font-extrabold tracking-tight text-white">
                            RIDE <span className='text-red-500'>BEYOND</span>  <br />
                            LIMITS
                        </span>

                        <br />

                        <span className="text-xl  font-semibold tracking-tight text-white">
                            Experience the thrill of the open road with our premium collection of performance bikes. Engineered for speed, designed for comfort.
                        </span>
                    </div>

                </div>
            </section>
            <section >
                <div className='flex sm:pb-10 flex-col lg:flex-row  '>
                    <div className=' relative p-15 lg:pl-40 w-full lg:w-1/2 '>
                        <img
                            src="https://images.openai.com/static-rsc-4/zhxh6L4Yegzbytl8C0YpY8Ip_Zm_pEw88Uy2EsUJUFAiLIeVLqnmVRHvfK6ZG_kwN0_CZTvZZYkL2v6i2wDJ4q_DdHN7AKF-XaGGCBhupLKlyL3zE0wB_YJpmAljHgR9D81_rRlloyYcRs6TExD5GuZd0AfICsiJqoIKRfJkWE8qymOwBS-ezog6I1ZJwdsC?purpose=fullsize"
                            alt="image"
                            className="w-full h-[650px] object-cover object-center rounded-[40px]"
                        />

                        {/* White floating box */}
                        <div className="absolute bottom-[100px] m-5 -right-0 bg-white 
                        p-6 rounded-3xl shadow-lg">
                            <h3 className="text-3xl font-bold text-red-500">10+</h3>
                            <p className="text-gray-500">Years of excellence in servicing <br /> and selling premium bikes.</p>
                        </div>
                    </div>
                    <div className='w-full px-10 pt-10 my-auto  flex  flex-col  lg:w-1/2 '>
                        <span className='font-extrabold  text-5xl '>More Than Just a <span className='text-red-500'> Bike Shop</span></span>
                        <br />
                        <span className="text-xl font-light tracking-tighter my-10 text-gray-500 tracking-wideset">
                            Boatrider is a trusted dealer and distributor of premium bicycles and bikes with over 10 years of industry experience. Built on passion, performance, and perseverance, Boatrider stands for quality, reliability, and customer satisfaction. What began as a focused initiative to deliver world-class bicycles has grown into a complete destination for riders of all ages and skill levels.
                            <br /><br />
                            We believe cycling is more than transport—it’s a lifestyle, fitness choice, and passion. By partnering with reputed brands, we ensure products that meet international standards in design, durability, and safety while adapting to evolving rider needs and trends.
                        </span>
                        <div className="grid pb-3 grid-cols-2 gap-5 justify-items-start">


                            <div className="flex items-start gap-3">
                                <CircleCheck size={28} className="text-red-500 shrink-0" />

                                <p className=" text-md leading-6">
                                    Premium Brands Only
                                </p>
                            </div>
                            <div className="flex items-start gap-3">
                                <CircleCheck size={28} className="text-red-500 shrink-0" />

                                <p className=" text-md leading-6">
                                    Expert Mechanics
                                </p>
                            </div>
                            <div className="flex items-start gap-3">
                                <CircleCheck size={28} className="text-red-500 shrink-0" />

                                <p className=" text-md leading-6">
                                    Lifetime Support
                                </p>
                            </div>
                            <div className="flex items-start gap-3">
                                <CircleCheck size={28} className="text-red-500 shrink-0" />

                                <p className=" text-md leading-6">
                                    Community Events
                                </p>
                            </div>

                        </div>


                        <a
                            style={{ color: "white" }}
                            href=""
                            className="self-start  flex items-center gap-4 bg-black text-blue-200 hover:bg-red-600 hover:text-white px-10 py-4 rounded-full text-lg font-semibold transition"
                        >
                            Get in Touch
                            <ArrowRight size={24} />
                        </a>

                    </div>
                </div>
            </section>
            <section className="relative px-10 pt-10 pb-10 lg:px-10 lg:pt-10 min-h-[500px] border-t border-gray-200 lg:m-20 overflow-hidden bg-white">

                {/* Red glow at top right */}
                <div
                    className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full blur-[100px]"
                    style={{ backgroundColor: 'rgba(247, 211, 211, 0.35)' }}
                />

                {/* Content */}
                <div className='flex flex-col lg:flex-row py-auto  relative'>
                    <div className=' relative lg:pl-10 pt-10  w-full lg:w-8/20  '>
                        <img
                            src="https://images.openai.com/static-rsc-4/zhxh6L4Yegzbytl8C0YpY8Ip_Zm_pEw88Uy2EsUJUFAiLIeVLqnmVRHvfK6ZG_kwN0_CZTvZZYkL2v6i2wDJ4q_DdHN7AKF-XaGGCBhupLKlyL3zE0wB_YJpmAljHgR9D81_rRlloyYcRs6TExD5GuZd0AfICsiJqoIKRfJkWE8qymOwBS-ezog6I1ZJwdsC?purpose=fullsize"
                            alt="image"
                            className="w-full h-[600px] object-cover object-center rounded-[40px]"
                        />

                        {/* Red floating box */}
                        <div className="absolute -top-0 right-9 lg:-right-5 z-20 bg-red-500
    p-6 rounded-3xl shadow-lg animate-float">
                            <Quote size={40} className="text-white" />
                        </div>
                    </div>
                    <div className='w-full px-10 pt-10 lg:pt-0  flex  flex-col  lg:w-12/20 '>
                        <span className='font-extrabold  text-5xl '>Trust is our <span className='text-red-500'> Most Valuable </span> Asset</span>
                        {/* Highlighted Quote */}
                        <div className="border-l-4 border-red-600 pl-8 my-9">
                            <p className="text-xl md:text-2xl italic font-semibold text-gray-700 leading-relaxed">
                                "At the heart of Boatrider’s success is a clear
                                vision and strong leadership. We believe that
                                trust is the most valuable asset in any business.
                                From the very beginning, the focus has been on
                                building long-term relationships rather than
                                short-term gains."
                            </p>
                        </div>

                        {/* Description */}
                        <div className="space-y-6 text-gray-600 text-base md:text-lg leading-relaxed text-justify">

                            <p>
                                "Over the last 10 years, Boatrider has been driven
                                by one simple principle—deliver the best, without
                                compromise. Every bicycle or bike that carries our
                                name reflects our commitment to quality, safety,
                                and customer satisfaction. We have witnessed the
                                cycling culture grow and evolve, and we are proud
                                to be a part of that journey."
                            </p>

                            <p>
                                "Our goal is not just to sell products, but to
                                inspire healthier, more active lifestyles and a
                                deeper connection with riding."
                            </p>

                            <p className="font-bold italic text-gray-900">
                                We aim the vision of continues to guide Boatrider
                                toward innovation, expansion, and excellence,
                                while staying rooted in integrity and customer-first
                                values.
                            </p>

                        </div>

                    </div>
                </div>


            </section>
            <section className="flex justify-center flex-col md:flex-row bg-gray-900 items-center p-12 gap-14 text-gray-400">
                <div className='flex items-center flex-col'>
                    <p className='font-extrabold text-5xl'>3,000+</p>
                    <p className='pt-4 text-sm'>BIKES SOLD</p>
                </div>
                <div className="hidden md:block h-10 border-l border-gray-400"></div>

                <div className='flex items-center flex-col'>
                    <p className='font-extrabold text-5xl'>50+</p>
                    <p className='pt-4 text-sm'>BRANDS</p>
                </div>

                <div className="hidden md:block h-10 border-l border-gray-400"></div>

                <div className='flex items-center flex-col'>
                    <p className='font-extrabold text-5xl'>12,000+</p>
                    <p className='pt-4 text-sm'>HAPPY RIDERS</p>
                </div>
            </section>
            <section className="w-full bg-gray-50 py-16 px-5 lg:px-16">

                {/* Heading */}
                <div className="text-center mb-10">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
                        Meet The <span className="text-red-600">Pros</span>
                    </h2>

                    <p className="text-gray-500 text-base md:text-xl mt-4">
                        The passionate individuals behind Boat Rider who make every ride possible.
                    </p>
                </div>

                {/* Team Cards */}
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-8">
                    <div
                        className="relative h-[480px] md:h-[485px] overflow-hidden rounded-[25px] group"
                    >
                        {/* Background Image */}
                        <img
                            src="https://images.unsplash.com/photo-1542596594-649edbc13630?q=80&w=2574&auto=format&fit=crop"
                            alt="Alex Rivera"
                            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Dark Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                        {/* Member Details */}
                        <div className="absolute bottom-8 left-8">
                            <p className="text-red-500 font-bold text-sm md:text-base mb-2">
                                Head Mechanic
                            </p>

                            <h3 className="text-white text-2xl font-bold">
                                Alex Rivera
                            </h3>
                        </div>

                    </div>
                    <div
                        className="relative h-[480px] md:h-[485px] overflow-hidden rounded-[25px] group"
                    >
                        {/* Background Image */}
                        <img
                            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2670&auto=format&fit=crop"
                            alt="Sarah Chen"
                            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Dark Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                        {/* Member Details */}
                        <div className="absolute bottom-8 left-8">
                            <p className="text-red-500 font-bold text-sm md:text-base mb-2">
                                Pro Cyclist & Consultant
                            </p>

                            <h3 className="text-white text-2xl font-bold">
                                Sarah Chen
                            </h3>
                        </div>

                    </div>
                    <div
                        className="relative h-[480px] md:h-[485px] overflow-hidden rounded-[25px] group"
                    >
                        {/* Background Image */}
                        <img
                            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2574&auto=format&fit=crop"
                            alt="Mike Ross"
                            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Dark Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                        {/* Member Details */}
                        <div className="absolute bottom-8 left-8">
                            <p className="text-red-500 font-bold text-sm md:text-base mb-2">
                                Store Manager
                            </p>

                            <h3 className="text-white text-2xl font-bold">
                                Mike Ross
                            </h3>
                        </div>

                    </div>


                </div>
            </section>
            <section className="bg-white px-4 py-8 sm:px-8 lg:px-20">

                {/* Feature Cards */}
                <div className="max-w-7xl pb-10 mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">


                    <div className="rounded-3xl border border-gray-200 bg-gray-50 hover:bg-black p-8">
                        <Wrench size={55} className="text-red-600" />

                        <h3 className="mt-8 text-xl font-bold text-gray-900 hover:text-white">
                            Expert Service
                        </h3>

                        <p className="mt-4 text-md text-gray-500 leading-relaxed">
                            Our certified technicians ensure your bike performs at its peak, handling everything from tune-ups to custom builds.
                        </p>
                    </div>
                    <div className="rounded-3xl border border-gray-200 bg-gray-50 hover:bg-black p-8">
                        <Heart size={55} className="text-red-600" />

                        <h3 className="mt-8 text-xl font-bold text-gray-900 hover:text-white">
                            Passion Driven
                        </h3>

                        <p className="mt-4 text-md text-gray-500 leading-relaxed">
                            We don't just work here; we ride here. Our passion for cycling drives every recommendation we make.                                </p>
                    </div>
                    <div className="rounded-3xl  border border-gray-200 bg-gray-50 hover:bg-black p-8">
                        <Users size={55} className="text-red-600" />

                        <h3 className="mt-8 text-xl font-bold text-gray-900 hover:text-white">
                            Community Focused
                        </h3>

                        <p className="mt-4 text-md text-gray-500 leading-relaxed">
                            From group rides to charity events, we're committed to building a stronger, healthier cycling community.                        </p>
                    </div>

                </div>

                {/* Quote Banner */}
                <div
                    className="relative  max-w-7xl mx-auto min-h-[500px] rounded-3xl overflow-hidden bg-cover bg-center flex items-center justify-center px-6 py-16 text-center"
                    style={{
                        backgroundImage: "url('https://images.openai.com/static-rsc-4/zhxh6L4Yegzbytl8C0YpY8Ip_Zm_pEw88Uy2EsUJUFAiLIeVLqnmVRHvfK6ZG_kwN0_CZTvZZYkL2v6i2wDJ4q_DdHN7AKF-XaGGCBhupLKlyL3zE0wB_YJpmAljHgR9D81_rRlloyYcRs6TExD5GuZd0AfICsiJqoIKRfJkWE8qymOwBS-ezog6I1ZJwdsC?purpose=fullsize')"
                    }}
                >
                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-black/50"></div>

                    {/* Content */}
                    <div className="relative flex flex-col items-center">

                        <span className="bg-white rounded-full px-7 py-2 text-sm text-gray-900">
                            Get Started Today
                        </span>

                        <h2 className="mt-10 text-5xl sm:text-2xl lg:text-5xl font-bold text-white leading-tight">
                            "Life is like riding a bicycle.
                            <br />
                            To keep your balance, you must keep moving."
                        </h2>

                        <p className="p-5 text-xl text-gray-300">
                            — Albert Einstein
                        </p>

                        <a
                            href=""
                            className="mt-10 flex items-center gap-4 bg-red-600 hover:bg-red-700 !text-white px-10 py-4 rounded-full text-lg font-semibold transition"
                        >
                            Start Your Journey
                            <ArrowRight size={24} />
                        </a>

                    </div>
                </div>

            </section>
        </div>
    )
}

export default About