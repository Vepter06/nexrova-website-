import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Monitor, ArrowRight, CheckCircle, CreditCard, User, ClipboardList, Shield, Globe, Database } from 'lucide-react';

export default function Simulator() {
    const [activeTab, setActiveTab] = useState('bookings');

    // Auto-cycle tabs if user hasn't interacted? Maybe not, manual is better for "Tour".

    const tabs = [
        { id: 'bookings', label: 'Bookings', icon: Globe },
        { id: 'checkins', label: 'Check-ins', icon: User },
        { id: 'payments', label: 'Payments', icon: CreditCard },
        { id: 'staff', label: 'Staff Tasks', icon: ClipboardList },
    ];

    return (
        <div className="w-full max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">

            {/* Tabs */}
            <div className="flex flex-wrap border-b border-gray-100">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-1 min-w-[120px] py-4 px-4 flex items-center justify-center gap-2 text-sm font-medium transition-colors border-b-2 ${activeTab === tab.id
                            ? 'border-whatsapp-green text-whatsapp-green bg-green-50/50'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                            }`}
                    >
                        <tab.icon size={18} />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="p-6 md:p-12 min-h-[400px] flex items-center justify-center bg-gray-50/50">
                <AnimatePresence mode="wait">

                    {activeTab === 'bookings' && (
                        <BookingsFlow key="bookings" />
                    )}

                    {activeTab === 'checkins' && (
                        <CheckInFlow key="checkins" />
                    )}

                    {activeTab === 'payments' && (
                        <PaymentsFlow key="payments" />
                    )}

                    {activeTab === 'staff' && (
                        <StaffFlow key="staff" />
                    )}

                </AnimatePresence>
            </div>
        </div>
    );
}

// flow components

function BookingsFlow() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="w-full"
        >
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 relative">
                {/* OTA Side */}
                <div className="flex flex-col items-center">
                    <div className="w-24 h-24 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-4 shadow-sm">
                        <Globe size={40} />
                    </div>
                    <div className="text-center">
                        <div className="font-bold text-gray-900">OTA / Website</div>
                        <div className="text-xs text-gray-500">Booking Received</div>
                    </div>
                    {/* Mock Booking Card */}
                    <motion.div
                        initial={{ y: 0, opacity: 1 }}
                        animate={{ y: 20, opacity: 0 }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                        className="absolute top-20 bg-white p-2 rounded shadow-md border border-gray-200 text-xs w-32"
                    >
                        New Booking<br />
                        <span className="font-bold">Rahul S.</span>
                    </motion.div>
                </div>

                {/* Arrow Animation */}
                <div className="flex-1 flex justify-center items-center">
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 50, opacity: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 0.5 }}
                        className="will-change-transform"
                    >
                        <ArrowRight size={32} className="text-whatsapp-green" />
                    </motion.div>
                </div>

                {/* Nexrova AI */}
                <div className="flex flex-col items-center z-10">
                    <div className="w-32 h-32 bg-whatsapp-green text-white rounded-full flex items-center justify-center shadow-lg shadow-whatsapp-green/30 mb-4 ring-4 ring-white">
                        <div className="text-center">
                            <div className="font-bold text-xl">Nexrova</div>
                            <div className="text-xs opacity-80">AI Core</div>
                        </div>
                    </div>
                </div>

                {/* Arrow Animation */}
                <div className="flex-1 flex justify-center items-center">
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 50, opacity: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 0.5, delay: 1 }}
                        className="will-change-transform"
                    >
                        <ArrowRight size={32} className="text-whatsapp-green" />
                    </motion.div>
                </div>

                {/* PMS Side */}
                <div className="flex flex-col items-center">
                    <div className="w-24 h-24 bg-gray-800 rounded-2xl flex items-center justify-center text-white mb-4 shadow-sm">
                        <Database size={40} />
                    </div>
                    <div className="text-center">
                        <div className="font-bold text-gray-900">Hotel PMS</div>
                        <div className="text-xs text-gray-500">Instantly Synced</div>
                    </div>
                    {/* Mock PMS Entry */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.5, repeat: Infinity, repeatDelay: 2.5 }}
                        className="absolute bottom-[-10px] md:top-20 bg-green-50 border border-green-200 p-2 rounded text-xs w-32 flex items-center gap-1 will-change-transform"
                    >
                        <CheckCircle size={12} className="text-green-600" />
                        Synced: Rahul S.
                    </motion.div>
                </div>
            </div>
            <div className="text-center mt-12 max-w-lg mx-auto">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Zero Manual Entry</h3>
                <p className="text-gray-600">
                    Bookings from Booking.com, Agoda, or Walk-ins are instantly synced.
                    No double bookings. No data entry errors.
                </p>
            </div>
        </motion.div>
    );
}

function CheckInFlow() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="w-full flex flex-col items-center"
        >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full items-center">
                {/* 1. Guest Upload */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
                    <User size={32} className="text-gray-400 mb-2" />
                    <div className="text-sm font-bold mb-2">Guest</div>
                    <div className="bg-gray-100 p-2 rounded w-full text-center text-xs text-gray-500 mb-2">
                        Uploads ID on WhatsApp
                    </div>
                    <motion.div
                        animate={{ y: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-16 h-10 bg-gray-300 rounded mx-auto"
                    ></motion.div>
                </div>

                {/* Arrow */}
                <div className="flex justify-center">
                    <ArrowRight className="text-gray-300" />
                </div>

                {/* 2. AI Verify */}
                <div className="bg-white p-4 rounded-xl shadow-lg border border-whatsapp-green/30 flex flex-col items-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-1 bg-whatsapp-green rounded-bl-lg text-white">
                        <Shield size={12} />
                    </div>
                    <div className="font-bold text-whatsapp-green mb-1">AI Verified</div>
                    <div className="text-xs text-gray-500 text-center mb-3">
                        Scanning ID...
                    </div>
                    <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden mb-2">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                            className="h-full bg-whatsapp-green"
                        ></motion.div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-700">
                        <CheckCircle size={12} className="text-green-500" /> Aadhaar Match
                    </div>
                </div>

            </div>
            <div className="text-center mt-8 max-w-lg mx-auto">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Secure AI Check-in</h3>
                <p className="text-gray-600">
                    Guests upload IDs via WhatsApp. AI verifies authenticity and creates a digital register.
                    Staff simply approves with one click.
                </p>
            </div>
        </motion.div>
    )
}

function PaymentsFlow() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="w-full"
        >
            <div className="flex items-center justify-center gap-8 mb-8">
                {/* Bill */}
                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 w-48 relative">
                    <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">Invoice #1024</div>
                    <div className="flex justify-between items-end mb-4">
                        <div className="font-bold text-2xl text-gray-900">₹4,200</div>
                    </div>
                    <div className="space-y-2">
                        <div className="h-2 bg-gray-100 rounded w-3/4"></div>
                        <div className="h-2 bg-gray-100 rounded w-1/2"></div>
                    </div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 0.5 }}
                        className="absolute inset-0 bg-white/90 flex items-center justify-center backdrop-blur-sm rounded-xl"
                    >
                        <div className="text-green-600 font-bold flex flex-col items-center">
                            <CheckCircle size={32} className="mb-2" />
                            PAID
                        </div>
                    </motion.div>
                </div>

                {/* Payment Methods */}
                <div className="flex flex-col gap-3">
                    <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="bg-purple-100 text-purple-700 px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2"
                    >
                        UPI / GPay
                    </motion.div>
                    <div className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2">
                        Cash
                    </div>
                    <div className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2">
                        Card
                    </div>
                </div>
            </div>

            <div className="text-center mt-6 max-w-lg mx-auto">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Leak-Proof Payments</h3>
                <p className="text-gray-600">
                    Payment links sent automatically via WhatsApp. Cash collected is tracked against the bill.
                    Impossible to check out without clearing dues.
                </p>
            </div>
        </motion.div>
    )
}

function StaffFlow() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="w-full flex justify-center"
        >
            <div className="relative w-full max-w-md">
                {/* Task List */}
                <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                    <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 font-bold text-gray-700 flex justify-between">
                        <span>Housekeeping Tasks</span>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">3 Pending</span>
                    </div>
                    <div>
                        {[1, 2, 3].map((i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 1 }}
                                animate={i === 1 ? { backgroundColor: ["#ffffff", "#f0fdf4"], opacity: 0.5 } : {}}
                                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                                className="p-4 border-b border-gray-50 flex items-center justify-between"
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-2 h-2 rounded-full ${i === 1 ? 'bg-orange-500' : 'bg-gray-300'}`}></div>
                                    <div className="text-sm">
                                        <div className="font-medium text-gray-900">Clean Room {100 + i}</div>
                                        <div className="text-xs text-gray-500">Checkout Cleaning</div>
                                    </div>
                                </div>
                                {i === 1 && (
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ delay: 1 }}
                                        className="text-green-600"
                                    >
                                        <CheckCircle size={18} />
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="text-center mt-8 max-w-lg mx-auto">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Automated Staff Management</h3>
                <p className="text-gray-600">
                    Tasks are assigned automatically based on checkouts. Staff mark completion on mobile.
                    Owners get a daily productivity report.
                </p>
            </div>
        </motion.div>
    );
}
