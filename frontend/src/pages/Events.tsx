import { useEffect, useState } from "react";
import EventRegistrationModal from "../components/EventRegistrationModal";
import {
    Award, Users, Calendar, Filter, Search, Sparkles, Clock, MapPin, CheckCircle2, ArrowRight, Route,
} from "lucide-react";
import { GiPathDistance } from "react-icons/gi";

type Category = "community" | "mountain" | "races" | "workshops";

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
const FILTERS = [
    { key: "all", label: "All Events" },
    { key: "community", label: "Community Rides" },
    { key: "mountain", label: "Mountain & Trail" },
    { key: "races", label: "Races & Speed" },
    { key: "workshops", label: "Workshops" },
] as const;

const events = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800",
        category: "community",
        title: "Morning Cycling Ride",
        subtitle: "Community Cycling",
        date: "30-10-2026",
        time: "10:00 AM - 8:00 PM",
        location: "Kozhikode",
        distance: 55,
        difficulty: "Beginner Friendly",
        price: "Free Entry",
        description: "Registration Open",
        filled: 1,
        total: 50,
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=800",
        category: "mountain",
        title: "Mountain Adventure",
        subtitle: "Wayanad Cycling",
        date: "15-11-2026",
        time: "6:00 AM - 12:00 PM",
        location: "Wayanad",
        distance: 40,
        difficulty: "Intermediate",
        price: "Paid Entry",
        description: "Limited Seats",
        filled: 20,
        total: 50,
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
        category: "races",
        title: "Cycling Championship",
        subtitle: "Speed Racing",
        date: "20-11-2026",
        time: "8:00 AM - 2:00 PM",
        location: "Kochi",
        distance: 30,
        difficulty: "Advanced",
        price: "Paid Entry",
        description: "Registration Open",
        filled: 35,
        total: 50,
    },

];

