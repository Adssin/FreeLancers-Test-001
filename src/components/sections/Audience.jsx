import React from 'react';
import { motion } from 'framer-motion';
import { Globe2 } from 'lucide-react';

const Audience = () => {
    return (
        <section className="py-24 relative overflow-hidden bg-[#0f0f0f]">
            {/* Glow effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-accent/10 rounded-full mix-blend-screen filter blur-[120px] pointer-events-none"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-accent/30"
                >
                    <Globe2 className="w-10 h-10 text-accent" />
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl md:text-5xl font-bold mb-8 text-white"
                >
                    Who We Work With
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-xl md:text-3xl font-medium text-gray-300 leading-relaxed md:leading-snug"
                >
                    We collaborate with <span className="text-white font-bold">startups</span>, <span className="text-white font-bold">international businesses</span>, and <span className="text-white font-bold">Indian enterprises</span> looking to build scalable digital products, automate operations, and leverage AI-driven systems.
                </motion.p>
            </div>
        </section>
    );
};

export default Audience;
