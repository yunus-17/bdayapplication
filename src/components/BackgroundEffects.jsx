import React from 'react';
import { motion } from 'framer-motion';

const FloatingHeart = ({ delay, left, size, duration }) => (
    <motion.div
        initial={{ y: '110vh', opacity: 0, x: 0 }}
        animate={{
            y: '-10vh',
            opacity: [0, 0.4, 0.4, 0],
            x: [0, 30, -30, 0]
        }}
        transition={{
            duration: duration,
            delay: delay,
            repeat: Infinity,
            ease: "linear"
        }}
        style={{
            position: 'fixed',
            left: `${left}%`,
            fontSize: `${size}px`,
            pointerEvents: 'none',
            zIndex: -1,
            filter: 'blur(1px)'
        }}
    >
        💖
    </motion.div>
);

const BackgroundEffects = () => {
    const hearts = Array.from({ length: 12 }).map((_, i) => ({
        id: i,
        delay: Math.random() * 15,
        left: Math.random() * 100,
        size: 15 + Math.random() * 20,
        duration: 12 + Math.random() * 8
    }));

    // Local image path
    const bgImageUrl = "/images/mom2.jpeg";

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: -1 }}>
            {/* Blurred Personal Image */}
            <motion.img
                src={bgImageUrl}
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.25 }}
                transition={{ duration: 4 }}
                className="parallax-bg"
                alt=""
            />

            {/* Subtle Glow Blobs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.2, 0.1],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    position: 'absolute',
                    top: '-10%',
                    right: '-10%',
                    width: '60vw',
                    height: '60vw',
                    background: 'radial-gradient(circle, rgba(255,105,180,0.2) 0%, rgba(255,105,180,0) 70%)',
                    filter: 'blur(80px)',
                }}
            />

            {/* Floating Hearts */}
            {hearts.map(heart => (
                <FloatingHeart key={heart.id} {...heart} />
            ))}
        </div>
    );
};

export default BackgroundEffects;