const Events = () => {
    const [current, setCurrent] = useState(0);
    const [active, setActive] = useState<Category | "all">("all");
    const [query, setQuery] = useState("");
    type EventItem = (typeof events)[number];
    const [selectedEvent, setSelectedEvent] =
        useState<EventItem | null>(null);

    const filteredEvents = events.filter((event) => {

        const matchesCategory =
            active === "all" || event.category === active;

        const matchesSearch =
            event.title.toLowerCase().includes(query.toLowerCase()) ||
            event.location.toLowerCase().includes(query.toLowerCase());

        return matchesCategory && matchesSearch;
    });
    console.log("Filtered Events:", filteredEvents); // Debugging line

    // Automatic slide change
    useEffect(() => {
        const timer = setTimeout(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 4000);

        return () => clearTimeout(timer);
    }, [current]);
    const onResetFilters = () => {
        setActive("all");
        setQuery("");
    };
    return (
        <div className="bg-[#fafafa]">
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
                                ? "w-8 h-3 bg-white"
                                : "w-3 h-3 bg-white/40 hover:bg-white"
                                }`}
                        />
                    ))}

                </div>

            </section>
            <section className="flex justify-center flex-col md:flex-row bg-black items-center p-12 gap-14 text-white">
                <div className='flex items-center flex-col'>
                    <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl bg-blue-400">
                        <Calendar size={32} className="text-white" />
                    </div>

                    <p className='p-4 font-extrabold text-6xl'>804</p>
                    <p className=' text-sm'>RIDES & EVENTS</p>
                </div>

                <div className='flex items-center flex-col'>
                    <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl bg-purple-400">
                        <Users size={32} className="text-white" />
                    </div>

                    <p className='p-4 font-extrabold text-6xl'>3,267</p>
                    <p className=' text-sm'>USERS JOINED</p>
                </div>


                <div className='flex items-center flex-col'>
                    <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl bg-orange-400">
                        <GiPathDistance size={32} className="text-white" />
                    </div>

                    <p className='p-4 font-extrabold text-6xl'>30 kms</p>
                    <p className=' text-sm'>DISTANCE COVERED</p>
                </div>


                <div className='flex items-center flex-col'>
                    <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl bg-green-400">
                        <Award size={32} className="text-white" />
                    </div>

                    <p className='p-4 font-extrabold text-6xl'>70</p>
                    <p className=' text-sm'>TOTAL WINNERS</p>
                </div>
            </section>
            <section className="w-full bg-[#fafafa]   sm:px-6">
                <div className="mx-auto  pt-15 px-20 ">
                    <span className="inline-flex items-center gap-2 rounded-full bg-yellow-50 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-[#e7000b]">
                        <Sparkles className="h-4 w-4" />
                        Cycling Calendar 2026-2027
                    </span>

                    <h1 className="mt-4 text-xl pt-5 font-black tracking-tight text-zinc-900 sm:text-6xl">
                        Our Rides &amp; Events
                    </h1>
                    <div className="w-full flex flex-col lg:flex-row py-5 ">
                        <div className="lg:w-4/7 w-full ">
                            <p className="mt-4  w-3/4 text-md leading-relaxed text-zinc-600 ">
                                Discover exciting cycling events, from coastal dawn cruises to
                                competitive races and technical workshops.
                            </p>
                        </div>
                        <div className="lg:w-3/7 w-full ">
                            <div className="relative w-full shrink-0 md:w-[360px]">
                                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />

                                <input
                                    type="search"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search by title, location..."
                                    className="w-full rounded-full border border-zinc-200 bg-white py-2 pl-12 pr-4 text-lg text-zinc-800 shadow-sm outline-none placeholder:text-zinc-400 focus:border-[#e7000b] focus:ring-2 focus:ring-red-100"
                                />
                            </div>
                        </div>
                    </div>

                </div>
            </section>
            {/* filtering part */}
            <div className="mt-12  bg-[#fafafa]  px-25 flex items-center gap-3 overflow-x-auto pb-3">
                <Filter className="h-5 w-5 shrink-0 text-zinc-400" />

                {FILTERS.map(({ key, label }) => {
                    const selected = active === key;

                    const count =
                        key === "all"
                            ? events.length
                            : events.filter((event) => event.category === key).length;

                    return (
                        <button
                            key={key}
                            onClick={() => setActive(key)}
                            className={`flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-lg font-bold transition-colors ${selected
                                ? "border-orange-500 text-orange-500 shadow-lg shadow-orange-200"
                                : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300"
                                }`}
                        >
                            {label}

                            <span
                                className={`min-w-6 rounded-full px-1.5 text-sm ${selected ? "bg-orange-200" : "bg-zinc-100 text-zinc-500"
                                    }`}
                            >
                                {count}
                            </span>
                        </button>

                    );
                })}
            </div>
            {filteredEvents.length === 0 && (
                <section className="w-full  bg-[#fafafa] py-12 px-4 sm:px-6 lg:px-25">
                    <div className="mx-auto  rounded-3xl border border-gray-100 bg-white py-20 px-6 text-center shadow-[0_2px_15px_-3px_rgba(0,0,0,0.03)]">
                        <h2 className="text-base sm:text-lg font-bold text-gray-900">
                            No events found matching your filter
                        </h2>

                        <p className="mt-2 pb-2 text-xs sm:text-sm text-gray-500">
                            Try adjusting your search query or selecting a different category.
                        </p>

                        <button
                            type="button"
                            onClick={onResetFilters}
                            style={{ backgroundColor: '#000000', color: '#ffffff' }}
                            className="mt-6 inline-flex items-center justify-center rounded-full bg-black px-6 py-1 text-[11px] font-bold uppercase tracking-wider text-white transition hover:bg-gray-800 active:scale-95 cursor-pointer"
                        >
                            RESET FILTERS
                        </button>
                    </div>
                </section>
            )}
            <section>
                <div className="grid grid-cols-1 md:grid-cols-2 pb-15 lg:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-25">

                    {filteredEvents.map((event) => (

                        <div
                            key={event.id}
                            className="w-full overflow-hidden rounded-[24px] border border-gray-100 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition hover:-translate-y-1 hover:shadow-lg flex flex-col"
                        >

                            {/* IMAGE SECTION */}
                            <div className="relative h-56 w-full bg-gray-200 overflow-hidden">

                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="h-full w-full object-cover"
                                />

                                <span className="absolute top-3.5 left-3.5 rounded-full bg-[#ff5a1f] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                                    {event.category}
                                </span>

                                <span className="absolute top-3.5 right-3.5 rounded-full bg-black/75 px-3 py-1 text-[10px] font-semibold text-white">
                                    {event.price}
                                </span>

                                <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1 text-[11px] font-semibold text-white">
                                    <Route className="h-3.5 w-3.5 text-gray-300" />
                                    <span>{event.distance} km</span>
                                </span>

                                <span className="absolute bottom-3.5 right-3.5 rounded-full bg-black/75 px-3 py-1 text-[10px] font-semibold text-white">
                                    {event.difficulty}
                                </span>

                            </div>

                            {/* CARD BODY */}
                            <div className="p-5 flex-1 flex flex-col">

                                {/* CATEGORY */}
                                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#e11d48]">
                                    <Sparkles className="h-3.5 w-3.5" />
                                    <span>{event.category}</span>
                                </div>

                                {/* TITLE */}
                                <h3 className="mt-1.5 pb-2 text-xl font-extrabold text-gray-900 leading-snug">
                                    {event.title}
                                </h3>

                                <p className="mt-1 pb-2 text-xs text-gray-500 uppercase tracking-wide">
                                    {event.subtitle}
                                </p>

                                {/* DATE AND TIME */}
                                <div className="mt-4 pb-2 flex flex-wrap items-center gap-2 text-xs text-gray-500">

                                    <span className="inline-flex items-center gap-1.5">
                                        <Calendar className="h-3.5 w-3.5 text-rose-500" />
                                        <span>{event.date}</span>
                                    </span>

                                    <span className="text-gray-300">•</span>

                                    <span className="inline-flex items-center gap-1.5">
                                        <Clock className="h-3.5 w-3.5 text-gray-400" />
                                        <span>{event.time}</span>
                                    </span>

                                </div>

                                {/* LOCATION */}
                                <div className="mt-2.5 pb-2 flex items-center gap-1.5 text-xs text-gray-600">
                                    <MapPin className="h-3.5 w-3.5 shrink-0 text-rose-500" />
                                    <span>{event.location}</span>
                                </div>

                                {/* DESCRIPTION */}
                                <div className="mt-3.5 pb-5">
                                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 border border-emerald-100">
                                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                                        <span>{event.description}</span>
                                    </span>
                                </div>

                                <div className="my-4 pb-2 border-t border-gray-100" />

                                {/* SPOTS */}
                                <div className="pb-5 ">

                                    <div className="flex items-center justify-between text-[11px] text-gray-500 mb-1.5">

                                        <span>
                                            <strong className="font-bold text-gray-800">
                                                {event.filled}
                                            </strong>
                                            {" "}/ {event.total} spots filled
                                        </span>

                                        <span>
                                            {event.total - event.filled} available
                                        </span>

                                    </div>

                                    <div className="h-1.5 w-full overflow-hidden  rounded-full bg-gray-100">

                                        <div
                                            className="h-full  rounded-full bg-emerald-500"
                                            style={{
                                                width: `${(event.filled / event.total) * 100}%`
                                            }}
                                        />

                                    </div>

                                </div>

                                <button
                                    style={{ backgroundColor: "#111827" }}
                                    type="button"
                                    onClick={() => setSelectedEvent(event)}
                                    className="mt-5 w-full bg-gray-900 text-white inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-xs font-bold uppercase tracking-wider transition hover:bg-gray-800 active:scale-[0.98] cursor-pointer"
                                >
                                    <span>REGISTER NOW</span>
                                    <ArrowRight className="h-4 w-4" />
                                </button>

                            </div>

                        </div>

                    ))}

                </div>
            </section>
            {selectedEvent && (
                <EventRegistrationModal
                    event={selectedEvent}
                    onClose={() => setSelectedEvent(null)}
                />
            )}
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