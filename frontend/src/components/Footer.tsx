import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Building2 } from 'lucide-react';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';

interface NavLinkItem {
    name: string;
    path: string;
}

const Footer: React.FC = () => {

    const exploreLinks: NavLinkItem[] = [
        { name: 'Home', path: '/' },
        { name: 'Bikes', path: '/shop/bikes' },
        { name: 'Accessories', path: '/shop/accessories' },
        { name: 'About Us', path: '/about' },
        { name: 'Events', path: '/events' },
        { name: 'Contact', path: '/contact' },
    ];

    const legalLinks: NavLinkItem[] = [
        { name: 'Privacy Policy', path: '/privacy-policy' },
        { name: 'Terms & Conditions', path: '/terms-and-conditions' },
        { name: 'Shipping Policy', path: '/shipping-policy' },
        { name: 'Return & Refund Policy', path: '/return-refund-policy' },
        { name: 'Cookie Policy', path: '/cookie-policy' },
    ];

    return (
        <footer className="w-full bg-black text-white overflow-hidden">

            {/* Footer Content */}
            <div className="px-6 md:px-10 pt-16">

                <div className="flex flex-col lg:flex-row w-full gap-10 lg:gap-0">

                    <div className='flex flex-col lg:flex-row  w-full lg:w-1/2 justify-evenly gap-10 lg:gap-0 items-center lg:items-start text-center lg:text-left'>
                        {/* Brand Section */}
                        <div className=' flex flex-col items-center lg:items-start '>

                            <Link to="/" className="inline-flex flex-col items-center">

                                <svg
                                    width="34"
                                    height="44"
                                    viewBox="0 0 36 46"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="mb-1.5 text-white"
                                >
                                    <path
                                        d="M9 4V42M9 4H17.5C21.5 4 24 6.5 24 10C24 13 22 15.2 19 16C23.5 16.8 26.5 20 26.5 25C26.5 31 22 35 16 35H9"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />

                                    <circle cx="15.5" cy="25.5" r="4.5" stroke="currentColor" strokeWidth="1.8" />
                                    <circle cx="15.5" cy="25.5" r="1.2" fill="currentColor" />

                                </svg>

                                <span className="text-xl font-black tracking-tight">
                                    BOATRIDER
                                </span>

                                <span className="mt-1 text-[6.5px] font-semibold tracking-[2.4px] text-gray-300 uppercase">
                                    THE CYCLE RHYTHM
                                </span>

                            </Link>

                            <p className="mt-6 max-w-[260px] text-[13px] leading-[1.65] text-gray-400">
                                Innovating the cycling experience since 2017. We believe in the
                                power of the bicycle to change lives. Designed for riders, by
                                riders.
                            </p>

                            {/* Social Links */}
                            <div className="mt-6 flex items-center gap-3.5">

                                <a
                                    href="https://facebook.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Facebook"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f1f1f] hover:bg-red-600 transition"
                                >
                                    <FaFacebookF size={16} />
                                </a>

                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Instagram"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f1f1f] hover:bg-red-600 transition"
                                >
                                    <FaInstagram size={17} />
                                </a>

                            </div>
                        </div>

                        {/* Explore Section */}
                        <div className=''>

                            <h3 className="text-base font-bold mb-6">
                                Explore
                            </h3>

                            <ul className="space-y-4">
                                {exploreLinks.map((item) => (
                                    <li key={item.path}>
                                        <Link
                                            to={item.path}
                                            className="text-[13px] text-gray-400 hover:text-white transition"
                                        >
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>

                        </div>
                    </div>
                    <div className='flex flex-col lg:flex-row  w-full lg:w-1/2 justify-evenly gap-10 lg:gap-0 items-center lg:items-start text-center lg:text-left'>
                        {/* Contact Section */}
                        <div className=' '>

                            <h3 className="text-base font-bold mb-6">
                                Contact
                            </h3>

                            <div className="space-y-5 text-[13px]">

                                <div className="flex items-start gap-3">
                                    <MapPin size={18} className="mt-0.5 shrink-0 text-red-600" />

                                    <p className="leading-[1.6] text-gray-300">
                                        Boatrider Sports Pvt. Ltd
                                        <br />
                                        16/1040, Pushpa Junction, Francis
                                        <br />
                                        Road, Calicut, Kerala – 673 002
                                    </p>
                                </div>

                                <a
                                    href="tel:+919526511511"
                                    className="flex items-center gap-3 text-gray-200 hover:text-red-500 transition"
                                >
                                    <Phone size={18} className="shrink-0 text-red-600" />
                                    <span>+91 95265 11511</span>
                                </a>

                                <a
                                    href="tel:+914954850666"
                                    className="flex items-center gap-3 text-gray-200 hover:text-red-500 transition"
                                >
                                    <Building2 size={18} className="shrink-0 text-red-600" />
                                    <span>0495 4850666</span>
                                </a>

                                <a
                                    href="mailto:boatridersportsclt@gmail.com"
                                    className="flex items-center gap-3 text-gray-200 hover:text-red-500 transition"
                                >
                                    <Mail size={18} className="shrink-0 text-red-600" />
                                    <span className="break-all">
                                        boatridersportsclt@gmail.com
                                    </span>
                                </a>

                            </div>
                        </div>

                        {/* Legal Section */}
                        <div className=' '>

                            <h3 className="text-base font-bold mb-6">
                                Legal
                            </h3>

                            <ul className="space-y-4">
                                {legalLinks.map((item) => (
                                    <li key={item.path}>
                                        <Link
                                            to={item.path}
                                            className="text-[13px] text-gray-400 hover:text-white transition"
                                        >
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>

                        </div>
                    </div>



                </div>
            </div>

            {/* Background Watermark */}
            <div className="mt-10 w-full px-3 overflow-hidden select-none">
                <div className="w-full text-center text-[15.2vw] font-black leading-[0.88] tracking-tight text-white/[0.11]">
                    BOATRIDER
                </div>
            </div>

            {/* Copyright Section */}
            <div className="max-w-7xl mx-auto px-6 md:px-10">

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 py-6 text-[11px] text-gray-500">

                    <p>
                        © 2026 BoatRider Inc. All Rights Reserved.
                    </p>

                    <p>
                        Designed by extechnology
                    </p>

                </div>
            </div>

        </footer>
    );
};

export default Footer;
