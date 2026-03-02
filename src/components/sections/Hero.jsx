import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code } from 'lucide-react';

const Hero = () => {
    const scrollTo = (id) => {
        const element = document.getElementById(id.replace('#', ''));
        if (element) {
            window.scrollTo({
                top: element.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background gradients */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-purple/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center lg:text-left"
                >
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-6"
                    >
                        <span className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                        </span>
                        <span className="text-sm font-medium text-gray-300">Available for new projects</span>
                    </motion.div>

                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
                        We Build Smart
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-purple">
                            Web & AI Systems
                        </span>
                        That Scale Businesses.
                    </h1>

                    <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                        A 4-person full-stack and AI engineering team delivering scalable applications, automation systems, and intelligent digital products for startups and enterprises worldwide.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                        <button
                            onClick={() => scrollTo('#projects')}
                            className="w-full sm:w-auto px-8 py-4 bg-white text-dark font-bold rounded-full hover:bg-gray-100 transition-colors flex items-center justify-center group"
                        >
                            View Our Work
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => scrollTo('#contact')}
                            className="w-full sm:w-auto px-8 py-4 bg-white/5 text-white font-bold rounded-full border border-white/10 hover:bg-white/10 transition-colors flex items-center justify-center"
                        >
                            Let's Build Together
                        </button>
                    </div>
                </motion.div>

                {/* Floating UI Mockup */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="hidden lg:block relative"
                >
                    <div className="animate-float relative z-10">
                        <div className="glass-card rounded-2xl p-6 shadow-2xl border border-white/20 bg-gradient-to-br from-white/10 to-transparent">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="flex space-x-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="h-8 bg-white/10 rounded-md w-3/4 animate-pulse"></div>
                                <div className="h-4 bg-white/5 rounded-md w-full"></div>
                                <div className="h-4 bg-white/5 rounded-md w-5/6"></div>
                                <div className="flex space-x-4 pt-4">
                                    <div className="h-24 w-1/2 bg-accent/20 rounded-lg flex items-center justify-center border border-accent/30">
                                        <Code className="text-accent w-8 h-8" />
                                    </div>
                                    <div className="h-24 w-1/2 bg-accent-purple/20 rounded-lg flex items-center justify-center border border-accent-purple/30">
                                        <div className="text-accent-purple font-bold text-xl">AI</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Decorative backdrop ring */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full z-0"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] border border-white/5 rounded-full z-0"></div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
