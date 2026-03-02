import React from 'react';
import { Mail, Github, Linkedin, MessageCircle } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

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
        <footer className="bg-[#0a0a0a] border-t border-white/5 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand & Tagline */}
                    <div className="col-span-1 md:col-span-2">
                        <span className="text-2xl font-bold tracking-tighter text-white mb-4 block">
                            Free<span className="text-accent">Lancers</span>
                        </span>
                        <p className="text-gray-400 max-w-sm mb-6">
                            Building Intelligent Digital Systems for Ambitious Businesses.
                        </p>
                        <div className="flex space-x-4">
                            <a href="mailto:hello@freelancers.com" className="text-gray-400 hover:text-accent transition-colors">
                                <Mail size={20} />
                            </a>
                            <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-500 transition-colors">
                                <MessageCircle size={20} />
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0077b5] transition-colors">
                                <Linkedin size={20} />
                            </a>
                            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                <Github size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4 text-lg">Quick Links</h3>
                        <ul className="space-y-3">
                            {['Home', 'Services', 'Projects', 'Process', 'Contact'].map((link) => (
                                <li key={link}>
                                    <button
                                        onClick={() => scrollTo(`#${link.toLowerCase()}`)}
                                        className="text-gray-400 hover:text-white transition-colors"
                                    >
                                        {link}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div>
                        <h3 className="text-white font-semibold mb-4 text-lg">Get in Touch</h3>
                        <ul className="space-y-3 text-gray-400">
                            <li>hello@freelancers.com</li>
                            <li>+1 (555) 123-4567</li>
                            <li>Global / Remote</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 hover:text-gray-400 transition-colors">
                    <p>&copy; {currentYear} FreeLancers. All rights reserved.</p>
                    <p className="mt-2 md:mt-0">Built with React & TailwindCSS</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
