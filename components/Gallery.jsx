'use client';

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

const galleryImages = [

    {
        url: 'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?q=80&w=2070&auto=format&fit=crop', // snooker table
        colSpan: 2,
        rowSpan: 2,
    },
    {
        url: 'https://images.unsplash.com/photo-1611676279444-5577698aa13c?q=80&w=1974&auto=format&fit=crop',
        colSpan: 1,
        rowSpan: 1,
    },
    {
        url: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=2071&auto=format&fit=crop',
        colSpan: 1,
        rowSpan: 1,
    },
    {
        url: 'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?q=80&w=2070&auto=format&fit=crop',
        colSpan: 2,
        rowSpan: 1,
    },
    {
        url: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070&auto=format&fit=crop',
        colSpan: 1,
        rowSpan: 2,
    },
    {
        url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop',
        colSpan: 1,
        rowSpan: 1,
    },


];

const GalleryItem = ({ img, i }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-150, 150], [7, -7]);
    const rotateY = useTransform(mouseXSpring, [-150, 150], [-7, 7]);

    const glowX = useTransform(mouseXSpring, [-150, 150], ['0%', '100%']);
    const glowY = useTransform(mouseYSpring, [-150, 150], ['0%', '100%']);

    function handleMouseMove(e) {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        x.set(mouseX - width / 2);
        y.set(mouseY - height / 2);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1, duration: 0.8 }}
            viewport={{ once: true }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
            }}
            className={`relative overflow-hidden group rounded-xl luxury-border cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-luxury-gold/20 ${img.colSpan === 2 ? 'sm:col-span-2' : ''
                } ${img.rowSpan === 2 ? 'sm:row-span-2' : ''}`}
        >
            {/* Background Image with Pan Effect */}
            <motion.div
                className="w-full h-full"
                whileHover={{ scale: 1.15, translateZ: 20 }}
                transition={{ duration: 1.2, ease: "circOut" }}
            >
                <img
                    src={img.url}
                    alt={`Venue Gallery ${i + 1}`}
                    className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                />
            </motion.div>

            {/* Mouse-following Glow */}
            <motion.div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                    background: useTransform(
                        [glowX, glowY],
                        ([x, y]) => `radial-gradient(600px circle at ${x} ${y}, rgba(212, 175, 55, 0.15), transparent 80%)`
                    ),
                }}
            />

            {/* Corner Accents */}
            <div className="absolute top-4 left-4 w-4 h-[1px] bg-luxury-gold/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            <div className="absolute top-4 left-4 h-4 w-[1px] bg-luxury-gold/50 scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />
            <div className="absolute bottom-4 right-4 w-4 h-[1px] bg-luxury-gold/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right" />
            <div className="absolute bottom-4 right-4 h-4 w-[1px] bg-luxury-gold/50 scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom" />

            {/* Glass Overlays */}
            <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 transition-all duration-700 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-tr from-luxury-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </motion.div>
    );
};

export default function Gallery() {
    return (
        <section id="gallery" className="py-24 bg-[#010614] overflow-hidden perspective-2000">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 sm:mb-16">
                    <div className="mb-6 md:mb-0">
                        <h2 className="text-luxury-gold uppercase tracking-[0.4em] text-[10px] sm:text-xs font-bold mb-4">Portfolio</h2>
                        <h3 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">Venue Highlights</h3>
                    </div>
                    <p className="text-luxury-silver/40 text-xs sm:text-sm md:text-base max-w-sm uppercase tracking-widest text-left">
                        Experience the peak of atmospheric elegance.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[250px] gap-4 sm:gap-6">
                    {galleryImages.map((img, i) => (
                        <GalleryItem key={i} img={img} i={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
