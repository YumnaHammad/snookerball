'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

const balls = [
    { color: '#ff0000', size: 60, x: '10%', y: '20%', z: 300, delay: 0 },
    { color: '#ffff00', size: 40, x: '80%', y: '15%', z: 450, delay: 0.5 },
    { color: '#00ff00', size: 50, x: '70%', y: '70%', z: 280, delay: 1 },
    { color: '#8b4513', size: 45, x: '15%', y: '75%', z: 420, delay: 1.5 },
    { color: '#0000ff', size: 55, x: '85%', y: '50%', z: 260, delay: 2 },
    { color: '#ff69b4', size: 40, x: '5%', y: '45%', z: 500, delay: 2.5 },
    { color: '#000000', size: 65, x: '50%', y: '85%', z: 140, delay: 3 },
];

const FloatingBall = ({ ball, mouseX, mouseY }) => {
    const ballRef = useRef(null);

    // Parallax effect based on mouse movement
    // Higher Z means more movement (closer to camera)
    const moveX = useTransform(mouseX, [-500, 500], [-ball.z / 1.5, ball.z / 1.5]);
    const moveY = useTransform(mouseY, [-500, 500], [-ball.z / 1.5, ball.z / 1.5]);

    // Smooth the mouse movement
    const smoothX = useSpring(moveX, { stiffness: 50, damping: 20 });
    const smoothY = useSpring(moveY, { stiffness: 50, damping: 20 });

    return (
        <motion.div
            ref={ballRef}
            className="absolute rounded-full pointer-events-none overflow-hidden"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
                opacity: [0, 0.8, 0.4, 0.8],
                scale: [1, 1.2, 0.9, 1],
                y: [0, -30, 0], // Subtle ambient floating
                rotate: [0, 180, 360],
            }}
            transition={{
                opacity: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                scale: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                y: {
                    duration: 5 + Math.random() * 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: ball.delay
                },
                rotate: {
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                }
            }}
            style={{
                width: ball.size,
                height: ball.size,
                left: ball.x,
                top: ball.y,
                x: smoothX,
                y: smoothY,
                background: `radial-gradient(circle at 35% 35%, ${ball.color}, #000 80%)`,
                boxShadow: `0 20px 50px rgba(0,0,0,0.6), inset -10px -10px 20px rgba(0,0,0,0.9), inset 8px 8px 20px rgba(255,255,255,0.3)`,
                filter: `blur(${ball.z / 150}px)`, // Depth of field blur
                zIndex: Math.floor(ball.z),
            }}
        >
            {/* Realistic Highlight */}
            <div className="absolute top-[10%] left-[15%] w-[40%] h-[40%] bg-white/50 rounded-full blur-[4px]" />
            {/* Secondary Reflection */}
            <div className="absolute bottom-[10%] right-[15%] w-[20%] h-[20%] bg-white/10 rounded-full blur-[2px]" />
        </motion.div>
    );
};

export default function Background3D() {
    const mouseX = useSpring(0, { stiffness: 50, damping: 20 });
    const mouseY = useSpring(0, { stiffness: 50, damping: 20 });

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

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 perspective-1000">
            {balls.map((ball, index) => (
                <FloatingBall
                    key={index}
                    ball={ball}
                    mouseX={mouseX}
                    mouseY={mouseY}
                />
            ))}
        </div>
    );
}
