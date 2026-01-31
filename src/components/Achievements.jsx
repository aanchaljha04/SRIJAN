import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

const StatCounter = ({ end, label, suffix = "" }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const duration = 2000;
            const increment = end / (duration / 16);

            const timer = setInterval(() => {
                start += increment;
                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 16);

            return () => clearInterval(timer);
        }
    }, [isInView, end]);

    return (
        <div ref={ref} className="text-center p-8 border-r border-white/10 last:border-r-0">
            <div className="text-5xl md:text-7xl font-black italic tracking-tighter text-white mb-2">
                {count}{suffix}
            </div>
            <div className="text-f1-red font-bold uppercase tracking-widest text-xs md:text-sm">
                {label}
            </div>
        </div>
    );
};

const Achievements = () => {
    return (
        <section className="bg-f1-black py-16 border-y-2 border-white/5">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCounter end={50} label="Events Conducted" />
                    <StatCounter end={1200} label="Active Members" suffix="+" />
                    <StatCounter end={15} label="Awards Won" />
                    <StatCounter end={8} label="Years Active" />
                </div>
            </div>
        </section>
    );
};

export default Achievements;
