import { NavLink, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
    UserRound,
    ShoppingCart,
    Menu,
    X,
} from 'lucide-react';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
   const [scrolled, setScrolled] = useState(false)

    useEffect(() => {

        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true)
            } else {
                setScrolled(false)
            }
        }

        window.addEventListener('scroll', handleScroll)

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }

    }, [])
    type NavItem = {
        name: string;
        path: string;
    };

    const navItems: NavItem[] = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Bikes', path: '/shop/bikes' },
        { name: 'Accessories', path: '/shop/accessories' },
        { name: 'Events', path: '/events' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <>
            <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-900
            ${scrolled ? 'bg-white shadow-md py-3 -translate-y-full opacity-0' : 'bg-transparent translate-y-0 opacity-100 py-5'}`}>

                <div className="relative flex h-24 items-center justify-between px-6 md:px-10 lg:px-12">

                    {/* LOGO */}
                    <Link to="/" className="flex flex-col items-center leading-none">
                        <span className="text-3xl font-light tracking-tighter">
                            B
                        </span>

                        <span className="mt-1 text-lg font-extrabold tracking-tight">
                            BOATRIDER
                        </span>

                        <span className="mt-1 text-[7px] font-semibold tracking-[2px]">
                            THE CYCLE RHYTHM
                        </span>
                    </Link>

                    {/* DESKTOP NAVIGATION */}
                    <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex">

                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `text-base font-semibold transition duration-300 ${isActive
                                        ? 'text-white'
                                        : 'text-gray-300 hover:text-white'
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>
                        ))}

                    </nav>

                    {/* RIGHT ICONS */}
                    <div className="hidden items-center gap-7 lg:flex">

                        <Link
                            to="/login"
                            aria-label="Account"
                            className="transition hover:text-gray-400"
                        >
                            <UserRound size={23} strokeWidth={1.8} />
                        </Link>

                        <Link
                            to="/cart"
                            aria-label="Shopping cart"
                            className="transition hover:text-gray-400"
                        >
                            <ShoppingCart size={24} strokeWidth={1.8} />
                        </Link>

                    </div>

                    {/* MOBILE MENU BUTTON */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="lg:hidden"
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? (
                            <X size={28} />
                        ) : (
                            <Menu size={28} />
                        )}
                    </button>

                </div>

                {/* MOBILE NAVIGATION */}
                {menuOpen && (
                    <nav className="border-t border-gray-800 bg-[#080909] px-6 py-5 lg:hidden">

                        <div className="flex flex-col gap-5">

                            {navItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setMenuOpen(false)}
                                    className={({ isActive }) =>
                                        `text-base font-semibold transition ${isActive
                                            ? 'text-white'
                                            : 'text-gray-400 hover:text-white'
                                        }`
                                    }
                                >
                                    {item.name}
                                </NavLink>
                            ))}

                            <div className="flex items-center gap-7 border-t border-gray-800 pt-5">

                                <Link to="/login" onClick={() => setMenuOpen(false)}>
                                    <UserRound size={23} />
                                </Link>

                                <Link to="/cart" onClick={() => setMenuOpen(false)}>
                                    <ShoppingCart size={23} />
                                </Link>

                            </div>

                        </div>

                    </nav>
                )}

            </header>

        </>
    );
};

export default Navbar;