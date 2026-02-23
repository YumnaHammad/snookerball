'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useSpring, useTransform } from 'framer-motion';
import Background3D from './Background3D';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const heroRef = useRef(null);
    const titleRef = useRef(null);
    const subtextRef = useRef(null);
    const bgRef = useRef(null);

    const mouseX = useSpring(0, { stiffness: 40, damping: 20 });
    const mouseY = useSpring(0, { stiffness: 40, damping: 20 });

    // 3D tilt effect
    const rotateX = useTransform(mouseY, [-500, 500], [10, -10]);
    const rotateY = useTransform(mouseX, [-500, 500], [-10, 10]);

    // background parallax
    const bgX = useTransform(mouseX, [-500, 500], [-15, 15]);
    const bgY = useTransform(mouseY, [-500, 500], [-15, 15]);

    // mouse movement
    useEffect(() => {
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;

            mouseX.set(clientX - innerWidth / 2);
            mouseY.set(clientY - innerHeight / 2);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    // GSAP animation
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            // Title animation
            tl.fromTo(
                titleRef.current,
                {
                    y: 150,
                    rotateX: -90,
                    opacity: 0,
                    transformOrigin: '50% 0%',
                },
                {
                    y: 0,
                    rotateX: 0,
                    opacity: 1,
                    duration: 1.5,
                    ease: 'power4.out',
                    delay: 0.4,
                }
            ).fromTo(
                subtextRef.current,
                {
                    y: 40,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: 'power3.out',
                },
                '-=1'
            );

            // Scroll parallax
            gsap.to(bgRef.current, {
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
                y: 120,
                scale: 1.1,
                ease: 'none',
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={heroRef}
            className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black [perspective:2000px]"
        >
            {/* 3D Background */}
            <Background3D />

            {/* Overlay for luxury dark effect */}
            <div className="absolute inset-0 bg-black/70 z-[1]" />

            {/* Optional image layer (low opacity for depth) */}
            <motion.div
                ref={bgRef}
                style={{
                    x: bgX,
                    y: bgY,
                    backgroundImage:
                        'url("https://images.unsplash.com/photo-1599058917765-a780eda07a3e?q=80&w=2070&auto=format&fit=crop")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
                className="absolute inset-0 z-[0] opacity-20 scale-110"
            />

            {/* Content */}
            <motion.div
                className="container mx-auto px-6 relative z-10 text-center"
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                }}
            >
                {/* Title */}
                <div className="mb-6 px-4">
                    <h1
                        ref={titleRef}
                        className="text-4xl sm:text-6xl md:text-8xl font-bold text-white leading-tight relative"
                        style={{ transform: 'translateZ(100px)' }}
                    >
                        {/* Glow shadow */}
                        <span className="absolute inset-0 text-[#D4AF37]/10 blur-[25px] -translate-y-4 hidden sm:block">
                            Premium Sports & <br /> Event Experience
                        </span>

                        Premium Sports & <br />
                        <span className="text-[#D4AF37]">
                            Event Experience
                        </span>
                    </h1>
                </div>

                {/* Subtext */}
                <motion.div
                    className="mb-10 sm:mb-12 px-6"
                    style={{ transform: 'translateZ(60px)' }}
                >
                    <p
                        ref={subtextRef}
                        className="text-base sm:text-xl md:text-2xl text-white/70 uppercase tracking-[0.2em] sm:tracking-[0.3em] leading-relaxed"
                    >
                        Billiards, Chess, Darts & Elite Events
                    </p>
                </motion.div>

                {/* Button */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.4, duration: 0.8 }}
                    style={{ transform: 'translateZ(80px)' }}
                >
                    <button className="px-8 py-3 sm:px-10 sm:py-4 bg-[#D4AF37] text-black font-bold uppercase tracking-[0.1em] sm:tracking-[0.2em] relative overflow-hidden group transition-all">
                        <span className="relative z-10">
                            Book Your Experience
                        </span>

                        <div className="absolute inset-0 bg-white transform -translate-x-full transition-transform duration-500 group-hover:translate-x-0" />
                    </button>
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-3 z-10">
                <span className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]/60">
                    Scroll
                </span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-[#D4AF37] to-transparent" />
            </div>
        </section>
    );
}