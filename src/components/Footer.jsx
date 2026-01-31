import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Youtube, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-f1-black text-white pt-20 pb-10 border-t-8 border-f1-red">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div>
                        <div className="bg-white p-2 rounded-sm w-fit mb-6">
                            <div className="text-f1-red font-black text-2xl italic tracking-tighter flex items-center">
                                <span className="mr-1">TEAM</span>
                                <span className="border-l-2 border-f1-red pl-1">SRIJAN</span>
                            </div>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Official Technical & Cultural Club of Srijan University. Where Ideas Take Shape.
                        </p>
                        <div className="flex gap-4">
                            <socialIcon icon={<Facebook size={18} />} />
                            <socialIcon icon={<Twitter size={18} />} />
                            <socialIcon icon={<Instagram size={18} />} />
                            <socialIcon icon={<Youtube size={18} />} />
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 border-b border-f1-red w-fit pb-1">NAVIGATION</h4>
                        <ul className="space-y-3 text-gray-400 text-sm font-semibold">
                            <FooterLink text="Home" />
                            <FooterLink text="Latest News" />
                            <FooterLink text="Events" />
                            <FooterLink text="Our Teams" />
                            <FooterLink text="Gallery" />
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 border-b border-f1-red w-fit pb-1">RESOURCES</h4>
                        <ul className="space-y-3 text-gray-400 text-sm font-semibold">
                            <FooterLink text="Membership Info" />
                            <FooterLink text="Sponsorship" />
                            <FooterLink text="Newsletters" />
                            <FooterLink text="Privacy Policy" />
                            <FooterLink text="Contact Us" />
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 border-b border-f1-red w-fit pb-1">STAY UPDATED</h4>
                        <div className="flex bg-f1-gray rounded-sm overflow-hidden mb-4">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-transparent border-none px-4 py-3 text-sm focus:outline-none flex-grow"
                            />
                            <button className="bg-f1-red px-4 py-3 hover:bg-white hover:text-f1-red transition-colors">
                                <Mail size={18} />
                            </button>
                        </div>
                        <p className="text-[10px] text-gray-500 uppercase font-black">
                            Get the latest news and event updates directly.
                        </p>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-xs text-gray-500 font-bold tracking-widest uppercase">
                        © 2024 SRIJAN CLUB. ALL RIGHTS RESERVED.
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 font-bold">POWERED BY</span>
                        <div className="font-black italic text-f1-red text-xl tracking-tighter">
                            SRIJAN TECH
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const socialIcon = ({ icon }) => (
    <motion.a
        href="#"
        whileHover={{ scale: 1.1, backgroundColor: '#E10600' }}
        className="w-10 h-10 bg-f1-gray flex items-center justify-center rounded-sm transition-colors text-white"
    >
        {icon}
    </motion.a>
);

const FooterLink = ({ text }) => (
    <li>
        <a href="#" className="hover:text-f1-red transition-colors flex items-center gap-2 group">
            <span className="w-0 h-[2px] bg-f1-red group-hover:w-3 transition-all"></span>
            {text}
        </a>
    </li>
);

export default Footer;
