import React from 'react';
import { motion } from 'framer-motion';
import { MonitorSmartphone, BrainCircuit, Activity, LayoutTemplate } from 'lucide-react';

const services = [
    {
        id: 1,
        title: 'Full Stack Applications',
        description: 'Custom web applications, SaaS platforms, admin panels, and scalable backend systems built for performance and growth.',
        icon: MonitorSmartphone,
        color: 'text-blue-500',
        bg: 'bg-blue-500/10',
        border: 'group-hover:border-blue-500/50'
    },
    {
        id: 2,
        title: 'AI / ML Solutions',
        description: 'AI-powered systems including intelligent automation, predictive models, resume scoring engines, and computer vision applications.',
        icon: BrainCircuit,
        color: 'text-purple-500',
        bg: 'bg-purple-500/10',
        border: 'group-hover:border-purple-500/50'
    },
    {
        id: 3,
        title: 'Dashboards & Automation (n8n)',
        description: 'Business dashboards, workflow automation, API integrations, and process optimization systems using modern tools like n8n.',
        icon: Activity,
        color: 'text-emerald-500',
        bg: 'bg-emerald-500/10',
        border: 'group-hover:border-emerald-500/50'
    },
    {
        id: 4,
        title: 'Website Development',
        description: 'Modern, responsive, high-performance websites designed for conversions and strong digital presence.',
        icon: LayoutTemplate,
        color: 'text-pink-500',
        bg: 'bg-pink-500/10',
        border: 'group-hover:border-pink-500/50'
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 }
    }
};

const Services = () => {
    return (
        <section id="services" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4"
                    >
                        What We Build
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="h-1 w-20 bg-accent mx-auto rounded-full"
                    ></motion.div>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    {services.map((service) => (
                        <motion.div
                            key={service.id}
                            variants={itemVariants}
                            className={`group glass-card p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] border border-white/5 ${service.border}`}
                        >
                            <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${service.bg} transition-transform duration-300 group-hover:scale-110`}>
                                <service.icon className={`w-7 h-7 ${service.color}`} />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                                {service.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Services;
