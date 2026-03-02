import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Share2, Code2, CheckCircle2, Rocket } from 'lucide-react';

const steps = [
    {
        id: 1,
        title: 'Discovery & Strategy',
        description: 'We understand your business goals, target audience, and technical requirements.',
        icon: Lightbulb,
    },
    {
        id: 2,
        title: 'Architecture & Planning',
        description: 'Designing scalable system architecture, database schema, and project roadmap.',
        icon: Share2,
    },
    {
        id: 3,
        title: 'Development',
        description: 'Writing clean, efficient code using modern frameworks and AI tools.',
        icon: Code2,
    },
    {
        id: 4,
        title: 'Testing & Optimization',
        description: 'Rigorous QA, performance profiling, and security testing.',
        icon: CheckCircle2,
    },
    {
        id: 5,
        title: 'Deployment & Support',
        description: 'Smooth launch, monitoring, and ongoing maintenance to ensure stability.',
        icon: Rocket,
    }
];

const Process = () => {
    return (
        <section id="process" className="py-24 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-0 hidden lg:block"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4"
                    >
                        How We Work
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="h-1 w-20 bg-accent mx-auto rounded-full"
                    ></motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4 relative">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            className="relative flex flex-col items-center text-center group"
                        >
                            {/* Connector line for mobile */}
                            {index !== steps.length - 1 && (
                                <div className="absolute top-24 left-1/2 w-[1px] h-12 bg-white/10 lg:hidden -translate-x-1/2"></div>
                            )}

                            <div className="w-20 h-20 rounded-2xl glass-card flex items-center justify-center mb-6 relative z-10 group-hover:-translate-y-2 transition-transform duration-300 before:absolute before:inset-0 before:rounded-2xl before:bg-accent/20 before:blur-xl before:opacity-0 group-hover:before:opacity-100 before:transition-opacity">
                                <span className="absolute top-2 left-2 text-xs font-bold text-gray-500">0{step.id}</span>
                                <step.icon className="w-8 h-8 text-white group-hover:text-accent transition-colors relative z-10" />
                            </div>

                            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{step.title}</h3>
                            <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors px-2">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
