'use client';

import { motion } from 'framer-motion';

export default function Booking() {
    return (
        <section id="contact" className="py-24 bg-[#010614]">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto glass rounded-sm overflow-hidden border border-white/5">
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        {/* Left: Info */}
                        <div className="p-12 bg-luxury-gold flex flex-col justify-center text-luxury-blue">
                            <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-4 opacity-70">Reservation</h2>
                            <h3 className="text-4xl font-bold mb-6">Book Your Private Experience</h3>
                            <p className="mb-8 opacity-80 leading-relaxed">
                                Whether it's a private table or a full venue buyout, our team is ready to curate the perfect event for you.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center space-x-4">
                                    <div className="w-10 h-10 rounded-full border border-luxury-blue/20 flex items-center justify-center">
                                        <span className="text-xs font-bold">01</span>
                                    </div>
                                    <span className="text-sm font-medium uppercase tracking-widest">Select Date & Time</span>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="w-10 h-10 rounded-full border border-luxury-blue/20 flex items-center justify-center">
                                        <span className="text-xs font-bold">02</span>
                                    </div>
                                    <span className="text-sm font-medium uppercase tracking-widest">Choose Service Type</span>
                                </div>
                            </div>
                        </div>

                        {/* Right: Form */}
                        <div className="p-12">
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-[10px] uppercase tracking-[0.3em] text-luxury-silver/40 mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-white/5 border-b border-white/10 py-3 px-4 text-white focus:outline-none focus:border-luxury-gold transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] uppercase tracking-[0.3em] text-luxury-silver/40 mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        className="w-full bg-white/5 border-b border-white/10 py-3 px-4 text-white focus:outline-none focus:border-luxury-gold transition-colors"
                                        placeholder="+1 (234) 567-890"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] uppercase tracking-[0.3em] text-luxury-silver/40 mb-2">Event Type</label>
                                    <select className="w-full bg-white/5 border-b border-white/10 py-3 px-4 text-white focus:outline-none focus:border-luxury-gold transition-colors appearance-none">
                                        <option className="bg-luxury-blue">Billiards Reservation</option>
                                        <option className="bg-luxury-blue">Corporate Event</option>
                                        <option className="bg-luxury-blue">Private Party</option>
                                        <option className="bg-luxury-blue">Tournament</option>
                                    </select>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full py-4 mt-8 bg-luxury-blue text-luxury-gold border border-luxury-gold font-bold uppercase tracking-widest hover:bg-luxury-gold hover:text-luxury-blue transition-all duration-300"
                                >
                                    Confirm Request
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
