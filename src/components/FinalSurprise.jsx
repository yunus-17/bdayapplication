import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const FinalSurprise = () => {
    const [triggered, setTriggered] = useState(false);

    const fireworks = () => {
        const duration = 15 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);
    };

    const handleTrigger = () => {
        setTriggered(true);
        fireworks();
    };

    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
            <AnimatePresence mode="wait">
                {!triggered ? (
                    <motion.div
                        key="button-area"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="flex flex-col items-center"
                    >
                        <p className="playfair text-xl mb-6 text-white/60">One last thing, Ammi...</p>
                        <motion.button
                            whileHover={{
                                scale: 1.1,
                                boxShadow: "0 0 30px rgba(255, 215, 0, 0.8)"
                            }}
                            whileTap={{ scale: 0.9 }}
                            onClick={handleTrigger}
                            className="btn-premium border-2 py-4 px-10 text-lg animate-pulse"
                        >
                            Final Surprise 🎆
                        </motion.button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="final-scene"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 2 }}
                        className="fixed inset-0 z-[1000] bg-black flex flex-col items-center justify-center p-8 overflow-hidden"
                    >
                        {/* Final Focal Portrait */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 0.2, scale: 1 }}
                            transition={{ delay: 2, duration: 4 }}
                            className="absolute inset-0 z-0 flex items-center justify-center p-12"
                        >
                            <img
                                src="/images/mom3.jpeg"
                                alt=""
                                className="max-h-full max-w-full object-contain filter blur-[1px]"
                            />
                        </motion.div>

                        {/* Background Hearts for final scene */}
                        <div className="absolute inset-0 z-0 opacity-40">
                            {Array.from({ length: 25 }).map((_, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ y: '100%', x: Math.random() * 100 + '%' }}
                                    animate={{ y: '-20%' }}
                                    transition={{
                                        duration: 10 + Math.random() * 5,
                                        repeat: Infinity,
                                        delay: Math.random() * 10
                                    }}
                                    className="absolute text-3xl"
                                >
                                    ❤️
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 1, duration: 1.5 }}
                            className="relative z-10 max-w-2xl"
                        >
                            <h1 className="playfair text-4xl md:text-6xl text-glow-gold mb-8 leading-tight">
                                Thank you for everything, Ammi.
                            </h1>
                            <p className="text-xl md:text-3xl font-light text-white/90 leading-relaxed mb-12">
                                Sharmila, your son stands strong because of you. <br />
                                I love you more than words can say. 💖
                            </p>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 4 }}
                                className="mt-10"
                            >
                                <div className="w-24 h-px bg-gold-glow/50 mx-auto mb-6" />
                                <p className="playfair italic text-white/60">Forever Yours.</p>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default FinalSurprise;
