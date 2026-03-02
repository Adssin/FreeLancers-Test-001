import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, Linkedin, Github, Send } from 'lucide-react';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Logic for form submission goes here
        alert("Thanks for reaching out! We will get back to you soon.");
    };

    return (
        <section id="contact" className="py-24 relative bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4 text-white"
                    >
                        Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-purple">Powerful</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 max-w-2xl mx-auto"
                    >
                        Ready to turn your idea into reality? Drop us a message and let's start planning your next big digital product.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="glass-card p-8 rounded-3xl border border-white/5">
                            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>

                            <div className="space-y-6">
                                <a href="mailto:hello@freelancers.com" className="flex items-center p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors group">
                                    <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                                        <Mail className="w-6 h-6 text-accent" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400">Email Us</p>
                                        <p className="text-lg font-semibold text-white">hello@freelancers.com</p>
                                    </div>
                                </a>

                                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors group">
                                    <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                                        <MessageCircle className="w-6 h-6 text-green-500" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400">WhatsApp</p>
                                        <p className="text-lg font-semibold text-white">+1 (555) 123-4567</p>
                                    </div>
                                </a>

                                <div className="flex space-x-4 pt-4">
                                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-[#0077b5]/20 hover:border-[#0077b5]/50 group transition-all">
                                        <Linkedin className="w-6 h-6 text-gray-400 group-hover:text-[#0077b5] transition-colors" />
                                    </a>
                                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/20 hover:border-white/50 group transition-all">
                                        <Github className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <form onSubmit={handleSubmit} className="glass-card p-8 rounded-3xl border border-white/5 space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Tell Us About Your Project</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    required
                                    className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                                    placeholder="I want to build..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-accent hover:bg-accent-purple transition-all py-4 rounded-xl text-white font-bold text-lg flex items-center justify-center space-x-2 group"
                            >
                                <span>Start Your Project</span>
                                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform group-hover:-translate-y-1" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
