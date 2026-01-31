import React from 'react';
import { motion } from 'framer-motion';

const Highlights = () => {
    return (
        <section className="relative w-full py-20 overflow-hidden">
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-[#440099] via-[#6600cc] to-[#330066]"></div>
                <div className="absolute right-0 top-0 w-1/2 h-full opacity-40">
                    <img
                        src="https://images.unsplash.com/photo-1547947118-2c388295325a?q=80&w=2070&auto=format&fit=crop"
                        alt="Highlights Background"
                        className="w-full h-full object-cover mix-blend-overlay"
                    />
                </div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl border-l-[12px] border-white pl-8 py-6">
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-white text-3xl md:text-5xl font-black italic tracking-tighter leading-tight mb-6"
                    >
                        SRIJAN MOMENTS <br />
                        YOU MAY HAVE MISSED SO FAR!
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-white/80 text-lg mb-8 max-w-2xl font-medium"
                    >
                        From late-night coding sessions to the grand finale of Srijan Fest, relive the passion, the creativity, and the pure energy of our club.
                    </motion.p>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white text-[#440099] px-8 py-4 rounded-sm font-black italic tracking-tighter hover:bg-f1-red hover:text-white transition-all flex items-center gap-2 group"
                    >
                        WATCH RECAP
                        <span className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center group-hover:bg-white group-hover:text-f1-red transition-colors">
                            ▶
                        </span>
                    </motion.button>
                </div>
            </div>

            {/* Repeating decorative text background */}
            <div className="absolute bottom-4 right-0 opacity-10 select-none pointer-events-none hidden lg:block">
                <h3 className="text-[120px] font-black italic tracking-tighter text-white leading-none">
                    MOMENTS
                </h3>
            </div>
        </section>
    );
};

export default Highlights;
