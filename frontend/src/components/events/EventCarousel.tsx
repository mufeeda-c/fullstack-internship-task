import React from 'react'
import { useEffect ,useState } from 'react'


const slides = [
    {
        image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1920&q=80",
        title: "Upcoming Events",
        text: "Join our community rides, races, and workshops across Kerala",
        buttoncontent: "Register Now",
        redirectUrl: ''
    },
    {
        image: "https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=1920&q=80",
        title: "Mountain Adventures",
        text: "Experience thrilling trails and breathtaking views of Wayanad Ghats",
        buttoncontent: "Explore Events",
        redirectUrl: ''

    },
    {
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80",
        title: "Competative Racing",
        text: "Test your limits in our championship closed-circuit criteriums",
        buttoncontent: "View Races",
        redirectUrl: ''
    },
];

const EventCarousel = () => {
    const [current, setCurrent] = useState(0);


    // Automatic slide change
    useEffect(() => {
        const timer = setTimeout(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 4000);

        return () => clearTimeout(timer);
    }, [current]);

    return (
        <div>
             <section className="relative w-full h-screen overflow-hidden bg-gray-900">

                {/* Background Images */}
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${index === current ? "opacity-100" : "opacity-0"
                            }`}
                        style={{ backgroundImage: `url(${slide.image})` }}
                    />
                ))}

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/50"></div>

                {/* Heading, Description and Button */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 text-white">

                    <h1 className="text-4xl md:text-7xl font-bold">
                        {slides[current].title}
                    </h1>

                    <p className="mt-6 p-5 text-lg md:text-2xl">
                        {slides[current].text}
                    </p>

                    <a
                        href={slides[current].redirectUrl || "/events"}
                        className="p-5"
                    >
                        <span className="mt-8  inline-flex rounded-xl bg-white px-10 py-4 font-semibold text-black hover:bg-gray-200 transition">
                            {slides[current].buttoncontent ? slides[current].buttoncontent : "View Events"}
                        </span>
                    </a>

                </div>

                {/* Navigation Dots */}
                <div className="absolute bottom-8 left-0 w-full flex justify-center items-center gap-3 z-20">

                    {slides.map((slide, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            className={`rounded-full transition-all duration-500 ${index === current
                                ? "w-8 h-3 !bg-white"
                                : "w-3 h-3 !bg-white/40 hover:bg-white"
                                }`}
                        />
                    ))}

                </div>

            </section>
        </div>
    )
}

export default EventCarousel