import React from 'react';
import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import Projects from '../components/sections/Projects';
import Process from '../components/sections/Process';
import WhyUs from '../components/sections/WhyUs';
import Audience from '../components/sections/Audience';
import Contact from '../components/sections/Contact';

const Home = () => {
    return (
        <div className="w-full">
            <Hero />
            <Services />
            <Projects />
            <Process />
            <WhyUs />
            <Audience />
            <Contact />
        </div>
    );
};

export default Home;
