import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Latest', items: ['News', 'Videos', 'F1 Unlocked'] },
        { name: 'Video', items: ['Highlights', 'Full Replays', 'Tech Talk'] },
        { name: 'F1 Unlocked', items: [] },
        { name: 'Schedule', items: ['Upcoming', 'Results', 'Archive'] },
        { name: 'Results', items: ['Driver Standings', 'Team Standings'] },
        { name: 'Drivers', items: ['Full Roster', 'Hall of Fame'] },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
            {/* Top Utility Bar */}
            <div className={`bg-white border-b border-gray-200 py-1 transition-all ${isScrolled ? 'h-0 overflow-hidden py-0' : 'h-8'}`}>
                <div className="container mx-auto px-4 flex justify-between items-center text-[10px] font-bold text-gray-500 tracking-tighter uppercase">
                    <div className="flex gap-4 items-center">
                        <span className="text-black border-r border-gray-300 pr-4">SRIJAN</span>
                        <span className="hover:text-f1-red cursor-pointer">F1</span>
                        <span className="hover:text-f1-red cursor-pointer">F2</span>
                        <span className="hover:text-f1-red cursor-pointer">F3</span>
                        <span className="hover:text-f1-red cursor-pointer">F1 Academy</span>
                    </div>
                    <div className="flex gap-4 items-center">
                        <span className="hover:text-f1-red cursor-pointer">Authentics</span>
                        <span className="hover:text-f1-red cursor-pointer">Store</span>
                        <span className="hover:text-f1-red cursor-pointer">Tickets</span>
                        <span className="hover:text-f1-red cursor-pointer">Hospitality</span>
                        <span className="bg-black text-white px-3 py-1 rounded-sm cursor-pointer flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-f1-red rounded-full"></span>
                            SIGN IN
                        </span>
                        <button className="bg-f1-red text-white px-3 py-1 rounded-sm hover:bg-black transition-colors">SUBSCRIBE</button>
                    </div>
                </div>
            </div>

            {/* Main Navbar */}
            <nav className={`bg-f1-red text-white f1-transition shadow-lg ${isScrolled ? 'py-1' : 'py-3'}`}>
                <div className="container mx-auto px-4 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-2">
                            <div className="bg-white p-1 rounded-sm">
                                <div className="text-f1-red font-black text-xl italic tracking-tighter flex items-center h-8">
                                    <span className="mr-1">TEAM</span>
                                    <span className="border-l-2 border-f1-red pl-1">SRIJAN</span>
                                </div>
                            </div>
                            <div className="h-8 w-[2px] bg-white opacity-30 mx-2 hidden md:block"></div>
                            <div className="hidden md:flex items-center gap-1 font-black italic text-2xl tracking-tighter">
                                F1<span className="text-xs align-top mt-1">®</span>
                            </div>
                        </div>

                        {/* Desktop Links */}
                        <div className="hidden lg:flex items-center gap-6 font-bold text-sm">
                            {navLinks.map((link) => (
                                <div key={link.name} className="group relative cursor-pointer py-2">
                                    <div className="flex items-center gap-1 hover:opacity-80">
                                        {link.name}
                                        {link.items.length > 0 && <ChevronDown size={14} />}
                                    </div>
                                    <div className="absolute bottom-0 left-0 w-full h-1 bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            className="lg:hidden p-2 hover:bg-white/10 rounded-md"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white text-black border-t border-gray-200 overflow-hidden"
                    >
                        <div className="p-4 flex flex-col gap-4 font-bold">
                            {navLinks.map((link) => (
                                <div key={link.name} className="border-b border-gray-100 pb-2">
                                    <div className="flex justify-between items-center py-2">
                                        {link.name}
                                        {link.items.length > 0 && <ChevronDown size={16} />}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
