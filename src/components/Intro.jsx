import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const Intro = ({ onFinish }) => {
    const [step, setStep] = useState(0);
    const fullText = "To the strongest woman I know...";
    const [displayText, setDisplayText] = useState("");

    useEffect(() => {
        if (step === 0) {
            let i = 0;
            const interval = setInterval(() => {
                setDisplayText(fullText.slice(0, i));
                i++;
                if (i > fullText.length) {
                    clearInterval(interval);
                    setTimeout(() => setStep(1), 1500);
                }
            }, 80);
            return () => clearInterval(interval);
        }
    }, [step]);

    useEffect(() => {
        if (step === 1) {
            confetti({
                particleCount: 150,
                spread: 80,
                origin: { y: 0.6 },
                colors: ['#ffd700', '#ff69b4', '#ffffff'],
                disableForced3d: true
            });
        }
    }, [step]);

    return (
        <div className="section-full relative z-10 w-full">
            <AnimatePresence mode="wait">
                {step === 0 && (
                    <motion.h2
                        key="typing"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="playfair text-2xl md:text-4xl italic font-light tracking-wide text-white/70"
                    >
                        {displayText}
                        <motion.span
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                        >
                            |
                        </motion.span>
                    </motion.h2>
                )}

                {step === 1 && (
                    <motion.div
                        key="reveal"
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, y: -50 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="flex flex-col items-center gap-4 w-full"
                    >
                        <motion.h1
                            className="text-glow-gold text-5xl md:text-8xl font-bold mb-2 break-words"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        >
                            Happy Birthday Ammi 💖
                        </motion.h1>
                        <motion.p
                            className="text-glow-pink text-xl md:text-3xl playfair italic"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                        >
                            Sharmila, you are my world 🌸
                        </motion.p>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={onFinish}
                            className="btn-premium mt-16"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5 }}
                        >
                            Enter the Experience
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Intro;
