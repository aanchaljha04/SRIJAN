import React from 'react';
import { motion } from 'framer-motion';

const NewsCard = ({ size = 'small', news }) => {
    const isLarge = size === 'large';

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className={`group relative overflow-hidden bg-white cursor-pointer ${isLarge ? 'h-full flex flex-col' : 'flex flex-col md:flex-row'}`}
        >
            <div className={`overflow-hidden relative ${isLarge ? 'h-[300px] md:h-[400px]' : 'h-[160px] md:w-[45%]'}`}>
                <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
            </div>

            <div className={`p-4 flex flex-col justify-start border-b-[6px] border-f1-red ${isLarge ? 'flex-grow' : 'md:w-[55%]'}`}>
                <span className="text-[10px] font-bold text-f1-red uppercase tracking-widest mb-2 flex items-center gap-1">
                    <span className="w-2 h-2 bg-f1-red rounded-full animate-pulse"></span>
                    {news.category}
                </span>
                <h3 className={`font-bold leading-tight group-hover:text-f1-red transition-colors ${isLarge ? 'text-2xl md:text-3xl' : 'text-base md:text-lg'}`}>
                    {news.title}
                </h3>
                {isLarge && (
                    <p className="mt-4 text-gray-600 text-sm line-clamp-2 md:line-clamp-none">
                        {news.description}
                    </p>
                )}
            </div>
        </motion.div>
    );
};

const NewsGrid = ({ title }) => {
    const newsItems = [
        {
            id: 1,
            category: 'Tech',
            title: 'SRIJAN Innovators hackathon breaks all previous records with 500+ participants.',
            description: 'The flagship event saw incredible solutions in AI, Web3, and Sustainability. Leading tech giants scouted talent directly from the podium.',
            image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop',
        },
        {
            id: 2,
            category: 'Cultural',
            title: 'Annual Fest "Srijan 2024" lineup announced - Global artists join the stage.',
            image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop',
        },
        {
            id: 3,
            category: 'Workshop',
            title: 'The future of Robotics: 3-day bootcamp starts next week.',
            image: 'https://images.unsplash.com/photo-1531746790731-6c2079eadbed?q=80&w=2070&auto=format&fit=crop',
        },
        {
            id: 4,
            category: 'Achievement',
            title: 'Team Srijan wins National Level Design Competition.',
            image: 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?q=80&w=2070&auto=format&fit=crop',
        },
        {
            id: 5,
            category: 'Management',
            title: 'Leadership summit: Industry veterans to mentor Srijan members.',
            image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=2070&auto=format&fit=crop',
        },
    ];

    return (
        <div className="w-full">
            <div className="mb-8 border-t-4 border-r-4 border-f1-red w-fit pr-8 pt-4">
                <h2 className="text-3xl md:text-4xl font-black italic tracking-tighter">
                    {title.toUpperCase()}
                </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Large Featured Card */}
                <div className="lg:col-span-7 h-full">
                    <NewsCard size="large" news={newsItems[0]} />
                </div>

                {/* Smaller Cards Grid */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
                        {newsItems.slice(1).map((news) => (
                            <NewsCard key={news.id} news={news} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewsGrid;
