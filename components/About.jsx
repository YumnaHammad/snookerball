'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

// =======================
// IMAGE COMPONENT (3D EFFECT)
// =======================
const AboutImage = () => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-100, 100], [8, -8]);
    const rotateY = useTransform(x, [-100, 100], [-8, 8]);

    function handleMouseMove(event) {
        const rect = event.currentTarget.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        x.set(mouseX - rect.width / 2);
        y.set(mouseY - rect.height / 2);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
            }}
            className="relative w-full max-w-[500px] mx-auto aspect-[4/5] [perspective:1200px]"
        >
            {/* Border Glow */}
            <div className="absolute inset-0 rounded-2xl border border-white/10" />

            {/* Image Wrapper */}
            <motion.div
                className="relative w-full h-full overflow-hidden rounded-2xl"
            >
                <img
                    src="/Assest/SNOOKER.jpg"
                    alt="Luxury Snooker Table"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </motion.div>
        </motion.div>
    );
};

// =======================
// MAIN COMPONENT
// =======================
export default function About() {
    const sectionRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // TEXT ANIMATION
            gsap.from(textRef.current.children, {
                scrollTrigger: {
                    trigger: textRef.current,
                    start: 'top 80%',
                },
                y: 40,
                opacity: 0,
                stagger: 0.2,
                duration: 1.2,
                ease: 'power3.out',
            });

            // IMAGE ANIMATION
            gsap.from('.about-image', {
                scrollTrigger: {
                    trigger: '.about-image',
                    start: 'top 85%',
                },
                scale: 0.9,
                opacity: 0,
                duration: 1.2,
                ease: 'power3.out',
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="about"
            ref={sectionRef}
            className="py-24 md:py-40 bg-[#0A0F1C] overflow-hidden"
        >
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 items-center">

                    {/* IMAGE */}
                    <div className="about-image order-2 md:order-1 mt-12 md:mt-0">
                        <AboutImage />
                    </div>

                    {/* TEXT */}
                    <div ref={textRef} className="order-1 md:order-2">
                        <h2 className="text-[#D4AF37] uppercase tracking-[0.4em] text-[10px] sm:text-xs font-bold mb-6">
                            Our Legacy
                        </h2>

                        <h3 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-6 sm:mb-8 leading-tight">
                            Where Elegance Meets <br />
                            <span className="text-white/40">
                                Pure Competition
                            </span>
                        </h3>

                        <p className="text-white/60 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                            Efren Sports and Events is more than just a venue; it's a sanctuary
                            for those who appreciate the finer things in life and the thrill of
                            the game. Built with precision, luxury, and excellence.
                        </p>

                        <p className="text-white/60 text-base sm:text-lg leading-relaxed mb-10 sm:mb-12">
                            Whether you're looking for world-class billiards, a strategic chess
                            environment, or a premium event space — we deliver unforgettable
                            experiences.
                        </p>

                        <button className="text-[#D4AF37] uppercase tracking-[0.2em] sm:tracking-[0.3em] font-bold flex items-center group text-xs sm:text-sm">
                            Learn Our Story
                            <span className="ml-4 w-8 sm:w-12 h-[1px] bg-[#D4AF37] transform transition-transform duration-300 group-hover:scale-x-150 origin-left" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}