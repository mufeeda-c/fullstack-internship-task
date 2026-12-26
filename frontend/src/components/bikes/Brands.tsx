import React from 'react'
import { useEffect, useState } from 'react';

const Brands = () => {
    const brands = [
        { id: 1, image: 'https://server.boatridersports.in/media/bike_brand_images/Screenshot_2026-12-19_115614.png' },
        { id: 2, image: 'https://server.boatridersports.in/media/bike_brand_images/Screenshot_2026-12-17_192119.png' },
        { id: 3, image: 'https://server.boatridersports.in/media/bike_brand_images/Screenshot_2026-12-18_192157.png' },
        { id: 4, image: 'https://server.boatridersports.in/media/bike_brand_images/lilfox_logo.avif' },
        { id: 5, image: 'https://server.boatridersports.in/media/bike_brand_images/gist_logo.png' },
        { id: 6, image: 'https://server.boatridersports.in/media/bike_brand_images/Screenshot_2026-11-16_191824.png' },
        { id: 7, image: 'https://server.boatridersports.in/media/bike_brand_images/ig_logo.png' },
        { id: 8, image: 'https://server.boatridersports.in/media/bike_brand_images/Screenshot_2026-11-16_191330.png' },
        { id: 9, image: 'https://server.boatridersports.in/media/bike_brand_images/Screenshot_2026-11-16_191624.png' },
        { id: 10, image: 'https://server.boatridersports.in/media/bike_brand_images/cateye.png' },
    ];
    const [items, setItems] = useState(brands.slice(0, 6));
    const [nextBrand, setNextBrand] = useState(6);
    const [position, setPosition] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setItems((prev) => {
                const updated = [...prev];
                updated[position] = brands[nextBrand];
                return updated;
            });

            setNextBrand((prev) => (prev + 1) % brands.length);
            setPosition((prev) => (prev + 1) % 6);
        }, 1800);

        return () => clearInterval(interval);
    }, [position, nextBrand]);


    return (
        <div className='w-full  p-15 flex flex-col items-center justify-center'>
            <span className='font-light text-gray-500 tracking-widest'>TRUSTED BY TOP BRANDS</span>
            <span className='font-extrabold text-5xl'>The World's Best Cycling Brands</span>
            <section className="px-6 py-12 overflow-hidden">
                <div className="flex flex-nowrap items-center gap-8">
                    {items.map((brand) => (
                        <div
                            key={brand.id}
                            className="flex-none w-12 md:w-24 lg:w-36 lg:h-24 flex items-center justify-center
                       animate-logo"
                        >
                            <img
                                src={brand.image}
                                alt={`Brand ${brand.id}`}
                                className="max-w-full max-h-full object-contain"
                            />
                        </div>
                    ))}
                </div>
            </section>
        </div>)
}

export default Brands