import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Check, DollarSign, Users, Shield } from 'lucide-react';

export default function HeroVisual() {
    return (
        <div className="relative w-full max-w-2xl mx-auto lg:max-w-none">
            <div className="relative rounded-2xl bg-gray-900/5 p-4 sm:p-6 lg:p-8 backdrop-blur-xl ring-1 ring-white/10">

                {/* Container for the split view */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">

                    {/* Left: Guest Side (WhatsApp) */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-200 will-change-transform"
                    >
                        <div className="bg-[#075E54] p-4 text-white flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                                <span className="font-bold text-xs">AI</span>
                            </div>
                            <div>
                                <div className="font-bold text-sm">Nexrova Assistant</div>
                                <div className="text-xs text-white/80">online</div>
                            </div>
                        </div>
                        <div className="p-4 bg-[#xE5DDD5] bg-opacity-10 h-64 flex flex-col gap-3 text-xs overflow-hidden relative">
                            {/* Background Pattern */}
                            <div className="absolute inset-0 opacity-5 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')]"></div>

                            <div className="self-end bg-[#dcf8c6] text-gray-800 p-2 rounded-lg rounded-tr-none shadow-sm max-w-[85%] z-10">
                                Hi, I'd like to book a room for tonight.
                                <div className="text-[10px] text-gray-500 text-right mt-1 flex items-center justify-end gap-1">10:42 AM <Check size={10} className="text-blue-500" /></div>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 }}
                                className="self-start bg-white text-gray-800 p-2 rounded-lg rounded-tl-none shadow-sm max-w-[85%] z-10"
                            >
                                Welcome! We have a Deluxe Room available for ₹2,500. Should I confirm?
                                <div className="text-[10px] text-gray-500 text-right mt-1">10:42 AM</div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 2 }}
                                className="self-end bg-[#dcf8c6] text-gray-800 p-2 rounded-lg rounded-tr-none shadow-sm max-w-[85%] z-10"
                            >
                                Yes, please.
                                <div className="text-[10px] text-gray-500 text-right mt-1 flex items-center justify-end gap-1">10:43 AM <Check size={10} className="text-blue-500" /></div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 3 }}
                                className="self-start bg-white text-gray-800 p-2 rounded-lg rounded-tl-none shadow-sm max-w-[85%] z-10"
                            >
                                <div className="flex items-center gap-2 mb-1 font-bold text-whatsapp-green">
                                    <Check size={14} /> Booking Confirmed
                                </div>
                                Booking #NR-402 confirmed! Payment link sent.
                                <div className="text-[10px] text-gray-500 text-right mt-1">10:43 AM</div>
                            </motion.div>
                        </div>
                        <div className="p-2 border-t border-gray-100 bg-gray-50 text-center text-xs text-gray-400">
                            Guest Experience (WhatsApp)
                        </div>
                    </motion.div>

                    {/* Right: Owner Side (Dashboard) */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="bg-gray-900 rounded-3xl overflow-hidden shadow-xl border border-gray-700 text-white flex flex-col will-change-transform"
                    >
                        <div className="bg-gray-800 p-4 border-b border-gray-700 flex justify-between items-center">
                            <div className="font-bold text-sm">Owner Dashboard</div>
                            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                        </div>

                        <div className="p-4 flex-1 flex flex-col gap-4">
                            {/* Stats Row */}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-gray-800 p-3 rounded-xl border border-gray-700">
                                    <div className="text-xs text-gray-400 mb-1">Revenue</div>
                                    <div className="text-lg font-bold text-green-400">₹84,500</div>
                                </div>
                                <div className="bg-gray-800 p-3 rounded-xl border border-gray-700">
                                    <div className="text-xs text-gray-400 mb-1">Occupancy</div>
                                    <div className="text-lg font-bold text-blue-400">82%</div>
                                </div>
                            </div>

                            {/* Live Feed */}
                            <div className="bg-gray-800 rounded-xl border border-gray-700 p-3 flex-1">
                                <div className="text-xs text-gray-500 uppercase font-bold mb-3">Live Feed</div>
                                <div className="space-y-3">
                                    <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 3.2 }}
                                        className="flex items-start gap-3"
                                    >
                                        <div className="bg-green-500/20 p-1.5 rounded-lg text-green-500 mt-0.5">
                                            <DollarSign size={14} />
                                        </div>
                                        <div>
                                            <div className="text-xs font-medium">New Booking #NR-402</div>
                                            <div className="text-[10px] text-gray-400">Via WhatsApp • Deluxe Room</div>
                                        </div>
                                    </motion.div>

                                    <div className="flex items-start gap-3 opacity-50">
                                        <div className="bg-blue-500/20 p-1.5 rounded-lg text-blue-500 mt-0.5">
                                            <Users size={14} />
                                        </div>
                                        <div>
                                            <div className="text-xs font-medium">Check-in: Room 104</div>
                                            <div className="text-[10px] text-gray-400">ID Verified • Payment Pending</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="p-2 border-t border-gray-800 bg-gray-800/50 text-center text-xs text-gray-500">
                            Owner Control (Live Dashboard)
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
