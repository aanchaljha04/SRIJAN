import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NewsGrid from './components/NewsGrid';
import Highlights from './components/Highlights';
import Explore from './components/Explore';
import Achievements from './components/Achievements';
import Footer from './components/Footer';

function App() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main>
                <Hero />

                <section className="container mx-auto px-4 py-12">
                    <NewsGrid title="Top Stories" />
                </section>

                <Highlights />

                <Achievements />

                <section className="container mx-auto px-4 py-12">
                    <NewsGrid title="Editor's Pick" />
                </section>

                <Explore />
            </main>
            <Footer />
        </div>
    );
}

export default App;
