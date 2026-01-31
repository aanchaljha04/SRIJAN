import React from 'react';
import { motion } from 'framer-motion';
import { Code, Music, Palette, Users } from 'lucide-react';

const ExploreCard = ({ wing }) => {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="relative h-[400px] overflow-hidden group cursor-pointer"
        >
            <div className="absolute inset-0">
                <img
                    src={wing.image}
                    alt={wing.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
            </div>

            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="text-white mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="p-3 bg-f1-red/80 backdrop-blur-sm w-fit mb-4">
                        {wing.icon}
                    </div>
                    <h3 className="text-3xl font-black italic tracking-tighter mb-2">{wing.name.toUpperCase()}</h3>
                    <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {wing.description}
                    </p>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-1 bg-f1-red scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
            </div>
        </motion.div>
    );
};

const Explore = () => {
    const wings = [
        {
            name: 'Tech Wing',
            description: 'Building the future with code, hardware, and innovation.',
            icon: <Code size={24} />,
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop',
        },
        {
            name: 'Cultural Wing',
            description: 'Expressing creativity through art, music, and performance.',
            icon: <Music size={24} />,
            image: 'https://images.unsplash.com/photo-1514525253361-9ece932782e4?q=80&w=2070&auto=format&fit=crop',
        },
        {
            name: 'Design Team',
            description: 'Visualizing ideas through modern aesthetics and UI/UX.',
            icon: <Palette size={24} />,
            image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop',
        },
        {
            name: 'Management',
            description: 'Leading projects and people to achieve excellence.',
            icon: <Users size={24} />,
            image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop',
        },
    ];

    return (
        <section className="bg-f1-black py-20">
            <div className="container mx-auto px-4">
                <div className="mb-12 border-l-8 border-f1-red pl-6">
                    <h2 className="text-white text-4xl font-black italic tracking-tighter">
                        EXPLORE SRIJAN
                    </h2>
                    <div className="h-[2px] w-full bg-white/10 mt-4"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {wings.map((wing, index) => (
                        <ExploreCard key={index} wing={wing} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Explore;
