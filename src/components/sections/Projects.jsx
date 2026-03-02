import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        id: 'smarthireats',
        title: 'SmartHireATS',
        shortDescription: 'AI-powered resume analysis and scoring platform.',
        fullDescription: 'An AI-powered resume analysis and scoring platform that evaluates resumes against job descriptions and generates ATS scores. The system also assists users in building optimized resumes and AI-generated cover letters.',
        features: [
            'Resume scoring using ML',
            'ATS match percentage',
            'AI-generated resume suggestions',
            'Cover letter builder',
            'Clean SaaS-style dashboard'
        ],
        techStack: ['React', 'Python', 'FastAPI', 'Machine Learning', 'TailwindCSS'],
        image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        color: 'from-blue-500/20 to-purple-500/20'
    },
    {
        id: 'myprescribe',
        title: 'MyPrescribe',
        shortDescription: 'AI-driven skin disease detection system.',
        fullDescription: 'An AI-driven skin disease detection system that analyzes user-uploaded images and predicts possible skin conditions using machine learning models.',
        features: [
            'Image upload interface',
            'ML-based prediction engine',
            'Disease classification',
            'Responsive user interface',
            'Fast inference system'
        ],
        techStack: ['React Native', 'TensorFlow', 'Node.js', 'Express', 'MongoDB'],
        image: 'https://images.unsplash.com/photo-1576091160550-2173ff9e5eb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        color: 'from-emerald-500/20 to-teal-500/20'
    }
];

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section id="projects" className="py-24 relative bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold mb-4"
                        >
                            Selected Work
                        </motion.h2>
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="h-1 w-20 bg-accent rounded-full"
                        ></motion.div>
                    </div>
                    <motion.p
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-gray-400 max-w-md mt-6 md:mt-0"
                    >
                        A showcase of our most impactful projects combining clean design with powerful AI capabilities.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="group relative rounded-3xl overflow-hidden glass-card cursor-pointer"
                            onClick={() => setSelectedProject(project)}
                        >
                            <div className="aspect-[4/3] overflow-hidden relative">
                                <div className={`absolute inset-0 bg-gradient-to-tr ${project.color} z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500`}></div>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/50 to-transparent z-20"></div>

                                <div className="absolute bottom-0 left-0 right-0 p-8 z-30">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.techStack.slice(0, 3).map((tech) => (
                                            <span key={tech} className="px-3 py-1 text-xs font-semibold bg-white/10 backdrop-blur-md rounded-full text-gray-200 border border-white/10">
                                                {tech}
                                            </span>
                                        ))}
                                        {project.techStack.length > 3 && (
                                            <span className="px-3 py-1 text-xs font-semibold bg-white/10 backdrop-blur-md rounded-full text-gray-200 border border-white/10">
                                                +{project.techStack.length - 3}
                                            </span>
                                        )}
                                    </div>
                                    <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                                    <p className="text-gray-300 mb-6 line-clamp-2">{project.shortDescription}</p>

                                    <button className="flex items-center text-white font-semibold space-x-2 group/btn">
                                        <span>View Case Study</span>
                                        <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal for Project Details */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
                    >
                        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedProject(null)}></div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#151515] border border-white/10 rounded-3xl shadow-2xl z-10 custom-scrollbar"
                        >
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-6 right-6 p-2 bg-black/50 hover:bg-white/10 rounded-full text-white transition-colors z-50 backdrop-blur-md"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="h-64 sm:h-80 relative w-full">
                                <img
                                    src={selectedProject.image}
                                    alt={selectedProject.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className={`absolute inset-0 bg-gradient-to-tr ${selectedProject.color} opacity-40`}></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-[#151515] to-transparent"></div>
                            </div>

                            <div className="p-8 sm:p-12 -mt-20 relative z-20">
                                <h3 className="text-4xl sm:text-5xl font-bold text-white mb-4">{selectedProject.title}</h3>
                                <p className="text-xl text-gray-300 mb-8 max-w-2xl">{selectedProject.fullDescription}</p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                    <div>
                                        <h4 className="text-xl font-semibold text-white mb-4 flex items-center">
                                            <span className="w-8 h-px bg-accent mr-3"></span>
                                            Key Features
                                        </h4>
                                        <ul className="space-y-3">
                                            {selectedProject.features.map((feature, idx) => (
                                                <li key={idx} className="flex items-start text-gray-400">
                                                    <span className="text-accent mr-2 mt-1">✦</span>
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-semibold text-white mb-4 flex items-center">
                                            <span className="w-8 h-px bg-accent-purple mr-3"></span>
                                            Tech Stack
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedProject.techStack.map((tech) => (
                                                <span key={tech} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-gray-300 hover:bg-white/10 transition-colors">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-12 flex space-x-4">
                                    <button className="flex-1 bg-accent hover:bg-accent-purple transition-colors py-4 rounded-xl text-white font-semibold flex items-center justify-center space-x-2">
                                        <span>Live Preview</span>
                                        <ExternalLink className="w-5 h-5" />
                                    </button>
                                    <button className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors py-4 rounded-xl text-white font-semibold flex items-center justify-center space-x-2">
                                        <span>Source Code</span>
                                        <Github className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
