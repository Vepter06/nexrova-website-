import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <a href="/" className="font-heading font-bold text-2xl text-gray-900 tracking-tight">Nexrova</a>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        <a href="/" className="text-gray-600 hover:text-whatsapp-green transition-colors font-medium">Home</a>
                        <a href="/solutions/" className="text-gray-600 hover:text-whatsapp-green transition-colors font-medium">Solutions</a>
                        <a href="/about/" className="text-gray-600 hover:text-whatsapp-green transition-colors font-medium">About</a>
                        <a href="/contact/" className="text-gray-600 hover:text-whatsapp-green transition-colors font-medium">Contact</a>
                        <a href="/contact/" className="bg-whatsapp-green hover:bg-whatsapp-dark text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-lg shadow-whatsapp-green/20 hover:shadow-whatsapp-green/40">
                            Request a Demo
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-gray-900 focus:outline-none p-2">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
                            <a href="/" className="block px-3 py-3 text-gray-600 hover:text-whatsapp-green font-medium rounded-lg hover:bg-gray-50">Home</a>
                            <a href="/solutions/" className="block px-3 py-3 text-gray-600 hover:text-whatsapp-green font-medium rounded-lg hover:bg-gray-50">Solutions</a>
                            <a href="/about/" className="block px-3 py-3 text-gray-600 hover:text-whatsapp-green font-medium rounded-lg hover:bg-gray-50">About</a>
                            <a href="/contact/" className="block px-3 py-3 text-gray-600 hover:text-whatsapp-green font-medium rounded-lg hover:bg-gray-50">Contact</a>
                            <a href="/contact/" className="mt-4 w-full text-center bg-whatsapp-green text-white px-5 py-3 rounded-lg font-medium shadow-md">
                                Request a Demo
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
