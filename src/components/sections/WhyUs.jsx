import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Cpu, Maximize, MessagesSquare } from 'lucide-react';

const reasons = [
    {
        title: 'End-to-End Development',
        description: 'From wireframes to scalable cloud deployments, we handle the entire product lifecycle.',
        icon: Layers,
    },
    {
        title: 'AI-Driven Innovation',
        description: 'Integrating modern machine learning models and intelligent automation to give you a competitive edge.',
        icon: Cpu,
    },
    {
        title: 'Scalable & Clean Architecture',
        description: 'We build systems that can grow with your user base, maintaining high performance and security.',
        icon: Maximize,
    },
    {
        title: 'Transparent Communication',
        description: 'Clear reporting, regular demos, and a collaborative approach throughout the project.',
        icon: MessagesSquare,
    }
];

const WhyUs = () => {
    return (
        <section className="py-24 relative bg-gradient-to-b from-[#0f0f0f] to-[#0a0a0a]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-bold mb-6"
                        >
                            Why Choose <span className="text-accent">FreeLancers?</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-xl text-gray-400 mb-8"
                        >
                            We are not just coders. We are strategic technical partners committed to delivering robust, intelligent products.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <button
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                                className="px-8 py-4 bg-accent/10 border border-accent hover:bg-accent hover:text-white transition-all text-accent rounded-full font-bold flex items-center space-x-2"
                            >
                                Let's discuss your idea
                            </button>
                        </motion.div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
                        {reasons.map((reason, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15, duration: 0.5 }}
                                className="glass-card p-8 rounded-3xl hover:bg-white/10 transition-colors border border-white/5 hover:border-white/20 group"
                            >
                                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <reason.icon className="w-6 h-6 text-gray-300 group-hover:text-accent" />
                                </div>
                                <h4 className="text-lg font-bold text-white mb-2">{reason.title}</h4>
                                <p className="text-sm text-gray-400 leading-relaxed">{reason.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
