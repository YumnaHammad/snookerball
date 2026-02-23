'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const experienceItems = [
    {
        title: 'The Lounge',
        description: 'Relax in a space designed for the elite, featuring bespoke furniture and premium acoustics.',
        image: 'https://images.unsplash.com/photo-1560624052-449f5ddf0c31?q=80&w=2070&auto=format&fit=crop',
    },
    {
        title: 'Private Suites',
        description: 'Host your most important meetings or celebrations in absolute privacy and comfort.',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2070&auto=format&fit=crop',
    },
    {
        title: 'Culinary Excellence',
        description: 'Gourmet refreshments and catering tailored to the most discerning palates.',
        image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop',
    },
    {
        title: 'World-Class Service',
        description: 'Our dedicated staff ensures every detail of your visit is nothing short of perfect.',
        image: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=2062&auto=format&fit=crop',
    },
];

const ExperienceItem = ({ item, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.3 }}
            className="w-[85vw] h-[55vh] sm:w-[70vw] sm:h-[60vh] md:w-[45vw] md:h-[70vh] mr-[5vw] relative group overflow-hidden luxury-border p-1 perspective-1000"
            style={{ transformStyle: 'preserve-3d' }}
        >
            <motion.div
                className="w-full h-full relative"
                whileHover={{ translateZ: 20 }}
                transition={{ duration: 0.5 }}
            >
                <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-10 left-10 right-10" style={{ transform: 'translateZ(30px)' }}>
                    <h4 className="text-2xl font-bold text-white mb-2 uppercase tracking-widest">{item.title}</h4>
                    <p className="text-luxury-silver/60 text-sm max-w-xs">{item.description}</p>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default function Experience() {
    const containerRef = useRef(null);
    const horizontalRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const horizontalSection = horizontalRef.current;

            const calculateScroll = () => {
                const totalWidth = horizontalSection.scrollWidth;
                return totalWidth - window.innerWidth;
            };

            const scrollDist = calculateScroll();

            gsap.to(horizontalSection, {
                x: -scrollDist,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    pin: true,
                    scrub: 1,
                    start: 'top top',
                    end: () => `+=${scrollDist}`,
                    invalidateOnRefresh: true,
                    anticipatedPin: 1,
                },
            });
        }, containerRef);

        const handleResize = () => ScrollTrigger.refresh();
        window.addEventListener('resize', handleResize);

        return () => {
            ctx.revert();
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <section
            id="experience"
            ref={containerRef}
            className="relative h-screen bg-luxury-blue overflow-hidden perspective-2000"
        >
            {/* Background Text */}
            <div className="absolute top-10 left-10 opacity-5 pointer-events-none">
                <h2 className="text-[20vw] font-bold text-white leading-none whitespace-nowrap uppercase tracking-tighter">
                    Exclusive Experience
                </h2>
            </div>

            <div
                ref={horizontalRef}
                className="flex h-full items-center px-[5vw]"
                style={{ width: 'max-content', transformStyle: 'preserve-3d' }}
            >
                <div className="w-[80vw] sm:w-[40vw] mr-[10vw] flex flex-col justify-center">
                    <h2 className="text-luxury-gold uppercase tracking-[0.4em] text-[10px] sm:text-xs font-bold mb-6">Discovery</h2>
                    <h3 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-8 leading-tight">
                        The Pinnacle of <br />
                        <span className="gold-gradient">Luxury Venue</span>
                    </h3>
                    <p className="text-luxury-silver/40 text-base sm:text-lg leading-relaxed max-w-sm">
                        Scroll to explore the signature spaces and services that define Efren Sports & Events.
                    </p>
                </div>

                {experienceItems.map((item, index) => (
                    <ExperienceItem key={index} item={item} index={index} />
                ))}

                <div className="w-[60vw] sm:w-[30vw] flex items-center justify-center pr-[10vw]">
                    <button className="gold-gradient text-lg sm:text-xl font-bold uppercase tracking-widest border-b border-luxury-gold pb-2 hover:tracking-[0.2em] transition-all whitespace-nowrap">
                        See More
                    </button>
                </div>
            </div>
        </section>
    );
}
