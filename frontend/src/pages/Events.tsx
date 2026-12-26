import {  useState } from "react";
import {
     ArrowRight, } from "lucide-react";
import EventCarousel from "../components/events/EventCarousel";
import RidesAndEvents from "../components/events/ridesAndEvents";





const Events = () => {
    
    return (
        <div className="bg-[#fafafa]">
           <EventCarousel/>
           <RidesAndEvents/>
            <section>
                <div
                    className="relative  max-w-full bg-gray-950 mx-auto min-h-[500px] overflow-hidden bg-cover bg-center flex items-center justify-center px-6 py-16 text-center"
                    
                >
                   

                    {/* Content */}
                    <div className="relative flex flex-col items-center">

                        <span className="rounded-full border border-red-500 bg-gray-900 font-semibold px-2 py-1 text-xs text-red-400">
                            CUSTOM CYCLING EVENTS
                        </span>

                        <h2 className="mt-10 text-5xl sm:text-2xl lg:text-5xl font-extrabold text-white leading-tight">
                           
                            Want to Host a Group or Coporate <br/> Ride?
                        </h2>

                        <p className="p-5 text-lg text-white">
                           We organize custom corporate wellness rides, charity rallies, school clinics, and <br />
                           private group cycling tours with full technical and safety support.
                        </p>

                        <a
                            href=""
                            className="mt-10 flex items-center gap-4 bg-red-600 hover:bg-red-700 !text-white px-10 py-4 rounded-full text-lg font-semibold transition"
                        >
                            Contact Our Events Team 
                            <ArrowRight size={24} />
                        </a>

                    </div>
                </div>

            </section>
        </div>
    )
}

export default Events