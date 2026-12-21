
import { useRef } from 'react';

const categories = [
    {
        id: 1,
        title: 'Hybrid',
        image: 'https://server.boatridersports.in/media/bike_images_colors/FX1_21_32769_A_Portrait.avif',
        href: '/category/hybrid'
    },
    {
        id: 2,
        title: 'Kids',
        image: 'https://server.boatridersports.in/media/bike_images_colors/1_U8643yL.webp',
        href: '/category/kids'
    },
    {
        id: 3,
        title: 'Gravel Bike',
        image: 'https://server.boatridersports.in/media/bike_images_colors/skul1.webp',
        href: '/category/gravel'
    },
    {
        id: 4,
        title: 'Mountain Bikes',
        image: 'https://server.boatridersports.in/media/bike_images_colors/fusion-26-46-firefox-300-21-gear-original-imagr785zzbyut3j.webp',
        href: '/category/mountain'
    },
    {
        id: 5,
        title: 'Road Bikes',
        image: 'https://server.boatridersports.in/media/bike_images_colors/EmondaALR51.avif',
        href: '/category/road'
    }
];

const ShopByCategory = () => {

    const sliderRef = useRef<HTMLDivElement>(null);

    const nextSlide = () => {
        sliderRef.current?.scrollBy({
            left: 300,
            behavior: 'smooth'
        });
    };

    const prevSlide = () => {
        sliderRef.current?.scrollBy({
            left: -300,
            behavior: 'smooth'
        });
    };

    return (
        <section className="bg-white px-6 py-12">

            {/* Heading */}
            <div className="flex justify-between items-center mb-8">

                <div>
                    <h2 className="text-3xl font-extrabold">
                        Shop By 
                    </h2>

                    <p className="text-gray-500">
                        Browse premium cycling categories
                    </p>
                </div>

                {/* Buttons */}
                <div className="flex gap-3 md:flex hidden">

                    <button
                        onClick={prevSlide}
                        className="border rounded-full p-2 px-4 border-gray-400 hover:bg-black hover:text-white "
                    >
                        ←
                    </button>

                    <button
                        onClick={nextSlide}
                        className="border rounded-full  p-2 px-4  border-gray-400 hover:bg-black hover:text-white"
                    >
                        →
                    </button>

                </div>

            </div>

            {/* Carousel */}
            <div
                ref={sliderRef}
                className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >

                {categories.map((category) => (

                    <a
                        key={category.id}
                        href={category.href}
                        className="relative min-w-[80%] sm:min-w-[45%] lg:min-w-[23%] h-[400px] rounded-2xl overflow-hidden snap-start"
                    >

                        {/* Image */}
                        <img
                            src={category.image}
                            alt={category.title}
                            className="w-full h-full object-cover"
                        />

                        {/* Dark overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

                        {/* Category title */}
                        <div className="absolute bottom-6 left-6 text-white">

                            <h3 className="text-2xl font-bold">
                                {category.title}
                            </h3>

                            <p className="text-sm text-gray-300 mt-2">
                                Explore Collection →
                            </p>

                        </div>

                    </a>

                ))}

            </div>

        </section>
    );
};

export default ShopByCategory;
