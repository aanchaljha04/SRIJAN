import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative h-[80vh] flex items-center overflow-hidden bg-f1-black mt-20 md:mt-24">
            {/* Background with abstract shapes/gradient */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-f1-red/20 to-transparent"></div>
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-f1-red/10 rounded-full blur-[120px]"></div>
                {/* Placeholder image for a racing car/tech motif */}
                <div className="absolute right-0 bottom-0 w-full md:w-[60%] h-full opacity-40 md:opacity-80">
                    <img
                        src="https://images.unsplash.com/photo-1549490339-fc9d17ed3be5?q=80&w=2070&auto=format&fit=crop"
                        alt="Racing Aesthetic"
                        className="w-full h-full object-cover object-right skew-x-[-12deg] scale-110"
                    />
                </div>
            </div>

            <div className="container mx-auto px-4 z-10">
                <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-2xl"
                >
                    <motion.h1
                        className="text-white text-5xl md:text-8xl font-black italic tracking-tighter leading-none mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        SRIJAN — WHERE <br />
                        <span className="text-f1-red">IDEAS</span> TAKE SHAPE
                    </motion.h1>

                    <motion.p
                        className="text-gray-300 text-lg md:text-xl mb-8 font-medium max-w-lg"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        Pioneering innovation, technology, and culture at the speed of thought. Join the most dynamic technical & cultural club.
                    </motion.p>

                    <motion.div
                        className="flex flex-wrap gap-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                    >
                        <button className="bg-f1-red text-white px-8 py-4 rounded-sm font-black italic tracking-tighter hover:bg-white hover:text-f1-red transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(225,6,0,0.3)]">
                            JOIN THE CLUB
                        </button>
                        <button className="border-2 border-white text-white px-8 py-4 rounded-sm font-black italic tracking-tighter hover:bg-white hover:text-f1-black transition-all">
                            EXPLORE EVENTS
                        </button>
                    </motion.div>
                </motion.div>
            </div>

            {/* Decorative Formula 1 style accents */}
            <div className="absolute bottom-10 left-0 w-full flex items-center gap-4 opacity-50 px-4">
                <div className="h-1 flex-1 bg-white/20"></div>
                <div className="grid grid-cols-10 gap-1 w-40">
                    {[...Array(10)].map((_, i) => (
                        <div key={i} className="h-4 bg-f1-red/40 skew-x-[-20deg]"></div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;
