import React from 'react'
import { Link } from 'react-router-dom';
import {
    BadgeCheck,
    MapPin,
    Phone,
    Mail,
    Building2,
} from 'lucide-react';

import { FaFacebookF, FaInstagram } from 'react-icons/fa';

const Footer = () => {
    const exploreLinks = [
        { name: 'Home', path: '/' },
        { name: 'Bikes', path: '/shop/bikes' },
        { name: 'Accessories', path: '/shop/accessories' },
        { name: 'About Us', path: '/about' },
        { name: 'Events', path: '/events' },
        { name: 'Contact', path: '/contact' },
    ];

    const legalLinks = [
        'Privacy Policy',
        'Terms & Conditions',
        'Shipping Policy',
        'Return & Refund Policy',
        'Cookie Policy',
    ];
    return (
        <footer className="w-full bg-black text-white">

            

            {/* FOOTER */}
            <div className="mx-auto max-w-7xl px-6 pt-16 md:px-10">

                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

                    {/* COMPANY INFORMATION */}
                    <div>

                        {/* LOGO */}
                        <Link to="/" className="inline-flex flex-col items-center">
                            <span className="text-5xl font-light">
                                B
                            </span>

                            <span className="text-2xl font-extrabold tracking-tight">
                                BOATRIDER
                            </span>

                            <span className="text-[9px] font-semibold tracking-[2px]">
                                THE CYCLE RHYTHM
                            </span>
                        </Link>

                        <p className="mt-7 max-w-xs text-sm leading-6 text-gray-400">
                            Innovating the cycling experience since 2017.
                            We believe in the power of the bicycle to
                            change lives. Designed for riders, by riders.
                        </p>

                        {/* SOCIAL MEDIA */}
                        <div className="mt-6 flex items-center gap-4">

                            <a
                                href="https://www.facebook.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Facebook"
                                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#222] transition hover:bg-red-600"
                            >
                                <FaFacebookF size={21} />
                            </a>

                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram"
                                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#222] transition hover:bg-red-600"
                            >
                                <FaInstagram size={21} />
                            </a>

                        </div>

                    </div>

                    {/* EXPLORE LINKS */}
                    <div>

                        <h3 className="mb-7 text-lg font-bold">
                            Explore
                        </h3>

                        <ul className="space-y-5">

                            {exploreLinks.map((item) => (
                                <li key={item.path}>
                                    <Link
                                        to={item.path}
                                        className="text-sm text-gray-400 transition hover:text-white"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}

                        </ul>

                    </div>

                    {/* CONTACT INFORMATION */}
                    <div>

                        <h3 className="mb-7 text-lg font-bold">
                            Contact
                        </h3>

                        <div className="space-y-6 text-sm">

                            <div className="flex items-start gap-3">

                                <MapPin
                                    size={21}
                                    className="shrink-0 text-red-600"
                                />

                                <p className="leading-6 text-gray-400">
                                    Boatrider Sports Pvt. Ltd
                                    <br />
                                    16/1040, Pushpa Junction, Francis Road,
                                    Calicut, Kerala – 673 002
                                </p>

                            </div>

                            <a
                                href="tel:+919526511511"
                                className="flex items-center gap-3 transition hover:text-red-500"
                            >
                                <Phone size={21} className="shrink-0 text-red-600" />
                                <span>+91 95265 11511</span>
                            </a>

                            <a
                                href="tel:04954850666"
                                className="flex items-center gap-3 transition hover:text-red-500"
                            >
                                <Building2 size={21} className="shrink-0 text-red-600" />
                                <span>0495 4850666</span>
                            </a>

                            <a
                                href="mailto:boatridersportsclt@gmail.com"
                                className="flex items-start gap-3 transition hover:text-red-500"
                            >
                                <Mail size={21} className="shrink-0 text-red-600" />
                                <span className="break-all">
                                    boatridersportsclt@gmail.com
                                </span>
                            </a>

                        </div>

                    </div>

                    {/* LEGAL LINKS */}
                    <div>

                        <h3 className="mb-7 text-lg font-bold">
                            Legal
                        </h3>

                        <ul className="space-y-5">

                            {legalLinks.map((item) => (
                                <li key={item}>
                                    <a
                                        href="#"
                                        className="text-sm text-gray-400 transition hover:text-white"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}

                        </ul>

                    </div>

                </div>

                {/* LARGE BACKGROUND BRAND NAME */}
                <div className="relative mt-16 overflow-hidden select-none">

                    <h1 className="whitespace-nowrap text-center text-[15vw] font-black leading-none tracking-tighter text-white/[0.10]">
                        BOATRIDER
                    </h1>

                </div>

                {/* COPYRIGHT */}
                <div className="flex flex-col justify-between gap-4 border-t border-white/10 py-7 text-xs text-gray-500 sm:flex-row">

                    <p>
                        © 2026 BoatRider Inc. All Rights Reserved.
                    </p>

                    <p>
                        Designed by extechnology
                    </p>

                </div>

            </div>

        </footer>

    )
}

export default Footer