'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Target, Trophy, Swords, Users, Star } from 'lucide-react';

const services = [
    {
        title: 'Billiards',
        icon: Star,
        description: 'Championship-grade tables in a climate-controlled cinematic environment.',
        image: 'https://images.unsplash.com/photo-1611676279444-5577698aa13c?q=80&w=1974&auto=format&fit=crop',
    },
    {
        title: 'Chess',
        icon: Swords,
        description: 'Quiet, premium spaces reserved for serious strategists and grandmasters.',
        image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=2071&auto=format&fit=crop',
    },
    {
        title: 'Darts',
        icon: Target,
        description: 'Professional-grade dart lanes with electronic scoring and luxury seating.',
        image: 'https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=2070&auto=format&fit=crop',
    },
    {
        title: 'Corporate',
        icon: Users,
        description: 'Impress your clients and team with an elite venue for meetings and bonding.',
        image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070&auto=format&fit=crop',
    },
    {
        title: 'Private Events',
        icon: Trophy,
        description: 'Exclusively yours. Full venue buyouts for celebrations that demand the best.',
        image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop',
    },
];

const ServiceCard = ({ service, index }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-100, 100], [10, -10]);
    const rotateY = useTransform(x, [-100, 100], [-10, 10]);

    function handleMouseMove(event) {
        const rect = event.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        const centerX = width / 2;
        const centerY = height / 2;
        x.set(mouseX - centerX);
        y.set(mouseY - centerY);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            viewport={{ once: true }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
            }}
            className="group relative h-[400px] sm:h-[500px] overflow-hidden glass rounded-sm cursor-pointer perspective-1000"
        >
            {/* Card Image */}
            <div className="absolute inset-0 z-0" style={{ transform: 'translateZ(-50px)' }}>
                <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            </div>

            {/* Card Content */}
            <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end" style={{ transform: 'translateZ(50px)' }}>
                <service.icon className="text-luxury-gold mb-6 group-hover:scale-110 transition-transform duration-500" size={32} />
                <h4 className="text-2xl font-bold text-white mb-4 uppercase tracking-wider">{service.title}</h4>
                <p className="text-luxury-silver/60 text-sm leading-relaxed mb-6 transform opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    {service.description}
                </p>
                <div className="w-0 group-hover:w-full h-[1px] bg-luxury-gold transition-all duration-500" />
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-luxury-gold/5" />
            </div>
        </motion.div>
    );
};

export default function Services() {
    return (
        <section id="services" className="py-24 bg-[#010614]">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16 sm:mb-20">
                    <h2 className="text-luxury-gold uppercase tracking-[0.4em] text-[10px] sm:text-xs font-bold mb-4">Our Offerings</h2>
                    <h3 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-6">Elite Services</h3>
                    <div className="w-24 h-[1px] bg-luxury-gold mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={service.title} service={service} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
